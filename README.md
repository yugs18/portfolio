# Yug Sharma (`yugs18`) — Cybersecurity & Systems Portfolio

A dark, minimalist personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, grounded strictly in verified evidence from [`github.com/yugs18`](https://github.com/yugs18) and [Hack The Box (`@ShadowKiller000`)](https://profile.hackthebox.com/profile/01a1da02-4a48-7170-809c-c988453f9aef).

## Featured Work Highlighted

1. **`webcheck-report`** (`/projects/webcheck-report`) — Security-conscious HTTP/HTTPS diagnostic CLI with global-unicast SSRF IP filtering, pinned TCP sockets, TLS SNI/SAN verification, 61 passing tests, and `SECURITY_DEPLOYMENT.md`.
2. **`cyber-lab`** (`/projects/cyber-lab`) — Custom Python security utilities (`httppeek`, `portpeek`, `authz-matrix`, `sqlite-injection-demo`, 29 passing tests), Burp Suite Repeater experiments, 10 documented PortSwigger Web Security Academy labs, and technical notes.
3. **`c`** (`/projects/c`) — Low-level C systems & security primitives including `toralize` (`LD_PRELOAD` `connect()` hook + SOCKS4 proxy packet framing), `arcfour` (RC4 stream cipher), `getnextline`, and raw BSD sockets.

## Architecture & Live GitHub Sync

- **Server-side synchronization (`src/lib/github.ts`, `src/app/api/github/route.ts`):**
  - Fetches paginated public repositories from the GitHub REST API (`per_page=100`, all pages) along with profile stats, public events, and the live GitHub contributions calendar.
  - Supports an optional server-side `GITHUB_TOKEN` environment variable (increases rate limit from 60/hr to 5,000/hr). **Never expose tokens via `NEXT_PUBLIC_*`.**
  - Includes a 5-minute in-memory TTL cache and a live GitHub public-page sync fallback when the unauthenticated REST API quota is reached, keeping the Repository Explorer synchronized with GitHub without hardcoding the repository list.
- **Dedicated Project Detail Pages:** `/projects/webcheck-report`, `/projects/cyber-lab`, `/projects/c` with interactive SVG architecture diagrams, inspected modules, verified test status, and honest limitations.
- **Resume:** Print-friendly `/resume` view plus downloadable `public/Yug_Sharma_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Optional Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set `GITHUB_TOKEN` (optional, read-only public scope) if running frequent requests from a shared IP so the GitHub REST API does not rate-limit unauthenticated calls.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub (e.g., `yugs18/portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is automatically detected as **Next.js**.
4. *(Recommended)* In **Project Settings → Environment Variables**, add:
   - `GITHUB_TOKEN` = a fine-grained GitHub token with read-only public access (do **not** prefix with `NEXT_PUBLIC_`).
5. Click **Deploy**.

## Updating & Maintaining

- **Repositories & Activity:** Automatically stay synchronized with GitHub (`yugs18`).
- **Featured Projects / Skills / Journey:** Update `src/data/portfolio.ts` whenever new repositories, labs, or certifications are completed.
- **Resume PDF:** Regenerate or replace `public/Yug_Sharma_Resume.pdf` and keep `/src/app/resume/page.tsx` aligned.
