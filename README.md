# Anjali Singh — Developer Portfolio

Personal portfolio website for **Anjali Singh** (B.Tech Information Technology, IIIT Lucknow), built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Editorial Dark UI**: High-contrast dark theme with subtle grid geometry, responsive typography, and `prefers-reduced-motion` support.
- **Interactive Hero Canvas**: Switchable architecture preview (`Full-Stack`, `AI / LLM`, `Problem Solving`) with custom SVG data-flow visualization.
- **About & Categorized Skills**: Filterable technical skill groups without arbitrary proficiency bars.
- **Interactive Project Showcases**: Custom UI mockups for **CineAI**, **Seraphim**, and **Certi-Chain** highlighting features, tech stack, and contributions.
- **Achievements Dashboard**: Animated counters and category filters for competitive programming ratings, hackathons, and scholarships.
- **Education Timeline**: Animated vertical timeline for IIIT Lucknow (2024–2028, CGPA 8.5).
- **Accessible Navigation & Custom 404**: Sticky navbar with active section tracking, mobile menu drawer, keyboard navigation, and custom 404 fallback route.
- **Resume Download & Contact Flow**: Direct PDF resume download (`public/Anjali_Singh_Resume.pdf`), one-click email copy, and a validated contact composer with optional endpoint delivery or clean `mailto:` fallback.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Local Installation & Commands

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   ```

4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Customizing Links & Content

All profile details, links, projects, skills, and achievements live in [`src/data/portfolioData.ts`](src/data/portfolioData.ts).

Before deploying, replace the placeholder URLs marked with `REPLACE_WITH_`:
- `social.github`
- `social.linkedin`
- `social.leetcode`, `social.codeforces`, `social.codechef` (optional)
- `projects[0].githubUrl` & `projects[0].liveUrl` (CineAI)
- `projects[1].githubUrl` & `projects[1].liveUrl` (Seraphim)
- `projects[2].githubUrl` & `projects[2].liveUrl` (Certi-Chain)
- Replace `public/Anjali_Singh_Resume.pdf` with your latest PDF resume if desired.

## Environment Variables (Optional)

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_CONTACT_ENDPOINT` | No | Optional Formspree or serverless POST endpoint for the contact form. If unset, the form composes a `mailto:` email instead. |

> Never put secret API keys in `VITE_*` environment variables, as Vite embeds them into client bundles.

## Deploying on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [Vercel](https://vercel.com) and click **Add New... → Project**.
3. Import your repository. Vercel will auto-detect **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. (Optional) Add `VITE_CONTACT_ENDPOINT` under **Environment Variables** if using an external form endpoint.
5. Click **Deploy**. `vercel.json` handles SPA routing and PDF headers automatically.
