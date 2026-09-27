# Keerthi N - Interactive Developer Portfolio

An interactive, modern, and chat-driven personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion. 

This project goes beyond a static resume by offering an engaging, interactive UI where visitors can explore my experience, projects, skills, and live coding statistics.

## 🚀 Features

- **Interactive UI:** A unique interface that makes exploring my background engaging and natural.
- **Dynamic Typewriter Animation:** Custom-built infinite typewriter effect for the hero section placeholder, cycling through various tech roles gracefully.
- **Live Statistics:** 
  - **GitHub:** Real-time fetching of repositories, followers, stars, and public projects.
  - **LeetCode:** Live problem-solving stats and rankings fetched seamlessly via a custom Vercel serverless backend endpoint (`/api/leetcode`).
- **Smooth Animations:** Powered by Framer Motion for highly polished transitions, layout shifts, and micro-interactions.
- **Dark/Light Mode:** Full theme support adapting to user preferences with custom palettes.
- **Modern Aesthetics:** Features glassmorphism, soft gradients, modern typography, and carefully crafted SVG iconography (Lucide React).
- **Responsive Design:** Fully optimized for mobile, tablet, and desktop viewing.

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Backend/API:** Vercel Serverless Functions (Node.js) for avoiding CORS on 3rd-party APIs
- **Typography:** Custom fonts via `@fontsource` (Geist Sans, Inter, Manrope)

## 📦 Local Development

Follow these steps to run the project locally on your machine.

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/keerthi-180205/talk-to-me.git
   cd talk-to-me
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to the local port specified in your terminal (usually `http://localhost:5173` or `http://localhost:5174`).

## 🌍 Deployment

This project is pre-configured and optimized for deployment on **Vercel**. 

1. Push your code to your GitHub repository.
2. Import the project in your Vercel Dashboard.
3. Vercel will automatically detect the **Vite** framework preset.
4. The serverless function located in `api/leetcode.js` will automatically be deployed as an active production endpoint.
5. Click **Deploy**.

## 🤝 Contact & Socials

- **GitHub:** [@keerthi-180205](https://github.com/keerthi-180205)
- **LinkedIn:** [Keerthi N](https://linkedin.com/in/keerthi-n-tech)
- **X (Twitter):** [@Keerthi180205](https://x.com/Keerthi180205)
- **Email:** [keerthi.narayan1980@gmail.com](mailto:keerthi.narayan1980@gmail.com)
