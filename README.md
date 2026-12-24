# Keerthi N — ML Engineer Portfolio

A single-page AI/ML engineering portfolio with a Linux-terminal look (Tokyo Night colors, JetBrains Mono) and macOS-style frosted-glass panels. Built with React, Vite, Tailwind CSS v4 and Framer Motion. It highlights machine learning, retrieval and backend engineering projects with reproducible evaluations.

## Overview

- **Terminal design:** shell-prompt navigation and section headings, a round profile photo, frosted-glass panels over a soft colored backdrop, and hover effects (cursor glow, button glow, project-row highlights) that switch off for reduced-motion users.
- **Measured Work Index (`01`):** Presents projects (`LectureLens`, `Gurgaon Real Estate Hub`, `TriageBot`, `Drift-Aware MLOps Pipeline`) with primary metrics, evidence notes, `Code` links, conditional `Demo` links where live deployments exist, and detail popups on title click.
- **Interactive Terminal (`03`):** `ask-keerthi` CLI supporting direct commands (`help`, `about`, `projects`, `stack`, `contact`, `clear`) and keyword-matched Q&A over resume and project documentation.
- **Live Coding Metrics:** Fetches real-time LeetCode problem counts via `api/leetcode.js` in production (and Vite dev middleware locally), with graceful fallback values.
- **Direct Resume Download:** Serves the latest PDF directly from `public/Keerthi_N_Resume_.pdf`.

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`) with CSS custom properties for the Tokyo Night palette
- **Animations:** Framer Motion (scroll-triggered reveals, typing effect and reading-progress bar, with reduced-motion support)
- **Typography:** JetBrains Mono (`@fontsource-variable/jetbrains-mono`)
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
│   │   └── CaseStudyModal.jsx   # Project detail popup
│   ├── data/
│   │   └── portfolioData.js     # Projects, experience, toolkit, and Q&A corpus
│   ├── App.jsx                  # Page layout and sections
│   ├── index.css                # Color tokens, glass effect, hover effects and animations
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
