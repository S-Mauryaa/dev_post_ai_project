# Omega DevPost — Deploy-ready Next.js App

This project is a deploy-ready Next.js (App Router) app that uses the OpenAI API to generate LinkedIn and X/Twitter captions based on user input.

## Setup (Local)

1. Install dependencies:

```bash
npm install
```

2. Create a file `.env.local` in the project root and add:

```bash
OPENAI_API_KEY=sk-... (your OpenAI API key)
```

3. Run the development server:

```bash
npm run dev
```

4. Open http://localhost:3000

## Deploy (Vercel)

1. Push this repository to GitHub.
2. Import the repo on Vercel.
3. Add `OPENAI_API_KEY` in the Vercel project's Environment Variables.
4. Deploy.

## Notes
- Do NOT commit your API key. Use environment variables.
- The API route uses the OpenAI Chat Completions endpoint; update the model name to one available on your account.
