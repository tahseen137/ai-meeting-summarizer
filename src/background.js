// Background Service Worker
class MeetingSummarizerService {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.isRecording = false;
    this.streamId = null;
    this.init();
  }

  init() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Keep channel open for async response
    });
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.type) {
        case 'START_RECORDING':
          await this.startRecording(sendResponse);
          break;
        case 'STOP_RECORDING':
          await this.stopRecording(sendResponse);
          break;
        case 'GET_RECORDING_STATE':
          sendResponse({ isRecording: this.isRecording });
          break;
        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('Error handling message:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async startRecording(sendResponse) {
    if (this.isRecording) {
      sendResponse({ success: false, error: 'Already recording' });
      return;
    }

    try {
      // Get the current tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      // Request tab audio capture
      const streamId = await chrome.tabCapture.getMediaStreamId({
        targetTabId: tab.id
      });

      // Create or get offscreen document for audio capture
      await this.setupOffscreenDocument();

      // Send stream ID to offscreen document
      await chrome.runtime.sendMessage({
        type: 'START_OFFSCREEN_RECORDING',
        streamId: streamId
      });

      this.isRecording = true;
      this.streamId = streamId;

      sendResponse({ success: true });
    } catch (error) {
      console.error('Error starting recording:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async stopRecording(sendResponse) {
    if (!this.isRecording) {
      sendResponse({ success: false, error: 'Not recording' });
      return;
    }

    try {
      // Request audio data from offscreen document
      const response = await chrome.runtime.sendMessage({
        type: 'STOP_OFFSCREEN_RECORDING'
      });

      this.isRecording = false;
      this.streamId = null;

      if (response.success && response.audioData) {
        // Process the audio
        this.processAudio(response.audioData);
        sendResponse({ success: true });
      } else {
        sendResponse({ success: false, error: 'Failed to get audio data' });
      }
    } catch (error) {
      console.error('Error stopping recording:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async setupOffscreenDocument() {
    const existingContexts = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT']
    });

    if (existingContexts.length > 0) {
      return;
    }

    await chrome.offscreen.createDocument({
      url: 'src/offscreen.html',
      reasons: ['USER_MEDIA'],
      justification: 'Recording audio for meeting transcription'
    });
  }

  async processAudio(audioBlob) {
    try {
      this.notifyProcessing('Transcribing audio...');

      // Get API keys
      const settings = await chrome.storage.local.get(['openaiKey', 'anthropicKey']);

      // Step 1: Transcribe with Whisper
      const transcript = await this.transcribeAudio(audioBlob, settings.openaiKey);

      this.notifyProcessing('Generating summary and action items...');

      // Step 2: Generate summary and action items with Claude
      const analysis = await this.analyzeTranscript(transcript, settings.anthropicKey);

      // Step 3: Send results back to popup
      chrome.runtime.sendMessage({
        type: 'PROCESSING_COMPLETE',
        results: {
          transcript: transcript,
          summary: analysis.summary,
          actionItems: analysis.actionItems
        }
      });

    } catch (error) {
      console.error('Error processing audio:', error);
      chrome.runtime.sendMessage({
        type: 'PROCESSING_ERROR',
        error: error.message
      });
    }
  }

  async transcribeAudio(audioBlob, apiKey) {
    const formData = new FormData();
    formData.append('file', audioBlob, 'recording.webm');
    formData.append('model', 'whisper-1');
    formData.append('language', 'en');

    const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      },
      body: formData
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Transcription failed: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    return data.text;
  }

  async analyzeTranscript(transcript, apiKey) {
    const prompt = `Analyze the following meeting transcript and provide:

1. A concise summary (2-3 paragraphs) of the key points discussed
2. A list of action items with clear ownership (if mentioned) and deadlines (if mentioned)

Format your response as JSON with this structure:
{
  "summary": "...",
  "actionItems": ["...", "..."]
}

Transcript:
${transcript}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Analysis failed: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const content = data.content[0].text;
    
    // Try to parse JSON from the response
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (e) {
      console.error('Error parsing JSON:', e);
    }

    // Fallback: extract summary and action items manually
    return {
      summary: content,
      actionItems: []
    };
  }

  notifyProcessing(status) {
    chrome.runtime.sendMessage({
      type: 'PROCESSING_UPDATE',
      status: status
    });
  }
}

// Initialize service
const service = new MeetingSummarizerService();
