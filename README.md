<div align="center">
  <img src="https://img.icons8.com/?size=150&id=t7fLw4T0tq1m&format=png&color=40C057" alt="KrishiMitra Logo" width="100"/>
  <h1>🌾 KrishiMitra AI</h1>
  <p><strong>Bridging the Digital Divide for the Modern Farmer</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Status-Hackathon_Ready-success?style=for-the-badge" alt="Status" />
    <img src="https://img.shields.io/badge/AI_Powered-Gemini_2.5_Flash-blue?style=for-the-badge" alt="AI Powered" />
    <img src="https://img.shields.io/badge/Frontend-React_%7C_Tailwind_v4-06B6D4?style=for-the-badge" alt="Frontend" />
  </p>
</div>

---

## 💡 The Vision (What Makes Us Unique)

While most AI tools target urban professionals and developers, **KrishiMitra AI** is built specifically for the grassroots agricultural sector. We recognized that the biggest barrier to AI adoption in farming isn't the AI model itself—it's **accessibility and user experience**.

**The KrishiMitra Difference:**
* 🎙️ **Voice-First Navigation:** A custom-built speech recognition interface (English/Hindi/Punjabi capable) allows farmers with low literacy to speak naturally to the AI instead of typing.
* 📸 **Frictionless Multimodal Scanning:** Instead of complex forms, farmers simply point their camera at a diseased leaf. Our app seamlessly processes the image through Gemini's 2.5 Flash vision model to instantly provide actionable, local treatment plans.
* 🌩️ **Zero-Config Hyperlocal Weather:** We bypass the need for paid API keys by leveraging Open-Meteo, instantly translating complex meteorological data into plain-language "Farming Advisories" (e.g., *"Heavy rain expected. Delay pesticide spray."*).
* 🪶 **Hackathon-Optimized "Demo Mode":** Built-in instant bypasses for Auth screens ensure that the app can be perfectly demonstrated to judges without fumbling with OTPs or live database credentials.

---

## ✨ Core Features

| Feature | Description | Innovation |
|---------|-------------|------------|
| **Smart Chatbot** | WhatsApp-style conversational UI powered by Gemini 2.5 Flash. | Automatically detects context. Includes text-to-speech so the app *talks back* to the farmer. |
| **Crop Doctor** | Upload an image of a leaf or stem to detect diseases instantly. | Parses complex botanical AI output into simple, actionable Markdown checklists. |
| **Advisory Dashboard** | Real-time weather and temperature insights based on exact GPS coordinates. | Translates weather data into specific farming advice instead of just showing numbers. |
| **Farmer Profile** | Digital identity card tracking the historical health scans of the user's crops. | Color-coded visual history allows tracking of seasonal disease outbreaks. |

---

## 🛠️ Tech Stack & Architecture

We specifically chose a lightweight, serverless-frontend architecture to guarantee speed and zero-latency during the hackathon pitch:

- **Frontend Framework:** React 19 + Vite (for lightning-fast HMR and minimal bundle size)
- **Styling Engine:** Tailwind CSS v4 + Lucide React Icons (for a premium, modern agricultural aesthetic)
- **AI Brain:** Google Generative AI SDK (`gemini-2.5-flash` model for both text and vision)
- **Voice Engine:** Web Speech API + `react-speech-recognition`
- **Weather Data:** Open-Meteo Free API (Requires zero authentication, perfect for scaling)
- **Authentication:** Firebase Auth (Configured with UI-level Demo Bypasses)

---

## 🚀 Quick Setup (Run Locally)

Get the project running on your local machine in less than 2 minutes.

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd farmer
npm install
```

### 2. Configure AI
Open `src/config.ts` and ensure your Google Gemini API key is present:
```typescript
export const GOOGLE_API_KEY = 'your_gemini_api_key_here';
```
*(Note: No Weather API key is required! We engineered it to use Open-Meteo free endpoints).*

### 3. Launch
```bash
npm run dev
```
Navigate to `http://localhost:5173`. Click the **"Skip Auth (Demo Mode)"** button on the login screen to instantly bypass Firebase and access the main dashboard.

---

<div align="center">
  <i>Built with ❤️ for farmers everywhere.</i>
</div>
