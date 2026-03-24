# Velo AI - Intelligent Meeting Platform

Velo AI is a premium meeting platform with integrated AI agents that provide real-time interaction, automated summarization, and detailed post-meeting analysis.

## Features

- **Real-time AI Interaction**: Interactive AI participant during calls with robot avatar and voice (TTS).
- **Automated Summarization**: Detailed meeting summaries generated automatically using **OpenAI (GPT-4o)**.
- **Post-Meeting Chat**: Interact with an AI agent about your meeting context.
- **Premium Integrations**: Powered by Stream Video/Chat, Polar for subscriptions, and OpenAI.

## Getting Started

### 1. Prerequisites
- Node.js 18+
- [Neon Database](https://neon.tech/) account
- [Stream.io](https://getstream.io/) account (Video & Chat)
- [Polar.sh](https://polar.sh/) account
- [OpenAI](https://platform.openai.com/) API Key
- [Google AI Studio](https://aistudio.google.com/) API Key (Optional for fallback)

### 2. Setup Environment Variables
Copy `.env.example` to `.env` and fill in your keys:
```bash
cp .env.example .env
```
Ensure `OPENAI_API_KEY` is set for all AI features.

### 3. Install Dependencies
> [!IMPORTANT]
> You **must** use `--legacy-peer-deps` due to the specific version of Stream's OpenAI integration.
```bash
npm install --legacy-peer-deps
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
To handle meeting processing locally, you must run the Inngest dev server in a separate terminal:
```bash
npx inngest-cli@latest dev
```
Visit `http://localhost:8288` to see the live processing dashboard.

## AI Agent Configuration

### How the AI works in this project:
- **In-Call Interaction**: Uses a custom UI and Browser Text-to-Speech (TTS) for dynamic feedback.
- **Summarization**: Powered by OpenAI (GPT-4o) via Inngest functions.
- **Real-time Voice**: Native Stream bot integration requires an `OPENAI_API_KEY`.

### Local Development Tips (No ngrok needed):
- **Manual Start/Complete**: Use the **"Start Meeting"** and **"Complete & Process AI"** buttons in the meeting UI to trigger workflows without webhooks.


## Deployment
Ensure all environment variables are set in your deployment platform (Vercel/Netlify) and that your database migrations are synced.

---
Built with Next.js, Stream, OpenAI, and Polar.
