# Ranadeep Reddy Yasa — 3D Interactive Portfolio Website

A personal 3D animated portfolio website built for **Ranadeep Reddy Yasa** (B.Tech in Artificial Intelligence & Machine Learning at Woxsen University).

Featuring a **real-time 3D stylized human character in Three.js** based on his photograph, idle breathing, natural eye blinking, cursor head tracking, and real-time audio-driven lip synchronization with a natural AI-generated male voice.

---

## 🚀 Key Features

1. **Real-time 3D Three.js Character**:
   - Stylized 3D male avatar with facial identity mapped from Ranadeep's photograph.
   - Styled in a crisp white button-up shirt with rolled sleeves, tailored black trousers, and clean white sneakers.
   - Natural idle breathing, eye blinking every 3–5 seconds, and head look-at tracking following the cursor.
   - **Real-Time Lip Sync**: Jaw drops and mouth visemes articulate in real-time synced to audio frequency and amplitude using Web Audio API `AnalyserNode`.

2. **AI Male Voice Introduction**:
   - Neural young male voice introducing Ranadeep, his background in AI/ML, and full-stack engineering.
   - Voice controller with **Play**, **Pause**, **Replay**, **Mute**, and animated frequency wave visualizer.
   - Optional ElevenLabs API integration support (`VITE_ELEVENLABS_API_KEY`).

3. **Authentic Resume Information**:
   - **About Me**: Interactive 3D holographic Developer ID badge with lanyard and physics tilt effect.
   - **Technical Skills**: Filtered categories (AI & Machine Learning, Data Science, Programming Languages, Frontend, Databases & Core CS).
   - **Projects**: 5 academic and engineering projects with highlights, stacks, and GitHub links.
   - **Experience & Education**: Woxsen University degree, Learn Depth Academy ML Internship, C Bhanu's Interiors client deliverable, and verified certifications.
   - **Contact**: Direct email (`ranadeepreddyyasa@gmail.com`), phone (`+91 90146 85763`), and functional contact form.
   - **Download Resume**: Direct download of generated `Ranadeep_Reddy_Yasa_Resume.pdf`.

4. **Editorial Visual Design**:
   - Warm cream/ivory backdrop (`#FAF7F2`) with dark navy accents (`#0F172A`).
   - Editorial serif and modern grotesque typography (Instrument Serif + Plus Jakarta Sans).
   - Subtle scroll-triggered camera depth transitions.

---

## 🛠 Tech Stack

- **Framework**: React 19 + Vite 6
- **3D Graphics**: Three.js (r174) with WebGL real-time rendering & shadows
- **Audio & Lip Sync**: Web Audio API `AudioContext` & `AnalyserNode`
- **Voice Synthesis**: Edge-TTS Neural Male Voice + ElevenLabs Integration
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide Icons & Custom Vector SVGs
- **Deployment**: Vercel ready (`vercel.json`)

---

## 📦 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run local development server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Build for production
```bash
npm run build
```

---

## 🌐 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npx vercel
```

### Option 2: GitHub & Vercel Dashboard
1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - 3D Portfolio"
   git remote add origin https://github.com/ranadeepyasa/portfolio.git
   git push -u origin main
   ```
2. Import the repository into [Vercel](https://vercel.com).
3. The build settings are auto-configured by `vercel.json` (`npm run build` -> `dist`).
