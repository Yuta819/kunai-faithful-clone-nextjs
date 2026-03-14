# Kunai Faithful Clone

Next.js + TypeScript recreation of the `https://kunai.framer.website/` template.

## Stack

- Next.js App Router
- TypeScript
- Framer Motion
- Playwright for visual inspection scripts

## Local Development

```bash
npm install
npm run dev
```

Default build check:

```bash
npm run build
```

## Visual Inspection

Capture the reference site:

```bash
node scripts/inspect-kunai.mjs
```

Capture the local app:

```bash
TARGET_URL=http://127.0.0.1:3000 OUTPUT_DIR=research-local node scripts/inspect-kunai.mjs
```

`research/` and `research-local/` are ignored from git.

## Deploy on Vercel

This repository is already structured for Vercel as a standard Next.js app.

- Framework preset: `Next.js`
- Build command: `npm run build`
- Output directory: leave empty
- Install command: `npm install`
