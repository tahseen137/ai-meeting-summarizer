# 🎙️ AI Meeting Summarizer

A Chrome extension that records, transcribes, and summarizes meetings using OpenAI Whisper and Claude AI.

## Features

- 🎬 **One-click recording** - Record audio from any tab (Google Meet, Zoom, etc.)
- 📝 **AI Transcription** - Powered by OpenAI Whisper API
- 🤖 **Smart Summaries** - Claude AI generates concise meeting summaries
- ✅ **Action Items** - Automatically extracts action items and tasks
- 💾 **Meeting History** - Keep track of your last 10 meetings
- 🎨 **Beautiful UI** - Modern, intuitive interface

## Installation

### Prerequisites

You'll need API keys from:
- **OpenAI** (for Whisper transcription): https://platform.openai.com/api-keys
- **Anthropic** (for Claude summaries): https://console.anthropic.com/settings/keys

### Install from Source

1. **Download the extension**
   ```bash
   git clone https://github.com/yourusername/ai-meeting-summarizer.git
   cd ai-meeting-summarizer
   ```

2. **Load in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right)
   - Click "Load unpacked"
   - Select the `ai-meeting-summarizer` folder

3. **Configure API Keys**
   - Click the extension icon in your Chrome toolbar
   - Enter your OpenAI API key
   - Enter your Anthropic API key
   - Click "Save Settings"

### Install from Chrome Web Store

*(Coming soon - see deployment section below)*

## Usage

1. **Start a Meeting**
   - Join a video call (Google Meet, Zoom, Microsoft Teams, etc.)
   - Click the AI Meeting Summarizer extension icon
   - Click "Start Recording"

2. **During the Meeting**
   - The extension will record audio from your current tab
   - A timer shows the recording duration
   - Recording happens in the background

3. **After the Meeting**
   - Click "Stop Recording"
   - Wait while the AI processes your recording (usually 30-60 seconds)
   - View your summary, action items, and full transcript

4. **Review Past Meetings**
   - Scroll to the "Recent Meetings" section
   - Click any past meeting to view its summary again
   - Copy results to clipboard for sharing

## API Costs

### OpenAI Whisper
- **Cost**: ~$0.006 per minute of audio
- **Example**: 1-hour meeting ≈ $0.36

### Anthropic Claude
- **Cost**: ~$0.015 per request (varies by transcript length)
- **Example**: 1-hour meeting summary ≈ $0.02

**Total per 1-hour meeting: ~$0.38**

## Privacy & Security

- ✅ All audio is processed through official APIs (OpenAI & Anthropic)
- ✅ API keys are stored locally in your browser
- ✅ Meeting data is stored locally on your device
- ✅ No data is sent to our servers
- ⚠️ Make sure you have permission to record meetings
- ⚠️ Inform participants when recording

## Troubleshooting

### Recording Not Starting
- **Check permissions**: Make sure you've allowed microphone access
- **Check tab audio**: Ensure the meeting tab is producing audio
- **Refresh the page**: Try reloading the meeting tab

### API Errors
- **Invalid API key**: Double-check your keys in settings
- **Rate limits**: Wait a few minutes if you've made many requests
- **Insufficient credits**: Check your API account balance

### No Audio Captured
- **System audio**: On some systems, you may need to enable system audio capture
- **Tab selection**: Make sure you're on the correct tab when starting recording
- **Browser compatibility**: Ensure you're using Chrome (not Brave, Edge, etc.)

## Development

### Project Structure
```
ai-meeting-summarizer/
├── manifest.json          # Extension manifest
├── src/
│   ├── popup.html        # Main UI
│   ├── popup.css         # Styling
│   ├── popup.js          # UI logic
│   ├── background.js     # Service worker (main logic)
│   ├── offscreen.html    # Audio capture page
│   └── offscreen.js      # Audio recording logic
├── icons/                # Extension icons
└── README.md
```

### Testing Locally
1. Make changes to the code
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Building for Production
```bash
# Create a zip file for Chrome Web Store
zip -r ai-meeting-summarizer.zip . -x "*.git*" "node_modules/*" "*.DS_Store"
```

## Deployment to Chrome Web Store

### Prerequisites
- Google Developer account ($5 one-time fee)
- All icons prepared (16x16, 48x48, 128x128)
- Privacy policy URL
- Promotional images (1280x800 and 640x400)

### Steps

1. **Prepare Assets**
   - Create promotional screenshots
   - Write detailed description
   - Prepare privacy policy

2. **Submit to Chrome Web Store**
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole/)
   - Click "New Item"
   - Upload the extension zip file
   - Fill in all required fields:
     - Name: "AI Meeting Summarizer"
     - Summary: "Record, transcribe, and summarize meetings with AI"
     - Description: (use marketing copy below)
     - Category: "Productivity"
     - Language: "English"
   - Upload screenshots and promotional images
   - Set pricing (Free with in-app purchases for Pro version)
   - Submit for review

3. **Review Process**
   - Usually takes 1-3 business days
   - Check for any feedback from Google
   - Make requested changes if needed

