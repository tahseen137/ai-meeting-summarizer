# Setup Guide - AI Meeting Summarizer

Complete setup instructions for getting the extension running.

## Quick Start (5 minutes)

### 1. Get API Keys

#### OpenAI API Key (for Whisper transcription)

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Click "Create new secret key"
4. Name it "Meeting Summarizer"
5. Copy the key (starts with `sk-...`)
6. **Important:** Add credits to your account
   - Go to Settings → Billing
   - Add $10+ (covers ~25 hours of meetings)

**Cost:** ~$0.36 per hour of audio

#### Anthropic API Key (for Claude summaries)

1. Go to [Anthropic Console](https://console.anthropic.com/settings/keys)
2. Sign up or log in
3. Click "Create Key"
4. Name it "Meeting Summarizer"
5. Copy the key (starts with `sk-ant-...`)
6. **Important:** Add credits
   - Free tier: $5 credit (expires in 30 days)
   - Or add payment method for paid usage

**Cost:** ~$0.02 per summary

### 2. Install Extension

#### Option A: Load Unpacked (Development)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/yourusername/ai-meeting-summarizer.git
   ```

2. Open Chrome and navigate to:
   ```
   chrome://extensions/
   ```

3. Enable "Developer mode" (toggle in top-right corner)

4. Click "Load unpacked"

5. Select the `ai-meeting-summarizer` folder

6. Extension is now installed! You'll see the icon in your toolbar.

#### Option B: Chrome Web Store (Coming Soon)

1. Visit [Chrome Web Store listing](#) (link TBD)
2. Click "Add to Chrome"
3. Confirm installation

### 3. Configure Extension

1. Click the extension icon in your Chrome toolbar

2. Scroll to "API Settings" section

3. Paste your OpenAI API key

4. Paste your Anthropic API key

5. Click "Save Settings"

6. You should see "Settings saved successfully!"

### 4. First Recording

1. **Join a meeting** (or open a YouTube video for testing)

2. **Click the extension icon**

3. **Click "Start Recording"**
   - Chrome will ask for permission to capture audio
   - Click "Allow"

4. **Let it record** for at least 30 seconds

5. **Click "Stop Recording"**

6. **Wait for processing** (usually 30-60 seconds)
   - You'll see "Transcribing audio..."
   - Then "Generating summary..."

7. **View your results!**
   - Summary of the recording
   - Action items
   - Full transcript

## Detailed Setup

### System Requirements

- **Browser:** Google Chrome 120+ (or Chromium-based browsers)
- **Operating System:** Windows, macOS, or Linux
- **Internet:** Required for API calls
- **Permissions:** Microphone/audio capture

### Permissions Explained

The extension requests these permissions:

- **`tabCapture`**: To record audio from browser tabs
- **`storage`**: To save your API keys and meeting history
- **`activeTab`**: To interact with the current tab
- **`offscreen`**: To handle audio recording in the background

These are all required for core functionality.

### Troubleshooting Common Issues

#### "Failed to start recording"

**Cause:** Permission denied or no audio in tab

**Solutions:**
1. Make sure the tab is playing audio
2. Check Chrome's site permissions for the meeting site
3. Try refreshing the meeting tab
4. Ensure you're on the correct tab when clicking "Start Recording"

#### "Transcription failed"

**Causes:**
- Invalid API key
- Insufficient OpenAI credits
- Network error

**Solutions:**
1. Verify your OpenAI API key is correct
2. Check your OpenAI account balance: https://platform.openai.com/account/billing
3. Check browser console for detailed errors (F12 → Console)

#### "Analysis failed"

**Causes:**
- Invalid Anthropic API key
- API rate limit exceeded
- Network error

**Solutions:**
1. Verify your Anthropic API key is correct
2. Wait a few minutes (rate limit)
3. Check Anthropic dashboard for issues

#### "No audio captured"

**Causes:**
- Tab not producing audio
- System audio settings
- Browser permissions

**Solutions:**
1. Test with a YouTube video first
2. Check Windows/Mac audio settings
3. Enable "Tab audio" in Chrome if prompted
4. Restart Chrome

#### Extension not appearing

**Solutions:**
1. Check `chrome://extensions/` - is it enabled?
2. Click the puzzle piece icon → pin the extension
3. Reload the extension

### Testing the Installation

Use this checklist to verify everything works:

- [ ] Extension icon appears in toolbar
- [ ] Can open popup by clicking icon
- [ ] API keys save successfully
- [ ] Can start recording (timer appears)
- [ ] Can stop recording
- [ ] Transcription completes without errors
- [ ] Summary is generated
- [ ] Results are displayed in popup
- [ ] Can copy results to clipboard
- [ ] Meeting history shows past recordings

### Security Best Practices

1. **Never share your API keys**
   - They're stored locally in your browser
   - Anyone with your keys can use your API credits

2. **Monitor your API usage**
   - OpenAI: https://platform.openai.com/usage
   - Anthropic: https://console.anthropic.com/settings/usage

3. **Set up usage limits**
   - OpenAI: Settings → Billing → Usage limits
   - Prevents unexpected charges

4. **Rotate keys if compromised**
   - Delete old key in API dashboard
   - Create new key
   - Update in extension

### Privacy Considerations

⚠️ **Important:** Before recording:

1. **Get consent** from all meeting participants
2. **Check local laws** about recording conversations
3. **Inform participants** that AI will process the audio

**Recording laws vary by location:**
- **One-party consent** (US: most states): You can record if you're in the conversation
- **Two-party consent** (US: CA, FL, etc.): All parties must consent
- **Europe (GDPR)**: Explicit consent usually required

**This extension:**
- Does NOT automatically record
- Does NOT store recordings permanently (only temporary for processing)
- Does NOT send data to our servers (only to OpenAI/Anthropic APIs)

You are responsible for legal compliance.

### Cost Management

#### Estimate Your Costs

**Typical Usage:**
- 1-hour meeting = $0.38 (Whisper $0.36 + Claude $0.02)
- 10 meetings/month = $3.80
- 50 meetings/month = $19.00

**Free Tier Limits:**
- OpenAI: Pay-as-you-go (add credits)
- Anthropic: $5 free credit (then pay-as-you-go)

#### Reduce Costs

1. **Shorter recordings**
   - Record only key discussions
   - Stop/start as needed

2. **Quality settings**
   - Use default quality (already optimized)

3. **Batch meetings**
   - Review weekly instead of immediately

4. **Upgrade to Pro** ($7/month)
   - We cover API costs
   - Unlimited usage
   - More cost-effective for power users (10+ hours/month)

### API Rate Limits

**OpenAI Whisper:**
- Default: 50 requests per minute
- File size limit: 25 MB
- Should handle most use cases

**Anthropic Claude:**
- Tier 1 (free): 50 requests/minute
- Tier 2+: Higher limits
- Rarely an issue for normal usage

If you hit rate limits:
- Wait 60 seconds
- Retry the request
- Consider upgrading API tier

### Getting Help

**Resources:**
- 📖 [Full Documentation](README.md)
- 🐛 [Report a Bug](https://github.com/yourusername/ai-meeting-summarizer/issues)
- 💬 [Discussions](https://github.com/yourusername/ai-meeting-summarizer/discussions)
- 📧 [Email Support](mailto:support@aimeetingsummarizer.com)

**Before asking for help:**
1. Check browser console for errors (F12)
2. Verify API keys are correct
3. Test with a simple YouTube video
4. Check if APIs are operational (OpenAI/Anthropic status pages)

### Advanced Configuration

#### Custom Recording Quality

Edit `src/offscreen.js`:
```javascript
this.mediaRecorder = new MediaRecorder(this.stream, {
  mimeType: 'audio/webm',
  audioBitsPerSecond: 128000  // Adjust quality (default is good)
});
```

#### Custom Summary Prompts

Edit `src/background.js`:
```javascript
const prompt = `Your custom prompt here...`;
```

#### Storage Management

Clear old meetings:
```javascript
// In browser console:
chrome.storage.local.remove('meetingHistory');
```

### Updating the Extension

**From Chrome Web Store:**
- Automatic updates within 5 hours
- No action needed

**From Source (Developer Mode):**
1. Pull latest code: `git pull origin main`
2. Go to `chrome://extensions/`
3. Click refresh icon on the extension card

### Uninstalling

1. Go to `chrome://extensions/`
2. Find "AI Meeting Summarizer"
3. Click "Remove"
4. Confirm deletion

**Note:** This removes all stored data (API keys, meeting history)

---

## Quick Reference Card

**Start Recording:**
1. Join meeting
2. Click extension icon
3. Click "Start Recording"
4. Click "Stop Recording" when done

**View Past Meetings:**
1. Click extension icon
2. Scroll to "Recent Meetings"
3. Click any meeting to view

**Copy Results:**
1. After summary is generated
2. Click "Copy All"
3. Paste anywhere

**Common Shortcuts:**
- Alt+Shift+R: Start/stop recording (if configured)
- Ctrl/Cmd+C: Copy (when in results view)

---

**You're all set! Start recording your first meeting! 🎉**
