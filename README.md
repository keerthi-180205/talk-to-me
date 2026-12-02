# Keerthi N — ML Engineer Portfolio

A cream-editorial personal portfolio built with React, Vite, Tailwind CSS v4, and Framer Motion. Designed as a broadsheet publication rather than a card grid, it highlights end-to-end machine learning, retrieval, and backend engineering work backed by reproducible evaluations.

## Overview

- **Editorial Broadsheet Layout:** Hairline-divided sections with high-contrast typography (`Fraunces`, `Inter`, and `JetBrains Mono`) and light/dark theme persistence.
- **Measured Work Index (`01`):** Presents projects (`LectureLens`, `Gurgaon Real Estate Hub`, `TriageBot`, `Drift-Aware MLOps Pipeline`) with primary metrics, evidence notes, `Code` links, conditional `Demo` links where live deployments exist, and accessible detail modals on title click.
- **Interactive Terminal (`03`):** `ask-keerthi` CLI supporting direct commands (`help`, `about`, `projects`, `stack`, `contact`, `clear`) and keyword-matched Q&A over resume and project documentation.
- **Live Coding Metrics:** Fetches real-time LeetCode problem counts via `api/leetcode.js` in production (and Vite dev middleware locally), with graceful fallback values.
- **Direct Resume Download:** Serves the latest PDF directly from `public/Keerthi_N_Resume_.pdf`.

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with CSS custom properties for light and dark themes
- **Animations:** Framer Motion (scroll-linked parallax, floating hero badges, self-drawing SVG underline, and scroll-triggered reveals)
- **Typography:** Fraunces, Inter (`@fontsource/inter`), and JetBrains Mono
- **Linting:** oxlint
- **Serverless API:** Vercel Serverless Function (`api/leetcode.js`) querying LeetCode GraphQL

## Project Structure

```text
.
├── api/
│   └── leetcode.js              # Vercel serverless endpoint for live LeetCode stats
├── public/
│   ├── Keerthi_N_Resume_.pdf    # Downloadable resume PDF
│   └── real_profile.jpg         # Hero portrait
├── src/
│   ├── components/
│   │   ├── AskTerminal.jsx      # Interactive command & Q&A terminal
│   │   └── CaseStudyModal.jsx   # Accessible project breakdown modal
│   ├── data/
│   │   └── portfolioData.js     # Projects, experience, toolkit, and Q&A corpus
│   ├── App.jsx                  # Main editorial layout
│   ├── index.css                # Theme tokens, animations, and ledger grid styles
│   └── main.jsx                 # Application entry point
├── index.html
├── package.json
└── vite.config.js               # Includes local /api/leetcode dev middleware
```

## Local Development

### Prerequisites

- Node.js 18 or higher
- npm

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/keerthi-180205/talk-to-me.git
   cd talk-to-me
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the local URL printed in the terminal (by default `http://localhost:5173`).

### Available Scripts

- `npm run dev` — Start the Vite development server with local `/api/leetcode` middleware.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run lint` — Run `oxlint` across the codebase.

## Deployment

The project is configured for **Vercel**:

1. Push changes to the connected GitHub repository.
2. Import the repository in Vercel using the **Vite** framework preset.
3. `api/leetcode.js` is automatically deployed as a serverless function at `/api/leetcode`.

## Contact

- **Email:** [keerthi.narayan1980@gmail.com](mailto:keerthi.narayan1980@gmail.com)
- **GitHub:** [github.com/keerthi-180205](https://github.com/keerthi-180205)
- **LinkedIn:** [linkedin.com/in/keerthi-n-tech](https://linkedin.com/in/keerthi-n-tech)
- **X:** [x.com/Keerthi180205](https://x.com/Keerthi180205)
