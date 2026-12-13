# Master Global Education: deploy guide

An AI study companion (tutor, whiteboard teacher, flashcards, mind maps, practice papers, quizzes, advisor, friends, timer, many languages) powered by **Claude**.

Everything runs in the browser except one small piece: a **server function** that holds your Claude API key and forwards the AI requests. Your key is never sent to students' browsers.

```
public/            the app (index.html) + claude-shim.js + icons
api/claude.js      Vercel function
netlify/functions/ Netlify function
lib/handler.js     the shared server code (key, limits, validation)
server.js          zero-dependency Node server (any host / your laptop)
```

## 0. What you need

1. An **Anthropic API key**: https://console.anthropic.com → API keys. In the console, set a **monthly spend limit** before you share the app.
2. A free account on **Vercel** or **Netlify** (or any host that runs Node 18+).
3. **HTTPS** (Vercel and Netlify give you this automatically). The microphone, voice and clipboard only work on HTTPS.

## 1. Try it on your computer (2 minutes)

```bash
cp .env.example .env        # then open .env and paste your key
node server.js              # needs Node 18 or newer
# open http://localhost:3000
```
`localhost` counts as secure, so the microphone works here too.

## 2A. Deploy on Vercel

1. Create a GitHub repo and push this folder, **or** install the CLI: `npm i -g vercel`.
2. Vercel → *Add New Project* → import the repo (Framework: **Other**). No build command.
3. *Settings → Environment Variables*: add `ANTHROPIC_API_KEY` (and optionally the others below).
4. Deploy. With the CLI: `vercel --prod`.

## 2B. Deploy on Netlify

1. Push to GitHub, then *Add new site → Import an existing project*. Leave the build command empty (publish directory `public` is already set in `netlify.toml`).
2. *Site configuration → Environment variables*: add `ANTHROPIC_API_KEY`.
3. Deploy. With the CLI: `npm i -g netlify-cli && netlify deploy --prod`.

## 2C. Any other host (Render, Railway, Fly.io, a VPS)

Run `node server.js` (start command `npm start`) and set the environment variables. Put it behind HTTPS.

## Environment variables

| Name | Required | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | yes | Your Claude API key (server only) |
| `ANTHROPIC_MODEL` | no | Model to use. Default `claude-sonnet-5-5`. Change it if your account uses a different model |
| `ACCESS_CODE` | no, **recommended for public sites** | Visitors type this once. Stops strangers from spending your credit |
| `RATE_LIMIT_PER_10MIN` | no | AI requests per visitor every 10 minutes (default 60) |
| `ANTHROPIC_API_URL` | no | Only if you route through a proxy |
| `PORT` | no | `server.js` only (default 3000) |

## 3. Check it works (5 minutes)

1. Open your site → pick a country, level and subjects → finish the "About you" step.
2. **Tutor**: ask a question → you get an answer. (If you see "The server has no ANTHROPIC_API_KEY set", add the variable and redeploy.)
3. **Subjects**: open a subject → the topic list builds.
4. **Quiz**: answer wrong twice → Teacher Reindeer appears and teaches on the whiteboard.
5. **Flashcards**: tap to flip, swipe to mark. **Mind map**: drag bubbles, pinch to zoom.
6. **Settings → Translation**: pick Hindi → the screens change language.
7. **Friends**: copy an invite link and open it in another browser → "Add friend" appears.
8. Phone: open the site → *Share → Add to Home Screen*.

## Things to know

- **AI answers** arrive as one block (no word-by-word typing). Streaming needs a different hosting setup.
- **Student data stays on the student's device** (browser storage): progress, subjects, notes, and the age, student email and parent email. Nothing is stored on your server. The text a student types to the AI is sent to Claude through your server and is **not logged** by this code.
- **Emails** are used only to prefill the student's own email app ("Email exam dates", "Ask for help"). The app cannot send emails by itself.
- **Friends** are link-based "friend cards" (name, buddy, streak, XP) as of the moment they were shared. Live scores would need a database.
- **Under-14 students** must save a parent/guardian email before using Friends. If you serve real children, check the child-privacy rules for your country (for example COPPA in the US, GDPR-K in the EU) and add a privacy policy.
- **Voices** are the visitor's device voices. Some languages have none installed.
- **AI can be wrong.** Tell students to check important facts and book editions.
- Browsers: Chrome, Edge and Safari work best. Voice input does not work in Firefox.

## Updating

Replace `public/index.html` with a new version and redeploy. Keep `claude-shim.js` next to it.
