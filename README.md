# ZACC MUNUHE — Personal Technology Portfolio

Personal digital headquarters for **Zacc Munuhe** (`ZaccyDreamer`) — Embedded Systems Developer, AI/ML Enthusiast, Engineering Technologist & Software Developer at the University of Nairobi.

## Stack
- React 18 + TypeScript + Vite
- Tailwind CSS (Deep charcoal, warm parchment off-white, muted olive, subtle bronze palette with dark/light theme toggle)
- Framer Motion (subtle transitions)
- Three.js (`STLLoader` + `OrbitControls` for interactive OpenSCAD STL & parametric enclosure 3D inspection)
- React Router (`/` overview + dedicated `/journey` route + custom 404)
- GitHub REST API integration (`https://api.github.com/users/ZaccyDreamer/repos`) with 30-minute `localStorage` caching and static snapshot fallback

## Content Management
All personal details, social media channels, WhatsApp number, CV link, media gallery items, and journey milestones live in:
- `src/config/portfolioConfig.ts`
- `src/data/curatedProjects.ts`

## Local Development
```bash
npm install
npm run dev
```

## Build & Deploy (Vercel / GitHub)
`vercel.json` is preconfigured with SPA rewrites for `/journey` and custom 404 routing.
```bash
npm run build
```
# zacc-munuhe-portfolio
