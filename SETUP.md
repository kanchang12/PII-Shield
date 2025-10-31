# Quick Setup Guide - PII Shield

## 🚀 Get Started in 5 Minutes

### Step 1: Enable Chrome Built-in AI (One-time setup)

1. Open Chrome and navigate to: `chrome://flags/#optimization-guide-on-device-model`
2. Set to: **"Enabled BypassPerfRequirement"**
3. Navigate to: `chrome://flags/#prompt-api-for-gemini-nano`  
4. Set to: **"Enabled"**
5. **Restart Chrome**
6. Visit any website to trigger Gemini Nano download
7. Check download status at: `chrome://components/`
   - Look for "Optimization Guide On Device Model"
   - Should show version number when ready

### Step 2: Install the Extension

1. Download this repository (or clone it)
2. Open Chrome and go to: `chrome://extensions/`
3. Toggle **"Developer mode"** (top right corner)
4. Click **"Load unpacked"**
5. Select the `pii-shield` folder
6. You should see the 🛡️ icon in your toolbar!

### Step 3: Test It!

**Option A: Use Test Page**
1. Open `test.html` in Chrome
2. Try the example messages with PII
3. Click "Send Message"
4. Watch PII get masked with ######

**Option B: Test on Real LLM**
1. Go to ChatGPT, Claude, or Gemini
2. Type: "Contact john.smith@company.com about project X"
3. Press Enter
4. See the notification and masked text!

### Troubleshooting

**Extension not working?**
- Check if Gemini Nano is downloaded: `chrome://components/`
- Try disabling and re-enabling the extension
- Check console for errors: Right-click extension → Inspect popup

**Prompt API not available?**
- Make sure both flags are enabled
- Restart Chrome completely
- Wait for model download to complete
- Try on Chrome 127 or later

**PII not being detected?**
- The extension will fall back to regex patterns
- Check settings in popup (click extension icon)
- Make sure detection types are enabled

### Next Steps

- Read [README.md](README.md) for full documentation
- Watch demo video (link in SUBMISSION.md)
- Customize settings via extension popup
- Try with different LLM interfaces

### Support

If you encounter issues:
1. Check Chrome version (must be 127+)
2. Verify flags are enabled
3. Look at browser console for errors
4. Open an issue on GitHub

## Project Structure

```
pii-shield/
├── manifest.json          # Extension configuration
├── content.js            # Main PII detection logic
├── background.js         # Stats tracking
├── popup.html/js         # Settings UI
├── styles.css            # Notification styles
├── test.html             # Testing page
├── icons/                # Extension icons
├── README.md             # Full documentation
├── DEMO_SCRIPT.md        # Video demo script
├── SUBMISSION.md         # Hackathon submission
└── LICENSE               # MIT License
```

## Tips

- Click the extension icon to view stats and configure settings
- PII Shield works on: ChatGPT, Claude, Gemini, Copilot, and more
- All processing is 100% local - your data never leaves your device
- Works offline after model is downloaded

## Development

Want to modify the extension?

1. Edit the files
2. Go to `chrome://extensions/`
3. Click the refresh icon on PII Shield
4. Test your changes

## Questions?

Check SUBMISSION.md for detailed technical information and my contact details.

Happy testing! 🛡️
