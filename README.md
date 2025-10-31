# 🛡️ PII Shield - Enterprise Data Protection

**Automatically detect and mask Personally Identifiable Information (PII) before sending to LLMs**

Built for the Google Chrome Built-in AI Challenge 2025 using Chrome's Prompt API and Gemini Nano.

## The Problem

Employees frequently interact with Large Language Models (ChatGPT, Claude, Gemini, etc.) for work tasks, often inadvertently sharing sensitive company data including:
- Employee names and IDs
- Email addresses and phone numbers  
- Company names and internal project codes
- Customer information
- Financial data

This creates serious compliance risks for GDPR, HIPAA, and corporate data policies.

## The Solution

PII Shield provides **client-side, zero-cost protection** by:

1. **Real-time Detection**: Uses Chrome's built-in Prompt API to analyze text as you type
2. **Automatic Masking**: Replaces detected PII with `######` characters before sending
3. **Privacy-First**: All processing happens locally on your device - nothing sent to external servers
4. **Zero Cost**: No API fees or quotas to worry about
5. **Works Offline**: Functions even without internet connection

## Features

- ✅ Detects and masks:
  - Email addresses
  - Personal names
  - Phone numbers
  - Company names
  - Employee IDs
  - Account numbers
  - Street addresses
  - And more...

- 🔒 Complete privacy - all processing is client-side
- 💰 No server costs or API quotas
- ⚡ Real-time protection
- 📊 Track masked items with built-in statistics
- 🎯 Works on ChatGPT, Claude, Gemini, Copilot, and more
- ⚙️ Configurable detection settings

## Chrome Built-in AI APIs Used

This extension leverages Chrome's revolutionary built-in AI capabilities:

- **Prompt API**: Powers the intelligent PII detection system using Gemini Nano
- **Client-side processing**: Ensures privacy and eliminates server costs
- **Multimodal support**: Ready for future image/audio PII detection

## Installation

### For Testing (Load Unpacked)

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the `pii-shield` folder
6. The extension is now active!

### Requirements

- Chrome 127 or later
- Enable Chrome Built-in AI:
  1. Go to `chrome://flags/#optimization-guide-on-device-model`
  2. Set to "Enabled BypassPerfRequirement"
  3. Go to `chrome://flags/#prompt-api-for-gemini-nano`
  4. Set to "Enabled"
  5. Restart Chrome
  6. Visit any website to trigger model download
  7. Check status at `chrome://components/` (look for "Optimization Guide On Device Model")

## How to Use

1. **Install the extension** following the steps above
2. **Navigate to any LLM interface** (ChatGPT, Claude, Gemini, etc.)
3. **Type your message** including any sensitive information
4. **Press Enter or click Send**
5. **PII Shield automatically masks** any detected PII with `######`
6. **Visual notification** confirms protection

### Testing

Open `test.html` in Chrome to test the extension with sample PII data.

## Architecture

```
User Input
    ↓
Content Script (Intercepts)
    ↓
Prompt API (Analyzes - Local)
    ↓
PII Detection
    ↓
Text Masking
    ↓
Send to LLM
```

## Technical Details

- **Manifest V3** for modern Chrome extension standards
- **Prompt API** for intelligent, local AI processing
- **Content Scripts** for seamless integration with LLM interfaces
- **Service Worker** for background stats tracking
- **Chrome Storage API** for settings and statistics

## Use Cases

### Healthcare
Protect HIPAA-compliant patient data when using AI assistants for medical research or documentation.

### Legal
Ensure client confidentiality when using LLMs for legal research or document drafting.

### Finance
Prevent accidental sharing of customer financial data or account numbers.

### Enterprise
Maintain corporate data policies and compliance across all employee LLM usage.

## Statistics & Settings

Click the extension icon to:
- View daily and total masked items
- Configure which PII types to detect
- Monitor real-time protection status

## Why This Matters

**Cost Savings**: Traditional DLP solutions require expensive server infrastructure and API calls. PII Shield runs entirely on the client.

**Privacy**: Your sensitive data never leaves your device. Unlike cloud-based solutions, there's no "man in the middle."

**Adoption**: Works seamlessly with employees' existing workflows - no training required.

**Compliance**: Helps organizations meet GDPR, HIPAA, and corporate data protection requirements.

## Future Enhancements

- [ ] Custom regex patterns for company-specific data
- [ ] Whitelist for approved terms
- [ ] Mask/unmask history with undo
- [ ] Export compliance reports
- [ ] Multimodal support (images, audio)
- [ ] Integration with Firebase AI Logic for hybrid strategies

## Built With

- Chrome Built-in AI (Prompt API)
- Gemini Nano
- Vanilla JavaScript
- Chrome Extension Manifest V3

## License

MIT License - See LICENSE file for details

## Author

Built by Kanchan (LaunchForge) for Google Chrome Built-in AI Challenge 2025

Healthcare privacy expertise from CareCircle++ project - NHS Digital approved.

## Feedback

This extension was built for the Google Chrome Built-in AI Challenge 2025. Feedback on the development experience and API usage has been provided through the official feedback form.

---

**Note**: This is a proof-of-concept built for the hackathon. For production use, additional security hardening and compliance certifications would be recommended.
