// Popup UI Controller
class MeetingSummarizerUI {
  constructor() {
    this.recordingStartTime = null;
    this.timerInterval = null;
    this.init();
  }

  async init() {
    await this.loadSettings();
    this.attachEventListeners();
    await this.checkRecordingState();
    await this.loadHistory();
  }

  async loadSettings() {
    const settings = await chrome.storage.local.get(['openaiKey', 'anthropicKey']);
    if (settings.openaiKey) {
      document.getElementById('openaiKey').value = settings.openaiKey;
    }
    if (settings.anthropicKey) {
      document.getElementById('anthropicKey').value = settings.anthropicKey;
    }
  }

  attachEventListeners() {
    document.getElementById('saveSettings').addEventListener('click', () => this.saveSettings());
    document.getElementById('startRecording').addEventListener('click', () => this.startRecording());
    document.getElementById('stopRecording').addEventListener('click', () => this.stopRecording());
    document.getElementById('toggleTranscript').addEventListener('click', () => this.toggleTranscript());
    document.getElementById('copyResults').addEventListener('click', () => this.copyResults());
    document.getElementById('clearResults').addEventListener('click', () => this.clearResults());
    document.getElementById('upgradeToPro').addEventListener('click', (e) => {
      e.preventDefault();
      this.showUpgradeInfo();
    });

    // Listen for processing updates from background
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === 'PROCESSING_UPDATE') {
        this.updateProcessingStatus(message.status);
      } else if (message.type === 'PROCESSING_COMPLETE') {
        this.displayResults(message.results);
      } else if (message.type === 'PROCESSING_ERROR') {
        this.showError(message.error);
      }
    });
  }

  async saveSettings() {
    const openaiKey = document.getElementById('openaiKey').value.trim();
    const anthropicKey = document.getElementById('anthropicKey').value.trim();

    if (!openaiKey || !anthropicKey) {
      this.showStatus('settingsStatus', 'Please enter both API keys', 'error');
      return;
    }

    await chrome.storage.local.set({ openaiKey, anthropicKey });
    this.showStatus('settingsStatus', 'Settings saved successfully!', 'success');
  }

  async startRecording() {
    const settings = await chrome.storage.local.get(['openaiKey', 'anthropicKey']);
    if (!settings.openaiKey || !settings.anthropicKey) {
      this.showStatus('recordingStatus', 'Please configure API keys first', 'error');
      return;
    }

    try {
      const response = await chrome.runtime.sendMessage({ type: 'START_RECORDING' });
      
      if (response.success) {
        this.recordingStartTime = Date.now();
        this.startTimer();
        document.getElementById('startRecording').disabled = true;
        document.getElementById('stopRecording').disabled = false;
        this.showStatus('recordingStatus', 'Recording in progress...', 'info');
        document.getElementById('resultsSection').classList.add('hidden');
      } else {
        this.showStatus('recordingStatus', response.error || 'Failed to start recording', 'error');
      }
    } catch (error) {
      this.showStatus('recordingStatus', 'Error: ' + error.message, 'error');
    }
  }

  async stopRecording() {
    try {
      const response = await chrome.runtime.sendMessage({ type: 'STOP_RECORDING' });
      
      this.stopTimer();
      document.getElementById('startRecording').disabled = false;
      document.getElementById('stopRecording').disabled = true;
      
      if (response.success) {
        this.showStatus('recordingStatus', 'Recording stopped. Processing...', 'info');
        document.getElementById('processingStatus').classList.remove('hidden');
      } else {
        this.showStatus('recordingStatus', response.error || 'Failed to stop recording', 'error');
      }
    } catch (error) {
      this.showStatus('recordingStatus', 'Error: ' + error.message, 'error');
    }
  }

  async checkRecordingState() {
    try {
      const response = await chrome.runtime.sendMessage({ type: 'GET_RECORDING_STATE' });
      if (response.isRecording) {
        document.getElementById('startRecording').disabled = true;
        document.getElementById('stopRecording').disabled = false;
        this.showStatus('recordingStatus', 'Recording in progress...', 'info');
        // Start timer (approximate, since we don't know exact start time)
        this.startTimer();
      }
    } catch (error) {
      console.error('Error checking recording state:', error);
    }
  }

  startTimer() {
    this.recordingStartTime = this.recordingStartTime || Date.now();
    this.timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.recordingStartTime) / 1000);
      const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
      const seconds = (elapsed % 60).toString().padStart(2, '0');
      document.getElementById('recordingTimer').textContent = `${minutes}:${seconds}`;
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    document.getElementById('recordingTimer').textContent = '00:00';
    this.recordingStartTime = null;
  }

  updateProcessingStatus(status) {
    const processingDiv = document.getElementById('processingStatus');
    processingDiv.classList.remove('hidden');
    processingDiv.querySelector('span').textContent = status;
  }

  displayResults(results) {
    document.getElementById('processingStatus').classList.add('hidden');
    document.getElementById('resultsSection').classList.remove('hidden');

    document.getElementById('summaryContent').innerHTML = this.formatSummary(results.summary);
    document.getElementById('actionItems').innerHTML = this.formatActionItems(results.actionItems);
    document.getElementById('transcriptText').textContent = results.transcript;

    this.showStatus('recordingStatus', 'Processing complete!', 'success');
    
    // Save to history
    this.saveToHistory(results);
    this.loadHistory();
  }

  formatSummary(summary) {
    return `<p>${summary.replace(/\n/g, '</p><p>')}</p>`;
  }

  formatActionItems(actionItems) {
    if (!actionItems || actionItems.length === 0) {
      return '<p>No action items identified.</p>';
    }
    return '<ul>' + actionItems.map(item => `<li>${item}</li>`).join('') + '</ul>';
  }

  toggleTranscript() {
    const transcriptText = document.getElementById('transcriptText');
    const toggleBtn = document.getElementById('toggleTranscript');
    
    if (transcriptText.classList.contains('hidden')) {
      transcriptText.classList.remove('hidden');
      toggleBtn.textContent = 'Hide transcript';
    } else {
      transcriptText.classList.add('hidden');
      toggleBtn.textContent = 'Show transcript';
    }
  }

  async copyResults() {
    const summary = document.getElementById('summaryContent').textContent;
    const actionItems = document.getElementById('actionItems').textContent;
    const transcript = document.getElementById('transcriptText').textContent;

    const text = `MEETING SUMMARY\n\n${summary}\n\nACTION ITEMS\n\n${actionItems}\n\nTRANSCRIPT\n\n${transcript}`;

    try {
      await navigator.clipboard.writeText(text);
      this.showStatus('recordingStatus', 'Copied to clipboard!', 'success');
    } catch (error) {
      this.showStatus('recordingStatus', 'Failed to copy', 'error');
    }
  }

  clearResults() {
    document.getElementById('resultsSection').classList.add('hidden');
    document.getElementById('summaryContent').innerHTML = '';
    document.getElementById('actionItems').innerHTML = '';
    document.getElementById('transcriptText').textContent = '';
  }

  async saveToHistory(results) {
    const history = await chrome.storage.local.get('meetingHistory') || { meetingHistory: [] };
    const meetings = history.meetingHistory || [];
    
    meetings.unshift({
      id: Date.now(),
      date: new Date().toISOString(),
      summary: results.summary.substring(0, 100) + '...',
      fullResults: results
    });

    // Keep only last 10 meetings
    if (meetings.length > 10) {
      meetings.length = 10;
    }

    await chrome.storage.local.set({ meetingHistory: meetings });
  }

  async loadHistory() {
    const history = await chrome.storage.local.get('meetingHistory');
    const meetings = history.meetingHistory || [];
    
    const historyList = document.getElementById('historyList');
    
    if (meetings.length === 0) {
      historyList.innerHTML = '<p style="font-size: 12px; color: #6b7280;">No meetings yet</p>';
      return;
    }

    historyList.innerHTML = meetings.map(meeting => `
      <div class="history-item" data-id="${meeting.id}">
        <div class="history-item-date">${new Date(meeting.date).toLocaleString()}</div>
        <div class="history-item-title">${meeting.summary}</div>
      </div>
    `).join('');

    // Add click handlers
    historyList.querySelectorAll('.history-item').forEach(item => {
      item.addEventListener('click', () => {
        const meeting = meetings.find(m => m.id === parseInt(item.dataset.id));
        if (meeting) {
          this.displayResults(meeting.fullResults);
        }
      });
    });
  }

  showUpgradeInfo() {
    alert('Pro Features:\n\n✨ Unlimited recordings\n✨ Advanced AI summaries\n✨ Integration with calendar\n✨ Team collaboration\n✨ Priority support\n\n$7/month\n\nContact: support@aimeetingsummarizer.com');
  }

  showStatus(elementId, message, type) {
    const statusEl = document.getElementById(elementId);
    statusEl.textContent = message;
    statusEl.className = `status ${type}`;
    
    if (type === 'success') {
      setTimeout(() => {
        statusEl.className = 'status';
      }, 3000);
    }
  }

  showError(error) {
    document.getElementById('processingStatus').classList.add('hidden');
    this.showStatus('recordingStatus', 'Error: ' + error, 'error');
  }
}

// Initialize when popup opens
document.addEventListener('DOMContentLoaded', () => {
  new MeetingSummarizerUI();
});
