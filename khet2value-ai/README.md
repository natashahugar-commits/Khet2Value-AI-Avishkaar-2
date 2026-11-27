# Khet2Value AI — The Voice of Rural Innovation

> **"Waste Has a Future. Every Village Has Value."**  
> Built for **AVISHKAAR Season 4 — Problem Statement WM-02**: *Value Addition to Rural Waste for Better Waste Management*.

## Problem Statement
Every harvest leaves behind millions of tonnes of agricultural residues (rice straw, husks, banana pseudostems, coconut shells, vegetable trimmings). Smallholder farmers and rural entrepreneurs often face high collection costs, lack local processing guidance in their native language, and have no transparent way to compare financial feasibility before spending scarce capital—resulting in open burning or lost rural income.

## Solution Overview
**Khet2Value AI** is a rural intelligence platform and regional-language voice companion that guides farmers and rural enterprises from raw agricultural residue to realistic value-added products:

1. **Mitra AI (Regional-Language Voice Companion)**: Supports **English**, **ಕನ್ನಡ (Kannada)**, and **हिन्दी (Hindi)** with browser speech recognition, read-aloud synthesis, live waveform feedback, quick prompts, typed fallback, and server-side Gemini AI integration.
2. **AI Waste Passport & Value Pathway Engine**: Upload a residue photo or enter material, quantity, moisture, location, equipment, and budget to generate a structured batch passport (`K2V-...`) with uncertainty-aware hypotheses and 3 conditional value pathways (e.g., Oyster Mushroom Substrate, Biomass Briquettes, Enriched Compost & Mulch).
3. **Rural Business Profit Lab**: Interactive financial simulator calculating total cost, gross revenue, pre-tax profit, profit margin, break-even price/output, per-kg unit economics, and Conservative / Moderate / Optimistic sensitivity scenarios with a printable report.
4. **Village Value Exchange**: Searchable demonstration exchange connecting supply lots with regional demand (nurseries, biomass processors, FPOs), supporting new user listings and enquiries.
5. **Did You Know? — Rural Reality & Possibility**: Verified facts sourced from ICAR, FAO, MNRE, NABARD, and Coir Board with Mitra AI read-aloud and a daily village discovery log.
6. **Rural Impact Intelligence & Business Model**: Strict separation of actual user-recorded batches from illustrative forecasts, plus an editable 7-stream commercial pricing experiment dashboard.

## Architecture
- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 + Vite
- **Backend**: Express (`server.ts`) serving Vite middleware in development and static assets in production, plus `/api/health`, `/api/mitra/chat`, and `/api/passport/analyze`
- **AI SDK**: `@google/genai` (`gemini-4-hydrogen`) executed strictly server-side using `process.env.GEMINI_API_KEY`
- **Voice**: Web Speech API (`SpeechRecognition` + `SpeechSynthesis`) with BCP-47 locale mapping (`en-IN`, `kn-IN`, `hi-IN`) and graceful offline/typed fallbacks
- **Persistence**: Client `localStorage` storing user-created batches, listings, and enquiries separately from built-in sample demonstration records

## Setup Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (see `.env.example`):
   - Set `GEMINI_API_KEY` in `.env` or your host environment secrets panel to enable live Gemini AI text and multimodal Waste Passport analysis.
   - Without `GEMINI_API_KEY`, Khet2Value AI transparently activates **Offline Demo Guidance** mode so judges can explore all workflows immediately.
3. Run the development server (port `3000`):
   ```bash
   npm run dev
   ```
4. Build and run for production:
   ```bash
   npm run build
   npm start
   ```

## Hackathon Demonstration Mode
Click **"Start Kannada 500 kg Demo"** on the Overview page (or **"Load 500 kg Rice Straw Demo"** in the workspace toolbar) to:
- Switch the interface and Mitra AI into **ಕನ್ನಡ (Kannada)**.
- Open the **500 kg Dry Rice Straw** (`K2V-DEMO-500RS`, Mandya, Karnataka) Waste Passport.
- View a pre-loaded Kannada voice/text Q&A in Mitra AI.
- Compare 3 conditional pathways and adjust illustrative financial assumptions in **Profit Lab**.
## Live Prototype

**Try Khet2Value AI here:** [Open Live Website]https://khet2-value-ai-avishkaar-2.vercel.app/

## Demo Video

See the prototype demonstration in [Project Documentation](PROJECT_DOCUMENTATION.md).
## Limitations & Responsible AI Safeguards
- **No Lab Proof from Photos**: Visual observations and material characteristics are explicitly marked as preliminary hypotheses, never proof of chemical composition, moisture %, or safety.
- **No Guaranteed Earnings**: Profit Lab figures default to editable illustrative assumptions.
- **Demo Exchange Listings**: Sample listings in Village Value Exchange are clearly tagged as *Demonstration Listings* rather than verified buyers.
- **Browser Speech Support**: Live voice recognition relies on browser Web Speech API support and microphone permissions; a typed input is always available.
