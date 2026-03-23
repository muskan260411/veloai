# Velo AI - Intelligent Meeting Platform

Velo AI is a premium meeting platform with integrated AI agents that provide real-time interaction, automated summarization, and detailed post-meeting analysis.

## Features

- **Real-time AI Interaction**: Interactive AI participant during calls with robot avatar and voice (TTS).
- **Automated Summarization**: Detailed meeting summaries generated automatically using Google Gemini.
- **Post-Meeting Chat**: Interact with an AI agent about your meeting context.
- **Premium Integrations**: Powered by Stream Video/Chat, Polar for subscriptions, and Google Gemini for AI.

## Getting Started

### 1. Prerequisites
- Node.js 18+
- [Neon Database](https://neon.tech/) account
- [Stream.io](https://getstream.io/) account (Video & Chat)
- [Polar.sh](https://polar.sh/) account
- [Google AI Studio](https://aistudio.google.com/) API Key

### 2. Setup Environment Variables
Copy `.env.example` to `.env` and fill in your keys:
```bash
cp .env.example .env
```

### 3. Install Dependencies
```bash
npm install --legacy-peer-deps
npm install @vapi-ai/web
```

### 4. Sync Database Schema
```bash
npm run db:push
```

### 5. Run Locally

#### Start the Next.js Dev Server
```bash
npm run dev
```

#### Start the Inngest Dev Server (Required for AI Summaries)
To handle meeting processing locally, you must run the Inngest dev server:
```bash
npx inngest-cli@latest dev
```

## AI Agent Configuration

### How the AI works in this project:
- **In-Call Interaction**: Uses a custom UI and Browser Text-to-Speech (TTS) for dynamic feedback.
- **Summarization**: Triggered via Inngest functions using Gemini 1.5 Flash.
- **Real-time Voice**: Native Stream bot integration requires an `OPENAI_API_KEY`.

### Local Development Tips:
- **Port 3000**: The project is configured to always run on `localhost:3000`.
- **Manual LifeCycle**: Since webhooks aren't reachable on localhost without ngrok, use the manual **"Start Meeting"** and **"Complete & Process AI"** buttons provided in the meeting details UI to trigger workflows.

## Deployment
Ensure all environment variables are set in your deployment platform (Vercel/Netlify) and that your database migrations are synced.

---
Built with Next.js, Stream, Gemini, and Polar.
