# Construction Detail Analyzer

Upload a construction detail drawing (wall section, connection detail, etc.) and get an AI-powered analysis that identifies:

- **Scope gaps** between trades (Critical / High / Medium / Low severity)
- **Installation sequence** with trade assignments, durations, and hold points
- **Trade coordination plan** with milestones and submittals
- **Lead time items** and schedule constraints

## Setup

```bash
cp .env.example .env
# Add your Anthropic API key to .env
npm install
npm run dev
```

The app runs at `http://localhost:5173`. The backend API runs on port 3001.

## Supported File Types

- Images: JPG, PNG, WebP
- Documents: PDF

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Express.js
- **AI**: Claude claude-sonnet-4-6 (Anthropic)
