# Personal Portfolio — Atelier Canvas

Personal portfolio site for a software engineer. Next.js (App Router) + TypeScript + Tailwind, with MDX-driven blog posts.

## Quick start

```bash
npm install
cp .env.example .env.local
# optional: edit .env.local if your local AI chat endpoint is different
npm run dev
```

Visit http://localhost:3000.

The site itself runs without an API key. The floating "Ask me" chatbot calls a local AI streaming service at `http://127.0.0.1:4000/chat/stream` by default; set `LOCAL_AI_CHAT_URL` if your endpoint is different.

## Tasks you'll want to do first

The scaffold uses placeholders. Search for `TODO` to find them, or update these files:

- `src/lib/site.ts` — your name, role, status, bio, location, email, GitHub/LinkedIn URLs.
- `public/profile.webp` — your photo (already populated).
- `src/content/experience.ts` — the `ROLES` array and `SKILLS` array.
- `src/content/projects.ts` — the `PROJECTS` array.
- `src/components/RightNow.tsx` — the home-page "Right now" snippet (refresh every few weeks so it doesn't go stale).
- `src/app/contact/page.tsx` — comment at the top of the file points at where to wire a real form backend (Formspree, Resend, etc.).

**Note:** the chatbot reads its knowledge from `src/lib/site.ts`, the experience/projects modules above, and your blog post frontmatter. As you edit those files, the chatbot's answers update automatically — no separate "knowledge base" to maintain.

## Adding a blog post

Drop a new MDX file in `src/content/blog/`. The filename (minus `.mdx`) becomes the URL slug. Frontmatter:

```mdx
---
title: My New Post
date: 2026-05-01
excerpt: One-line summary that appears on the blog index.
tags: [react, performance]
cover: /blog-covers/my-cover.jpg   # optional
---

Body markdown + JSX here.
```

Save the file, refresh `/blog` — the new post is live. `npm run build` will pre-render every post at build time.

## Sections

- `/` — hero with name/status/bio + recent posts
- `/blog` — post index
- `/blog/[slug]` — post detail (MDX)
- `/projects` — project grid
- `/experience` — career timeline + skills
- `/contact` — form + socials

## Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v3 with the Atelier Canvas design tokens (see `tailwind.config.ts` and `Design.md`)
- `next-mdx-remote` + `gray-matter` + `reading-time` for blog content
- GSAP for entrance animations and scroll reveals
- Local AI service integration for the chatbot via the `/api/chat` route handler
- Newsreader (serif) + Manrope (sans) via `next/font/google`
- Material Symbols Outlined for icons

## Chatbot — local AI

The chatbot route streams a JSON payload to the local service:

```json
{ "context": "...", "message": "..." }
```

`src/app/api/chat/route.ts` includes the portfolio prompt and recent conversation history in `context`, sends the visitor's latest question in `message`, and pipes the streaming text response back to the browser.
