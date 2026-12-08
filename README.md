# Personal Developer Portfolio

A modern, editorial personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

## Tech Stack

- **Framework:** Next.js (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + CSS Design Tokens (`src/app/globals.css`)
- **Animations:** GSAP + ScrollTrigger + Lenis Smooth Scroll
- **Icons:** Lucide React
- **Fonts:** Syne, Plus Jakarta Sans, JetBrains Mono (`next/font/google`)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Customization

All personal details, links, projects, tech stack, experience, education, and research metadata are centralized in:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

### Adding Your CV & Images
- **CV / Resume:** Place your PDF at `public/cv/resume.pdf` (or update `person.cvUrl` in `src/data/portfolio.ts`).
- **Portrait & Project Covers:** Place images in `public/images/` and set `person.portraitImage` or `project.coverImage` in `src/data/portfolio.ts`.

## Deploying on Vercel (Free `.vercel.app` Subdomain)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import your portfolio repository.
4. Keep the default Next.js build settings and click **Deploy**.
5. Your site will be live at `https://<project-name>.vercel.app` with automatic deployments on every push to `main`.
