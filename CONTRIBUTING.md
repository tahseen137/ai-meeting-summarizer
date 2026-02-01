# Contributing to AI Meeting Summarizer

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Ways to Contribute

- 🐛 **Bug Reports**: Found a bug? Open an issue!
- 💡 **Feature Requests**: Have an idea? We'd love to hear it!
- 📝 **Documentation**: Improve README, add examples, fix typos
- 🔧 **Code**: Fix bugs, add features, improve performance
- 🎨 **Design**: Improve UI/UX, create assets
- 🌍 **Translations**: Help translate the extension

## Getting Started

### Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/ai-meeting-summarizer.git
   cd ai-meeting-summarizer
   ```

2. **Load in Chrome**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the project folder

3. **Make Changes**
   - Edit files in the `src/` directory
   - Refresh the extension in Chrome to test

4. **Test Thoroughly**
   - Test all features
   - Check console for errors
   - Try edge cases

### Project Structure

```
ai-meeting-summarizer/
├── manifest.json          # Extension configuration
├── src/
│   ├── popup.html        # Main UI
│   ├── popup.css         # Styling
│   ├── popup.js          # UI logic & state management
│   ├── background.js     # Service worker (API calls)
│   ├── offscreen.html    # Audio capture page
│   └── offscreen.js      # MediaRecorder handling
├── icons/                # Extension icons
└── docs/                 # Documentation
```

## Development Guidelines

### Code Style

**JavaScript:**
- Use ES6+ features (classes, async/await, arrow functions)
- Clear variable names (`isRecording` not `ir`)
- Add comments for complex logic
- Handle errors gracefully

```javascript
// Good
async function transcribeAudio(audioBlob) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Transcription failed:', error);
    throw error;
  }
}

// Bad
function trans(a) {
  fetch(url).then(r => r.json())
}
```

**HTML/CSS:**
- Semantic HTML elements
- BEM naming for CSS classes
- Mobile-friendly (extension is 400px wide)
- Accessible (proper labels, ARIA attributes)

### Error Handling

Always handle errors gracefully:

```javascript
// Show user-friendly error messages
try {
  await someAPICall();
} catch (error) {
  showError('Failed to process recording. Please try again.');
  console.error('Detailed error:', error);
}
```

### API Usage

**OpenAI Whisper:**
- File size limit: 25MB
- Support formats: mp3, mp4, mpeg, mpga, m4a, wav, webm
- Use proper error handling for rate limits

**Anthropic Claude:**
- Respect rate limits
- Handle token limits gracefully
- Parse JSON responses safely

### Testing Checklist

Before submitting a PR, test:

- [ ] Recording starts and stops correctly
- [ ] API keys are saved and loaded
- [ ] Transcription works with various audio lengths
- [ ] Summary generation handles edge cases
- [ ] UI updates correctly during all states
- [ ] Errors are displayed to users
- [ ] Works on different Chrome versions
- [ ] No console errors
- [ ] Memory leaks checked (long recordings)

## Submitting Changes

### Pull Request Process

1. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```

2. **Make Your Changes**
   - Write clear, focused commits
   - Follow the code style
   - Add comments where needed

3. **Commit Messages**
   ```
   feat: Add speaker identification feature
   fix: Resolve audio recording memory leak
   docs: Update API setup instructions
   style: Improve button hover states
   refactor: Simplify transcript parsing logic
   ```

4. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   - Go to GitHub and create a Pull Request
   - Fill out the PR template
   - Link related issues

5. **PR Description Should Include:**
   - What changed and why
   - How to test it
   - Screenshots (for UI changes)
   - Breaking changes (if any)

### PR Review Process

- Maintainers will review within 3-5 days
- Address feedback
- Once approved, PR will be merged
- Delete your branch after merge

## Bug Reports

### Before Opening an Issue

1. **Search existing issues** - it might already be reported
2. **Try the latest version** - bug might be fixed
3. **Check your setup** - verify API keys, permissions

### Opening a Bug Report

Include:
- **Chrome version**: `chrome://version`
- **Extension version**: Check in `chrome://extensions`
- **Steps to reproduce**: Detailed list
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots**: If applicable
- **Console errors**: Check DevTools console

**Example:**
```markdown
**Bug**: Recording fails on Google Meet

**Environment:**
- Chrome 120.0.6099.129
- Extension v1.0.0
- OS: macOS Sonoma 14.2

**Steps:**
1. Join a Google Meet call
2. Click "Start Recording"
3. Error appears: "Failed to start recording"

**Console Errors:**
```
Error: tabCapture.capture() failed: Tab not found
```

**Expected:** Recording should start
**Actual:** Error message appears
```

## Feature Requests

We love new ideas! When requesting a feature:

- **Check existing requests** first
- **Describe the problem** you're trying to solve
- **Suggest a solution** if you have one
- **Consider alternatives** you've thought of
- **Note if you can contribute** the code

## Documentation

Help improve our docs:

- Fix typos and grammar
- Add examples
- Clarify confusing sections
- Translate to other languages
- Create video tutorials

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone.

### Our Standards

**Positive behavior:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community

**Unacceptable behavior:**
- Trolling, insulting/derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

### Enforcement

Report unacceptable behavior to: conduct@aimeetingsummarizer.com

## Questions?

- **General questions**: Open a [Discussion](https://github.com/yourusername/ai-meeting-summarizer/discussions)
- **Bug reports**: Open an [Issue](https://github.com/yourusername/ai-meeting-summarizer/issues)
- **Security issues**: Email security@aimeetingsummarizer.com
- **Everything else**: support@aimeetingsummarizer.com

## Recognition

Contributors will be:
- Listed in README.md
- Thanked in release notes
- Given a shoutout on Twitter

Thank you for contributing! 🎉
