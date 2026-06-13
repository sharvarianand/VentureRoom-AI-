# 🚀 VentureRoom AI — Cinematic Virtual Shark Tank Simulation

VentureRoom AI is an immersive, voice-driven "Shark Tank" style simulation designed to prepare founders for real-world venture capital pitching. Through multi-agent negotiation, visual intelligence, and hands-free voice interactions, founders can pitch their startups, survive rigorous interrogation, witness investor debates, and secure virtual funding.

---

## ⚡ Problem Statement (PS)
Pitching a startup to venture capitalists is highly stressful and unforgiving. Founders face several major hurdles:
*   **Static Preparation**: Traditional tools like pitch decks and generic chatbots do not simulate the dynamic, high-pressure environment of a live meeting.
*   **Unprepared for Objections**: Founders often struggle when investors interrupt, probe weaknesses, or challenge their unit economics.
*   **Lack of Negotiation Experience**: Understanding how to defend valuation, structure equity, and navigate counter-offers is difficult to practice without real-world consequences.

## 💡 The Solution (Sol)
VentureRoom AI bridges this gap by creating an immersive, multi-agent "Investor Arena" that simulates a real pitch meeting.
1.  **AI Committee Analysis**: Before entering the tank, a committee of specialized AI agents analyzes the startup, highlighting strengths, weaknesses, competitor threats, and market gaps.
2.  **Startup Evolution (V1.0 ➔ V2.0)**: The AI automatically refines the startup idea, proposing suggested revenue models, defensible moats, and a go-to-market strategy.
3.  **Live Voice Interrogation**: Founders face 5 distinct AI investors (Sharks) in a voice-driven round. The founder talks; the Sharks listen, respond, and challenge in real-time.
4.  **Investor War Room (Debate & Reveal)**: The Sharks debate the startup’s viability behind closed doors before revealing their final investment decisions (Offers vs. Rejections).

---

## ✨ Unique Features
*   **🎙️ Hands-Free Voice Interrogation**: Implements Web Speech API (Recognition/Synthesis) allowing founders to pitch naturally using their microphone.
*   **👤 Gender-Conscious Premium Voice Engine**: Automatically matches the voice selection to the gender and profile of the active Shark avatar using premium cloud-based voices (Google/Microsoft synthesis engines) at an optimal, natural speaking rate.
*   **📊 Dynamic Founder Metrics HUD**: Tracks *Founder Confidence*, *Business Understanding*, and *Investor Trust* metrics in real-time, updating dynamically based on verbal answers.
*   **⚖️ Live Negotiation & Deals**: Sharks propose structured term sheets (Investment Asked vs. Equity Demanded) which founders can accept or decline.
*   **🤖 Multi-Agent Debate Chamber**: Shows a real-time terminal feed of the Sharks debating unit economics, scalability, and market risks with each other.
*   **✨ Netflix-Quality Cinematic UI**: Built with a sleek glassmorphic dark theme, premium human investor avatars, neon glows, and custom SVG animations.
*   **🚀 One-Click Auto-Demo**: Allows users to watch a pre-recorded walkthrough featuring an impactful medical drone network startup (**AeroHeal**) to experience the full pipeline instantly.

---

## 🛠️ Tech Stack
*   **Core Framework**: Next.js 15 (App Router)
*   **Styling**: Tailwind CSS
*   **Animations**: Framer Motion
*   **AI Backend**: OpenRouter APIs (Orchestrated with `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` for complex reasoning and negotiation logic)
*   **Voice Interface**: Web Speech API (`SpeechSynthesis` & `webkitSpeechRecognition`)
*   **Data Visualization**: Custom SVG charts and dynamic gauge rings

---

## ⚙️ Local Development Setup

### 1. Clone the Repository
```bash
git clone https://github.com/sharvarianand/VentureRoom-AI-.git
cd VentureRoom-AI-
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and add your OpenRouter credentials:
```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL="nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free"
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to start pitching.

---

## ☁️ Deployment on Vercel

This application is fully optimized for quick deployment on **Vercel**.

1.  **Push to GitHub**: Make sure all your local commits are pushed to your remote repository.
2.  **Create New Vercel Project**: Go to [Vercel](https://vercel.com/new) and import your repository.
3.  **Configure Environment Variables**: Under the *Environment Variables* section during setup, add:
    *   `OPENROUTER_API_KEY`: *[Your OpenRouter API Key]*
    *   `OPENROUTER_MODEL`: `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`
4.  **Deploy**: Click **Deploy**. Vercel will automatically build the Next.js app and assign a production URL.
