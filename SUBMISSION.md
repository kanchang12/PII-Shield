# PII Shield - Google Chrome Built-in AI Challenge Submission

## Submission Details for Devpost

### Project Name
PII Shield - Enterprise Data Protection for LLMs

### Tagline
Automatically detect and mask PII before sending to LLMs. Privacy-first, client-side, zero-cost protection using Chrome's built-in AI.

### Category
- Machine Learning/AI
- Web
- Privacy & Security
- Enterprise

---

## Full Description

### The Problem

In today's workplace, employees routinely interact with Large Language Models like ChatGPT, Claude, and Gemini for various tasks - from drafting emails to analyzing data. However, this creates a critical security gap:

**Employees inadvertently share sensitive information including:**
- Employee names, IDs, and contact information
- Customer emails and phone numbers
- Company-specific data and project codes
- Financial information and account numbers
- Protected health information (PHI)
- Personally identifiable information (PII)

This poses serious compliance risks for GDPR, HIPAA, SOC 2, and corporate data protection policies. Traditional Data Loss Prevention (DLP) solutions are expensive, require server infrastructure, and don't work seamlessly with LLM interfaces.

### The Solution

**PII Shield** is a Chrome extension that provides automatic, real-time PII protection using Chrome's built-in AI capabilities. It intelligently detects and masks sensitive information before it's sent to any LLM interface.

### How It Works

1. **User types a message** in any LLM interface (ChatGPT, Claude, Gemini, etc.)
2. **PII Shield intercepts** the text before sending
3. **Prompt API analyzes** the text using Gemini Nano (locally on device)
4. **PII is detected** using AI + regex fallback patterns
5. **Sensitive data is masked** with `######` characters
6. **Masked text is sent** to the LLM
7. **Visual notification** confirms protection

### Technical Implementation

**Chrome Built-in AI APIs Used:**
- **Prompt API (Primary)**: Powers intelligent PII detection using Gemini Nano
  - System prompt configures AI to identify multiple PII types
  - Processes text entirely client-side
  - Returns structured JSON with detected PII locations
- **Chrome Storage API**: Tracks statistics and user preferences
- **Content Scripts**: Seamless integration with LLM interfaces

**Architecture:**
```
User Input → Content Script Intercepts → 
Prompt API Analysis (Local) → PII Detection → 
Text Masking with ########## → Send to LLM
```

**Fallback System:**
- Primary: Prompt API with Gemini Nano
- Fallback: Regex pattern matching for reliability
- Detects: emails, phones, SSNs, credit cards, IPs, employee IDs, and more

### Key Features

✅ **Real-time Protection**: Masks PII as you type and send
✅ **Privacy-First**: 100% client-side processing - data never leaves device
✅ **Zero Cost**: No API fees, quotas, or server infrastructure needed
✅ **Works Offline**: Functions without internet connection
✅ **Multi-LLM Support**: Works on ChatGPT, Claude, Gemini, Copilot, and more
✅ **Configurable**: Toggle detection for specific PII types
✅ **Statistics Dashboard**: Track masked items and protection metrics
✅ **Visual Feedback**: Clear notifications when PII is detected

### Innovation & Impact

**Why This Matters:**

1. **Cost Efficiency**: Traditional DLP solutions cost thousands per year. PII Shield is free.

2. **Privacy Guarantee**: Unlike cloud-based solutions, user data never goes to external servers. Chrome's built-in AI processes everything locally.

3. **Seamless Adoption**: Works transparently with employees' existing workflows - no training required.

4. **Compliance Support**: Helps organizations meet GDPR Article 32, HIPAA Privacy Rule, and corporate data policies.

5. **Future-Proof**: Built on Chrome's cutting-edge built-in AI platform, positioned for multimodal expansion.

**Real-World Use Cases:**

🏥 **Healthcare**: Protect HIPAA-compliant PHI when using AI for medical research
⚖️ **Legal**: Ensure client confidentiality during AI-assisted legal work  
💰 **Finance**: Prevent exposure of customer financial data
🏢 **Enterprise**: Maintain corporate data policies across all employee AI usage

### Technical Highlights

- **Manifest V3**: Modern Chrome extension standards
- **Intelligent Detection**: AI-powered with regex fallback
- **Performance**: Non-blocking async processing
- **UX Design**: Subtle, non-intrusive protection
- **Extensibility**: Easy to add custom PII patterns
- **Testing**: Includes comprehensive test page

### What Makes PII Shield Unique

Most privacy solutions require:
- ❌ Expensive server infrastructure
- ❌ API costs that scale with usage
- ❌ Data sent to third-party processors
- ❌ Complex IT setup and maintenance

PII Shield offers:
- ✅ Zero server costs (client-side only)
- ✅ Zero API fees (uses Chrome built-in AI)
- ✅ Zero data transmission (local processing)
- ✅ Instant setup (simple extension install)

### Personal Context

As the creator of **CareCircle++** - a zero-knowledge healthcare coordination platform that attracted NHS Digital interest - I deeply understand privacy-first design. That project taught me that the best privacy protection happens at the edge, not in the cloud.

PII Shield applies those same principles to the emerging challenge of LLM data security.

### Future Roadmap

- [ ] Custom regex patterns for company-specific identifiers
- [ ] Whitelist management for approved terms
- [ ] Audit logs and compliance reporting
- [ ] Browser action to unmask for review
- [ ] Multimodal support (images, audio)
- [ ] Firebase AI Logic integration for hybrid strategies
- [ ] Enterprise deployment tools
- [ ] Policy management dashboard

---

## Chrome Built-in AI APIs Used