### Marketing Copy (for Store Listing)

**Short Description:**
Transform your meetings into actionable insights. AI-powered transcription and summarization for Google Meet, Zoom, and more.

**Long Description:**
Never miss a detail from your meetings again! AI Meeting Summarizer uses cutting-edge AI to automatically transcribe, summarize, and extract action items from your video calls.

**Features:**
• 🎯 One-click recording from any tab
• 📝 Accurate AI transcription powered by OpenAI Whisper
• 🤖 Intelligent summaries using Claude AI
• ✅ Automatic action item extraction
• 💾 Meeting history and archives
• 📋 Copy and share summaries instantly
• 🔒 Private and secure - all data stays on your device

**Perfect for:**
- Remote teams and distributed workforces
- Project managers tracking action items
- Sales teams reviewing customer calls
- Anyone who wants to focus on the conversation, not taking notes

**How it works:**
1. Click to start recording during your meeting
2. AI transcribes your conversation in real-time
3. Get an instant summary and action items when done
4. Review, copy, or export your meeting notes

**Privacy First:**
Your API keys and meeting data are stored locally. We never see or store your recordings.

**Get Started:**
You'll need API keys from OpenAI and Anthropic (free trials available). Setup takes less than 2 minutes!

## Monetization Strategy

### Free Tier
- ✅ Up to 5 meetings per month
- ✅ Basic summaries and action items
- ✅ 7-day history retention
- ✅ Manual API key setup

### Pro Tier - $7/month
- ✨ **Unlimited meetings**
- ✨ **Advanced AI summaries** with sentiment analysis
- ✨ **Calendar integration** (auto-join and record)
- ✨ **Unlimited history** with search
- ✨ **Team collaboration** features
- ✨ **API keys managed** by us (no setup needed)
- ✨ **Priority support**
- ✨ **Export to multiple formats** (PDF, Notion, Slack)
- ✨ **Speaker identification**
- ✨ **Custom AI prompts**

### Enterprise Tier - Custom Pricing
- 🏢 **SSO and user management**
- 🏢 **Custom integrations** (Salesforce, HubSpot, etc.)
- 🏢 **On-premise deployment option**
- 🏢 **Compliance features** (HIPAA, SOC 2)
- 🏢 **Dedicated account manager**
- 🏢 **Custom AI model fine-tuning**

### Implementation Plan

**Phase 1: Launch (Months 1-3)**
- Release free version
- Build user base (target: 1,000 users)
- Collect feedback
- Estimated revenue: $0 (focus on growth)

**Phase 2: Pro Launch (Months 4-6)**
- Launch Pro tier with Stripe integration
- Email campaign to free users
- Target 5% conversion rate
- Estimated revenue: $350/month (50 Pro users)

**Phase 3: Growth (Months 7-12)**
- Add more Pro features based on feedback
- Implement referral program
- Content marketing and SEO
- Target 10,000 users, 10% conversion
- Estimated revenue: $7,000/month (1,000 Pro users)

**Phase 4: Enterprise (Year 2)**
- Launch Enterprise tier
- Sales team for B2B
- Custom integrations
- Target 10 Enterprise clients at $500/month each
- Estimated revenue: $15,000/month ($10K Pro + $5K Enterprise)

### Revenue Projections

**Year 1:**
- Q1: $0 (free tier only)
- Q2: $1,000 (launch Pro)
- Q3: $5,000 (growth)
- Q4: $10,000 (scaling)
- **Total Year 1: $16,000**

**Year 2:**
- Q1-Q4: $15,000/month average
- **Total Year 2: $180,000**

### Marketing Strategy

1. **Content Marketing**
   - Blog posts about meeting productivity
   - YouTube tutorials
   - Twitter threads on remote work tips

2. **Product Hunt Launch**
   - Aim for Product of the Day
   - Build community

3. **Integration Partners**
   - Partner with Notion, Slack, etc.
   - Cross-promotion

4. **Affiliate Program**
   - 20% commission for referrals
   - Influencer partnerships

5. **SEO**
   - Target keywords: "meeting summarizer", "AI meeting notes", etc.
   - Chrome Web Store optimization

### Cost Structure

**Fixed Costs:**
- Chrome Web Store fee: $5 (one-time)
- Domain & hosting: $20/month
- Stripe fees: 2.9% + $0.30 per transaction

**Variable Costs (Pro tier):**
- API costs managed by us: ~$0.50 per meeting
- Support: ~$5 per Pro user per month (at scale)

**Margins:**
- Pro tier: ~$1.50 profit per user per month (at scale)
- Enterprise: ~$450 profit per client per month

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

- **Email**: support@aimeetingsummarizer.com
- **Issues**: [GitHub Issues](https://github.com/yourusername/ai-meeting-summarizer/issues)
- **Documentation**: [Full Docs](https://docs.aimeetingsummarizer.com)

## Changelog

### v1.0.0 (2024-01-XX)
- Initial release
- Audio recording from tabs
- Whisper transcription
- Claude summarization
- Action item extraction
- Meeting history

---

**Made with ❤️ for productive teams everywhere**
