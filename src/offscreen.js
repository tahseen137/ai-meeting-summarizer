// Offscreen Document for Audio Recording
class AudioRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.stream = null;
    this.init();
  }

  init() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true;
    });
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.type) {
        case 'START_OFFSCREEN_RECORDING':
          await this.startRecording(message.streamId, sendResponse);
          break;
        case 'STOP_OFFSCREEN_RECORDING':
          await this.stopRecording(sendResponse);
          break;
        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('Offscreen error:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async startRecording(streamId, sendResponse) {
    try {
      // Get media stream from the stream ID
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          mandatory: {
            chromeMediaSource: 'tab',
            chromeMediaSourceId: streamId
          }
        }
      });

      this.audioChunks = [];

      // Create MediaRecorder
      this.mediaRecorder = new MediaRecorder(this.stream, {
        mimeType: 'audio/webm'
      });

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.start();

      sendResponse({ success: true });
    } catch (error) {
      console.error('Error starting offscreen recording:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async stopRecording(sendResponse) {
    if (!this.mediaRecorder) {
      sendResponse({ success: false, error: 'No active recording' });
      return;
    }

    return new Promise((resolve) => {
      this.mediaRecorder.onstop = async () => {
        // Stop all tracks
        if (this.stream) {
          this.stream.getTracks().forEach(track => track.stop());
          this.stream = null;
        }

        // Create blob from chunks
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        
        // Convert to base64 for transfer
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64data = reader.result;
          
          sendResponse({
            success: true,
            audioData: audioBlob
          });
          
          resolve();
        };
        
        // For actual transfer, we need to use a different approach
        // Send the blob directly through the message
        sendResponse({
          success: true,
          audioData: audioBlob
        });
        
        resolve();
      };

      this.mediaRecorder.stop();
    });
  }
}

// Initialize recorder
const recorder = new AudioRecorder();
