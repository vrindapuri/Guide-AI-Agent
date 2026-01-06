# UPMENTOR-X AI Agent

An AI-powered career guidance and mentorship platform built with Next.js and React.

## Features

- 🤖 Interactive AI chatbot for career guidance
- 💬 Real-time chat interface with message history
- 🎯 Three CTA cards showcasing different mentorship services:
  - **Starter**: Career Clarity Call (₹599)
  - **Guided**: Role/Career Transition (₹999-₹1,999)
  - **Advisory**: Founder & Leadership Advisory (₹3,499+)
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Fast and optimized with Next.js 14

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # Backend API for chatbot
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── ChatBot.tsx           # Main chatbot component
│   └── CTACards.tsx          # CTA cards component
└── package.json
```

## Tech Stack

- **Frontend**: React 18, Next.js 14
- **Backend**: Next.js API Routes
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## Customization

### Adding AI Integration

To integrate with OpenAI, Anthropic, or other AI services, modify `app/api/chat/route.ts`:

```typescript
// Example with OpenAI
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Use in POST handler
const completion = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [...]
})
```

### Styling

Modify `tailwind.config.ts` to customize colors and theme.

## License

MIT

