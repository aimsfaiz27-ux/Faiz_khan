# Faiz Khan Personal Portfolio

Editorial portfolio and interactive Motion Lab built with Next.js App Router and TypeScript and Tailwind CSS and Lenis and GSAP and Framer Motion.

## Placeholders To Fill Before Going Live

Contact email (`Faizkhan@webixus.com`), LinkedIn (`https://www.linkedin.com/in/faiz-khan-webixus/`), GitHub (`https://github.com/m-faizkhan`), and WhatsApp (`03062573751`) are already configured in `lib/constants.ts`. Replace the remaining placeholder assets and credentials below before deploying:

1. **CV PDF file**:
   Replace `public/Faiz-Khan-CV.pdf` with your actual resume PDF while keeping the exact filename `Faiz-Khan-CV.pdf`.
2. **Portrait photo**:
   Replace `public/faiz-portrait.webp` with your real portrait photo in `.webp` format (recommended ratio 4 to 5 such as 960 by 1200).
3. **Chatbot API key and model**:
   Copy `.env.example` to `.env.local` for local development and set:
   - `LLM_API_KEY`: Your OpenAI or Gemini or OpenAI compatible API key (kept strictly server side).
   - `CHAT_MODEL`: Model identifier such as `gpt-4o-mini` or `gemini-2.5-flash`.
   - `LLM_BASE_URL` (optional): Custom OpenAI compatible completions endpoint if needed.
   On Netlify add `LLM_API_KEY` and `CHAT_MODEL` (and optional `LLM_BASE_URL`) under Site configuration then Environment variables.

## Adding Projects Or Motion Experiments

- **Fifth project slot**: Open `data/projects.ts` and replace the `null` entry at index 4 in `PROJECT_SLOTS` with your next project object and save its `.webp` composite image in `public/projects/`.
- **Motion Lab stages**: Open `data/motion.ts` to add or edit stage metadata and register new stage components in `components/motion/`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Deploy On Netlify

1. Connect the repository to Netlify or deploy with the Netlify CLI.
2. Netlify uses `netlify.toml` (`npm run build` with `@netlify/plugin-nextjs`).
3. Configure `LLM_API_KEY` and `CHAT_MODEL` in Netlify environment variables so `/api/chat` calls your real LLM provider.