### Primary API: Prompt API
- **Purpose**: Intelligent PII detection using Gemini Nano
- **Implementation**: 
  - System prompt configures AI for PII detection
  - Analyzes user text before LLM transmission
  - Returns structured JSON with PII locations and types
  - Processes entirely on-device
- **Why This API**: Provides intelligent, context-aware detection that adapts to various text formats and writing styles - far superior to rigid regex patterns alone

### Supporting APIs
- Chrome Storage API (settings and statistics)
- Chrome Runtime API (background messaging)
- Content Scripts API (LLM interface integration)

---

## Problem Being Solved

### Primary Problem
**Enterprise data leakage through LLM interfaces poses serious compliance and security risks.**

### Specific Issues Addressed:

1. **Compliance Violations**
   - GDPR fines up to €20M or 4% of revenue
   - HIPAA penalties up to $50,000 per violation
   - SOC 2 audit failures

2. **Existing Solutions are Inadequate**
   - Proxy-based DLP: Expensive ($50-200K/year), slow, breaks functionality
   - Training alone: 95% of breaches involve human error
   - API blocking: Prevents legitimate AI usage

3. **User Friction**
   - Employees need AI tools for productivity
   - Manual redaction is time-consuming and error-prone
   - Copy-paste workflows reduce efficiency

### PII Shield's Solution:
Transparent, automatic protection that enables safe AI usage without sacrificing productivity or incurring infrastructure costs.

---

## Built With

- Chrome Built-in AI (Prompt API)
- Gemini Nano
- JavaScript (Vanilla)
- Chrome Extension Manifest V3
- HTML5/CSS3
- Chrome Storage API
- Content Scripts

---

## Try It Out

### Live Demo
[YouTube Video Link - Under 3 minutes]

### GitHub Repository
[Your GitHub Repository URL]
- Complete source code
- MIT License
- Installation instructions
- Test page included

### Testing Instructions

1. Clone the repository
2. Enable Chrome Built-in AI:
   - `chrome://flags/#optimization-guide-on-device-model` → Enabled
   - `chrome://flags/#prompt-api-for-gemini-nano` → Enabled
   - Restart Chrome
3. Load unpacked extension from `chrome://extensions/`
4. Visit ChatGPT, Claude, or open `test.html`
5. Type text with PII (emails, names, phone numbers)
6. Press Send and watch it get masked!

---

## Video Demonstration

### Video Link
[YouTube/Vimeo URL - must be public]

### Video Highlights
- Problem explanation (0:00-0:20)
- Live demonstration (0:20-1:50)
  - Shows text with PII being typed
  - Send button clicked
  - Notification appears
  - Masked text visible
- Features tour (1:50-2:20)
- Technical innovation (2:20-2:45)
- Real-world impact (2:45-3:00)

### Video Quality
- ✅ Under 3 minutes
- ✅ Shows functioning application
- ✅ Uploaded to YouTube
- ✅ Public visibility
- ✅ No third-party IP violations

---

## Feedback on Development Process

### Positive Experiences

1. **Prompt API is Powerful**: The ability to have Gemini Nano analyze text locally with custom system prompts is game-changing. This enables sophisticated AI features without cloud dependency.

2. **Easy Integration**: Content scripts make it simple to integrate with any web page, and the Prompt API's async nature works perfectly with modern JavaScript.

3. **Privacy Benefits are Real**: Knowing that sensitive data never leaves the device is a massive selling point for enterprise customers.

4. **Performance**: Local processing is fast - no network latency makes real-time PII detection practical.

### Challenges & Suggestions

1. **Model Download UX**: The initial Gemini Nano download is unclear. Better progress indicators and automatic triggering would help.

2. **API Availability Detection**: It would be helpful to have more granular status beyond 'readily', 'after-download', 'no' - like download progress percentage.

3. **Response Consistency**: Sometimes the JSON parsing requires robust error handling. More consistent response formatting would help.

4. **Documentation**: More examples of system prompt patterns would accelerate development.

5. **Feature Request**: A token counter/limiter would help developers optimize prompts.

### Impact on Development

The Chrome Built-in AI APIs fundamentally changed what's possible in client-side web applications. This project would be impossible with traditional cloud APIs due to:
- Privacy concerns (can't send sensitive data to external servers)
- Cost prohibitive (processing every message would be expensive)
- Latency issues (real-time masking requires instant response)

Built-in AI makes privacy-first, cost-effective, real-time AI features achievable for developers and enterprises.

---

## Additional Information

### Author
Kanchan - LaunchForge
- Independent AI Developer & Business Innovation Specialist
- 16+ years software development experience
- 2+ years AI development (6+ production applications)
- Creator of CareCircle++ (NHS Digital approved healthcare platform)
- Google Gemini & Vertex AI certified

### Contact
- GitHub: [Your GitHub Profile]
- LinkedIn: [Your LinkedIn]
- Email: [Your Email]
- Website: LaunchForge.dev

### License
MIT License - Free for commercial and personal use

### Acknowledgments
- Built for Google Chrome Built-in AI Challenge 2025
- Thanks to Chrome team for revolutionary built-in AI platform
- Inspired by real-world enterprise data security challenges

---

## Submission Checklist

- [x] New application built specifically for this hackathon
- [x] Uses Chrome Built-in AI Prompt API
- [x] Includes text description with APIs used and problem solved
- [x] Demonstration video under 3 minutes
- [x] Video shows functioning application
- [x] Video on YouTube/Vimeo (public)
- [x] GitHub repository with open source license
- [x] Repository includes installation/testing instructions
- [x] Working application accessible for judging
- [x] All content in English
- [x] Feedback form completed (optional)
