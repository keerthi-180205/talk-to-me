import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User2, FolderDot, Briefcase, Sparkles, PenTool, BarChart3, Moon, Sun, Send, 
  ArrowLeft, MapPin, GraduationCap, Building2, 
  MessageSquare, ArrowRight, Target, ChevronDown, Heart, Box, Laptop, Calendar,
  ExternalLink, Crown, Wrench, Code, Sigma, Database, BarChart2, BrainCircuit, Cloud,
  FileText, Settings, Camera, Lightbulb, Clock, Star, Users, Folder, Activity, Trophy, Code2, Zap
} from 'lucide-react';
import './index.css';

const aboutData = {
  name: "Keerthi N.",
  role: "Computer Science Undergraduate",
  location: "Mysore, Karnataka",
  profile_image: "/real_profile.jpg",
  intro: "I'm a Computer Science student who enjoys building things with data and machine learning. I like taking a problem, understanding the data behind it, and turning it into something that actually works.",
  about_me: "I've worked on projects across machine learning, computer vision, NLP, and MLOps, and I'm especially interested in taking models beyond notebooks and turning them into usable applications.",
  currently_exploring: [
    "Machine Learning", "Data Science", "Computer Vision", "NLP", 
    "LLMs", "Generative AI", "MLOps", "Edge AI"
  ],
  education: {
    degree: "B.E. in Computer Science and Engineering",
    institution: "Maharaja Institute of Technology, Mysore",
    duration: "2023 - 2027"
  },
  current_role: {
    role: "ML Intern (Edge AI)",
    company: "ProEmbysis Technologies Pvt. Ltd.",
    location: "Bengaluru",
    duration: "Aug 2026 - Present"
  },
  suggested_questions: [
    "What projects have you built?",
    "Tell me about your internship.",
    "What technologies do you use?",
    "What are you currently learning?"
  ]
};

const projectsData = [
  {
    id: "01",
    title: "MLOps Vehicle Insurance Prediction Pipeline",
    description: "An end-to-end machine learning pipeline covering data ingestion, validation, model training, CI/CD, and real-time prediction deployment on AWS.",
    points: [
      "Built a modular ML pipeline covering data ingestion, EDA, feature engineering, schema validation, transformation, model training, evaluation, and deployment.",
      "Automated CI/CD using Docker and GitHub Actions, with images pushed to AWS ECR and deployment handled through an EC2 self-hosted runner.",
      "Used MongoDB Atlas for data storage and Amazon S3 for versioning trained model artifacts.",
      "Served real-time predictions through a FastAPI application with a web interface."
    ],
    tech: ["Python", "MongoDB Atlas", "Docker", "GitHub Actions", "AWS ECR", "AWS EC2", "Amazon S3", "FastAPI"],
    github: "https://github.com/keerthi-180205/vehicle-insurance-data-pipeline",
    liveDemo: "http://34.229.166.62:5000/",
    colorTheme: "purple"
  },
  {
    id: "02",
    title: "AI-Powered Real Estate Intelligence Platform",
    description: "An ML-powered real estate intelligence platform for property price prediction, market analysis, and similar-property recommendations.",
    points: [
      "Trained and evaluated an XGBoost regression model on 3,700+ property listings using 15+ features.",
      "Achieved R² of 0.92 and MAE of 0.4 on held-out data.",
      "Built an interactive Streamlit dashboard showing pricing patterns, locality trends, and feature-importance insights.",
      "Added a content-based recommendation system for finding similar properties."
    ],
    tech: ["Python", "XGBoost", "Streamlit", "Scikit-learn", "Pandas", "NumPy"],
    github: "https://github.com/keerthi-180205/real-estate-integellence-system",
    liveDemo: "http://18.206.212.106:8501/",
    colorTheme: "orange"
  },
  {
    id: "03",
    title: "RAG-Based AI Teaching Assistant",
    description: "An AI teaching assistant that turns lecture videos into searchable knowledge and provides answers based on the lecture content.",
    points: [
      "Converted lecture videos into text using Whisper transcription.",
      "Generated semantic embeddings using bge-m3.",
      "Used cosine similarity for semantic retrieval across lecture content.",
      "Built a FastAPI backend and Streamlit frontend for timestamp-linked answers."
    ],
    tech: ["Whisper", "bge-m3", "Embeddings", "Cosine Similarity", "FastAPI", "Streamlit"],
    github: "https://github.com/keerthi-180205/rag-based-question-answering-system",
    colorTheme: "blue"
  },
  {
    id: "04",
    title: "Autonomous Data Analytics System",
    description: "An automated machine learning system that analyzes datasets, selects an appropriate model, and generates understandable insights.",
    points: [
      "Automatically determines whether a dataset requires classification or regression.",
      "Selects a suitable machine learning model and runs end-to-end training and evaluation using Scikit-learn.",
      "Generates insights using feature-importance ranking and correlation analysis.",
      "Integrates Ollama to produce natural-language summaries for non-technical users."
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Ollama", "LLM"],
    github: "https://github.com/keerthi-180205/autonomous-data-analytics-system",
    colorTheme: "green"
  }
];

const themeStyles = {
  purple: {
    bg: "bg-purple-50/40 dark:bg-[#231F33]/40",
    border: "border-purple-100/60 dark:border-purple-900/30",
    hoverBorder: "group-hover:border-purple-300 dark:group-hover:border-purple-700",
    badgeBg: "bg-purple-100 dark:bg-purple-900/40",
    badgeText: "text-purple-600 dark:text-purple-400",
    primaryBtn: "bg-purple-600 hover:bg-purple-700 text-white dark:bg-purple-500 dark:hover:bg-purple-600",
    hoverShadow: "hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)] dark:hover:shadow-[0_8px_30px_rgba(168,85,247,0.08)]"
  },
  orange: {
    bg: "bg-orange-50/40 dark:bg-[#33251F]/40",
    border: "border-orange-100/60 dark:border-orange-900/30",
    hoverBorder: "group-hover:border-orange-300 dark:group-hover:border-orange-700",
    badgeBg: "bg-orange-100 dark:bg-orange-900/40",
    badgeText: "text-orange-600 dark:text-orange-400",
    primaryBtn: "bg-orange-500 hover:bg-orange-600 text-white dark:bg-orange-500 dark:hover:bg-orange-600",
    hoverShadow: "hover:shadow-[0_8px_30px_rgba(249,115,22,0.1)] dark:hover:shadow-[0_8px_30px_rgba(249,115,22,0.08)]"
  },
  blue: {
    bg: "bg-blue-50/40 dark:bg-[#1E2536]/40",
    border: "border-blue-100/60 dark:border-blue-900/30",
    hoverBorder: "group-hover:border-blue-300 dark:group-hover:border-blue-700",
    badgeBg: "bg-blue-100 dark:bg-blue-900/40",
    badgeText: "text-blue-600 dark:text-blue-400",
    primaryBtn: "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600",
    hoverShadow: "hover:shadow-[0_8px_30px_rgba(59,130,246,0.1)] dark:hover:shadow-[0_8px_30px_rgba(59,130,246,0.08)]"
  },
  green: {
    bg: "bg-green-50/40 dark:bg-[#1F3325]/40",
    border: "border-green-100/60 dark:border-green-900/30",
    hoverBorder: "group-hover:border-green-300 dark:group-hover:border-green-700",
    badgeBg: "bg-green-100 dark:bg-green-900/40",
    badgeText: "text-green-600 dark:text-green-400",
    primaryBtn: "bg-green-600 hover:bg-green-700 text-white dark:bg-green-500 dark:hover:bg-green-600",
    hoverShadow: "hover:shadow-[0_8px_30px_rgba(34,197,94,0.1)] dark:hover:shadow-[0_8px_30px_rgba(34,197,94,0.08)]"
  }
};

const SocialLinks = () => (
  <div className="flex items-center justify-center gap-7 text-neutral-400 dark:text-neutral-600">
    <a href="https://github.com/keerthi-180205" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors" aria-label="GitHub">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
    </a>
    <a href="https://linkedin.com/in/keerthi-n-tech" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors" aria-label="LinkedIn">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
    </a>
    <a href="https://x.com/Keerthi180205" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors" aria-label="X">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
    </a>
    <a href="https://youtube.com/@codingkannadiga-18?si=xYBq-cPiWuYPX_0f" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors" aria-label="YouTube">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.6 6.3 3.3 5.6 4.1 5.5C5.8 5.2 12 5.2 12 5.2S18.2 5.2 19.9 5.5C20.7 5.6 21.4 6.3 21.5 7.1C21.8 8.7 21.8 12 21.8 12S21.8 15.3 21.5 16.9C21.4 17.7 20.7 18.4 19.9 18.5C18.2 18.8 12 18.8 12 18.8S5.8 18.8 4.1 18.5C3.3 18.4 2.6 17.7 2.5 16.9C2.2 15.3 2.2 12 2.2 12S2.2 8.7 2.5 7.1Z"/><path d="M9.8 15L15.3 12L9.8 9V15Z"/></svg>
    </a>
    <a href="mailto:keerthi.narayan1980@gmail.com" className="hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors" aria-label="Email">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
    </a>
  </div>
);

const StatsSection = ({ setActiveCard }) => {
  const [githubStats, setGithubStats] = useState(null);
  const [leetcodeStats, setLeetcodeStats] = useState(null);
  const [loadingGh, setLoadingGh] = useState(true);
  const [loadingLc, setLoadingLc] = useState(true);
  const [ghError, setGhError] = useState(false);
  const [lcError, setLcError] = useState(false);

  useEffect(() => {
    const fetchGithub = async () => {
      try {
        const userRes = await fetch('https://api.github.com/users/keerthi-180205');
        if (!userRes.ok) throw new Error('API failed');
        const userData = await userRes.json();
        
        const reposRes = await fetch('https://api.github.com/users/keerthi-180205/repos?per_page=100');
        if (!reposRes.ok) throw new Error('API failed');
        const reposData = await reposRes.json();
        
        let totalStars = 0;
        let totalForks = 0;
        reposData.forEach(repo => {
          totalStars += repo.stargazers_count;
          totalForks += repo.forks_count;
        });

        setGithubStats({
          repos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          stars: totalStars,
          publicProjects: reposData.length
        });
      } catch (e) {
        setGhError(true);
      } finally {
        setLoadingGh(false);
      }
    };

    const fetchLeetcode = async () => {
      try {
        const res = await fetch('/api/leetcode');
        if (!res.ok) throw new Error('API failed');
        const data = await res.json();
        
        if (data.error) throw new Error(data.error);

        setLeetcodeStats({
          totalSolved: data.totalSolved,
          easy: data.easySolved,
          medium: data.mediumSolved,
          hard: data.hardSolved,
          ranking: data.ranking,
          acceptanceRate: data.acceptanceRate
        });
      } catch (e) {
        setLcError(true);
      } finally {
        setLoadingLc(false);
      }
    };

    fetchGithub();
    fetchLeetcode();
  }, []);

  return (
    <motion.div
      key="stats"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
      className="w-full max-w-[1350px] px-4 pb-12 z-10 flex flex-col -mt-12 md:-mt-16"
    >
      <button 
        onClick={() => setActiveCard(null)}
        className="flex items-center gap-2 text-indigo-700 font-semibold dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4 group font-sans text-[15px] self-start"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      <div className="bg-white/70 dark:bg-[#1A1A1A]/70 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-7 md:p-9 shadow-[0_8px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <BarChart2 size={18} />
            </div>
            <h2 className="font-display text-[24px] md:text-[28px] font-bold tracking-tight text-neutral-900 dark:text-white">
              Stats
            </h2>
          </div>
          <p className="font-sans text-[15px] text-neutral-600 dark:text-neutral-300 font-medium mb-1">
            A snapshot of my coding activity.
          </p>
          <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400">
            Live statistics from GitHub and LeetCode, updated automatically.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full mb-5" style={{alignItems: 'stretch'}}>
          
          {/* GitHub Card */}
          <div className="bg-[#F0F6FF] dark:bg-[#161B22] border border-blue-100 dark:border-blue-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="text-neutral-900 dark:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </div>
                <div>
                  <h3 className="font-display text-[18px] font-bold text-neutral-900 dark:text-white leading-tight">GitHub</h3>
                  <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400">My open source contributions, repositories and activity.</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-sans text-[11px] font-bold uppercase tracking-wider flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Live
              </div>
            </div>

            {loadingGh ? (
              <div className="flex-1 flex items-center justify-center text-neutral-500 text-[14px]">Loading stats...</div>
            ) : ghError ? (
              <div className="flex-1 flex items-center justify-center text-neutral-500 text-[14px]">GitHub stats temporarily unavailable.</div>
            ) : (
              <div className="grid grid-cols-2 gap-3 mb-6 flex-1">
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-4 flex items-center gap-3 border border-blue-50 dark:border-blue-900/20">
                  <div className="text-blue-500"><Folder size={20} /></div>
                  <div className="flex flex-col"><span className="font-bold text-[18px] text-neutral-900 dark:text-white leading-none mb-1">{githubStats?.repos}</span><span className="text-[12px] text-neutral-500 leading-none">Repositories</span></div>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-4 flex items-center gap-3 border border-blue-50 dark:border-blue-900/20">
                  <div className="text-blue-500"><Users size={20} /></div>
                  <div className="flex flex-col"><span className="font-bold text-[18px] text-neutral-900 dark:text-white leading-none mb-1">{githubStats?.followers}</span><span className="text-[12px] text-neutral-500 leading-none">Followers</span></div>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-4 flex items-center gap-3 border border-blue-50 dark:border-blue-900/20">
                  <div className="text-amber-500"><Star size={20} /></div>
                  <div className="flex flex-col"><span className="font-bold text-[18px] text-neutral-900 dark:text-white leading-none mb-1">{githubStats?.stars}</span><span className="text-[12px] text-neutral-500 leading-none">Total Stars</span></div>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-4 flex items-center gap-3 border border-blue-50 dark:border-blue-900/20">
                  <div className="text-purple-500"><Activity size={20} /></div>
                  <div className="flex flex-col"><span className="font-bold text-[18px] text-neutral-900 dark:text-white leading-none mb-1">{githubStats?.following}</span><span className="text-[12px] text-neutral-500 leading-none">Following</span></div>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-4 flex items-center gap-3 border border-blue-50 dark:border-blue-900/20 col-span-2 sm:col-span-1">
                  <div className="text-indigo-500"><Code2 size={20} /></div>
                  <div className="flex flex-col"><span className="font-bold text-[18px] text-neutral-900 dark:text-white leading-none mb-1">{githubStats?.publicProjects}</span><span className="text-[12px] text-neutral-500 leading-none">Public Projects</span></div>
                </div>
              </div>
            )}
            
            <a href="https://github.com/keerthi-180205" target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-[12px] bg-blue-100/50 hover:bg-blue-200/50 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-semibold text-[14px] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
               View GitHub Profile <ExternalLink size={14} />
            </a>
          </div>

          {/* LeetCode Card */}
          <div className="bg-[#FFF8F0] dark:bg-[#251A15] border border-orange-100 dark:border-orange-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded flex items-center justify-center bg-[#FFA116] text-white"><Code2 size={16} /></div>
                <div>
                  <h3 className="font-display text-[18px] font-bold text-neutral-900 dark:text-white leading-tight">LeetCode</h3>
                  <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400">My problem solving progress and contest statistics.</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-sans text-[11px] font-bold uppercase tracking-wider flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Live
              </div>
            </div>

            {loadingLc ? (
              <div className="flex-1 flex items-center justify-center text-neutral-500 text-[14px]">Loading stats...</div>
            ) : lcError ? (
              <div className="flex-1 flex items-center justify-center text-neutral-500 text-[14px]">LeetCode stats temporarily unavailable.</div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-6 flex-1">
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-4 flex flex-col justify-center border border-orange-50 dark:border-orange-900/20 col-span-2 lg:col-span-3">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="text-orange-500"><Trophy size={20} /></div>
                    <span className="font-bold text-[22px] text-neutral-900 dark:text-white leading-none">{leetcodeStats?.totalSolved}</span>
                  </div>
                  <span className="text-[13px] text-neutral-500 ml-8">Total Problems Solved</span>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-3 flex flex-col border border-orange-50 dark:border-orange-900/20">
                  <span className="font-bold text-[16px] text-green-600 dark:text-green-400 leading-none mb-1">{leetcodeStats?.easy}</span>
                  <span className="text-[11.5px] text-neutral-500">Easy</span>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-3 flex flex-col border border-orange-50 dark:border-orange-900/20">
                  <span className="font-bold text-[16px] text-amber-500 dark:text-amber-400 leading-none mb-1">{leetcodeStats?.medium}</span>
                  <span className="text-[11.5px] text-neutral-500">Medium</span>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-3 flex flex-col border border-orange-50 dark:border-orange-900/20">
                  <span className="font-bold text-[16px] text-red-500 dark:text-red-400 leading-none mb-1">{leetcodeStats?.hard}</span>
                  <span className="text-[11.5px] text-neutral-500">Hard</span>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-3 flex flex-col border border-orange-50 dark:border-orange-900/20 col-span-2 lg:col-span-1">
                  <span className="font-bold text-[15px] text-neutral-900 dark:text-white leading-none mb-1">{leetcodeStats?.ranking}</span>
                  <span className="text-[11.5px] text-neutral-500">Global Ranking</span>
                </div>
                <div className="bg-white/60 dark:bg-black/20 rounded-[14px] p-3 flex flex-col border border-orange-50 dark:border-orange-900/20 col-span-2 lg:col-span-2">
                  <span className="font-bold text-[15px] text-neutral-900 dark:text-white leading-none mb-1">{leetcodeStats?.acceptanceRate}%</span>
                  <span className="text-[11.5px] text-neutral-500">Acceptance Rate</span>
                </div>
              </div>
            )}
            
            <a href="https://leetcode.com/u/_keerthi-spec/" target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-[12px] bg-orange-100/50 hover:bg-orange-200/50 dark:bg-orange-900/30 dark:hover:bg-orange-900/50 text-orange-700 dark:text-orange-300 font-semibold text-[14px] transition-colors">
               View LeetCode Profile <ExternalLink size={14} />
            </a>
          </div>

        </div>

        {/* Live Indicator Bar */}
        <div className="w-full bg-[#E8F8F5] dark:bg-[#11221C] border border-green-200/60 dark:border-green-900/40 rounded-[16px] p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 flex-shrink-0">
            <Zap size={20} />
          </div>
          <div>
            <h4 className="font-sans text-[14px] font-bold text-green-900 dark:text-green-100">Live Stats · Updated automatically</h4>
            <p className="font-sans text-[13px] text-green-700 dark:text-green-400/80">These statistics are fetched in real-time from GitHub and LeetCode.</p>
          </div>
        </div>

      </div>
      
      <div className="mt-6 flex justify-center w-full">
        <SocialLinks />
      </div>

    </motion.div>
  );
};

function App() {
  const [theme, setTheme] = useState('light');
  const [activeCard, setActiveCard] = useState(null);

  // Typewriter effect state
  const [placeholderText, setPlaceholderText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [animState, setAnimState] = useState('typing'); // 'typing', 'holding', 'deleting', 'transition'
  const [blinkCount, setBlinkCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (activeCard !== null) {
      setPlaceholderText('');
      setPhraseIndex(0);
      setAnimState('typing');
      setBlinkCount(0);
      setShowCursor(true);
      return;
    }

    const phrases = [
      "Machine Learning Engineer",
      "Data Scientist",
      "Computer Vision Engineer",
      "NLP Enthusiast",
      "ML Engineer",
      "AI Developer"
    ];

    let timer;
    const currentPhrase = phrases[phraseIndex];

    if (animState === 'typing') {
      setShowCursor(true);
      if (placeholderText === currentPhrase) {
        setAnimState('holding');
      } else {
        timer = setTimeout(() => {
          setPlaceholderText(currentPhrase.substring(0, placeholderText.length + 1));
        }, 90);
      }
    } else if (animState === 'holding') {
      setShowCursor(true);
      timer = setTimeout(() => {
        setAnimState('deleting');
      }, 1500);
    } else if (animState === 'deleting') {
      setShowCursor(true);
      if (placeholderText === '') {
        setAnimState('transition');
        setBlinkCount(0);
      } else {
        timer = setTimeout(() => {
          setPlaceholderText(currentPhrase.substring(0, placeholderText.length - 1));
        }, 50);
      }
    } else if (animState === 'transition') {
      timer = setTimeout(() => {
        if (blinkCount >= 3) {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setAnimState('typing');
          setBlinkCount(0);
        } else {
          setShowCursor(!showCursor);
          setBlinkCount((prev) => prev + 1);
        }
      }, 150);
    }

    return () => clearTimeout(timer);
  }, [placeholderText, animState, phraseIndex, blinkCount, showCursor, activeCard]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleActionClick = (name) => {
    if (activeCard === name) {
      setActiveCard(null);
    } else {
      setActiveCard(name);
    }
  };

  const actions = [
    { name: 'About', icon: User2, color: 'text-orange-700' },
    { name: 'Projects', icon: FolderDot, color: 'text-purple-600' },
    { name: 'Experience', icon: Briefcase, color: 'text-blue-600' },
    { name: 'Skills', icon: Sparkles, color: 'text-green-600' },
    { name: 'Blogs', icon: PenTool, color: 'text-pink-600' },
    { name: 'Stats', icon: BarChart3, color: 'text-orange-500' }
  ];

  const transitionConfig = { duration: 0.65, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center overflow-x-hidden">
      
      {/* Background Blobs */}
      <div className="bg-blobs fixed inset-0 -z-10">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
      </div>
      
      {/* Theme Toggle */}
      <button 
        className="fixed top-6 right-6 z-50 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 w-11 h-11 rounded-full flex items-center justify-center shadow-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors" 
        onClick={toggleTheme} 
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      {/* Hero Container */}
      <motion.div 
        layout
        className={`w-full flex flex-col items-center justify-between px-4 z-10 ${
          activeCard ? "min-h-0 pt-8 pb-4" : "min-h-screen pt-[10vh] pb-12"
        }`}
        transition={transitionConfig}
      >
        {/* Empty div for vertical centering when no section is open */}
        {!activeCard && <div className="hidden md:block flex-1"></div>}

        <motion.div 
          className="w-full flex flex-col items-center origin-top max-w-[1300px]"
          animate={{ 
            scale: activeCard ? 0.88 : 1, 
            y: activeCard ? -35 : 0 
          }}
          transition={transitionConfig}
        >
          {/* Avatar */}
          <div className="relative mb-6 mt-4">
            <div className="absolute inset-0 bg-white dark:bg-transparent blur-3xl rounded-full scale-150 -z-10 opacity-70"></div>
            <div className="absolute -left-6 top-4 text-orange-300 animate-float-delay"><Sparkles size={16} /></div>
            <div className="absolute -right-8 bottom-6 text-purple-300 animate-float"><Sparkles size={20} /></div>

            <div className="w-[100px] h-[100px] md:w-[110px] md:h-[110px] rounded-full avatar-ring shadow-xl animate-float relative z-10">
              <div className="w-full h-full rounded-full bg-white dark:bg-neutral-900 overflow-hidden border-2 border-white dark:border-neutral-900">
                <img src="/sticker.jpg" alt="Keerthi" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          
          {/* Headings */}
          <div className="text-center mb-10">
            <h1 className="font-display text-[44px] md:text-[60px] font-medium tracking-tight text-neutral-800 dark:text-white leading-[1.1] mb-3">
              Hi, I'm <span className="font-bold text-gradient-purple swoosh-underline">Keerthi</span> <span className="font-bold text-gradient-orange">N.</span>
            </h1>
            <p className="font-sans text-[16px] md:text-[18px] text-neutral-500 dark:text-neutral-400 font-medium">
              Curious about what I build? Just ask.
            </p>
          </div>

          {/* Input */}
          <div className="w-full max-w-[850px] mb-8 relative">
            <div className="relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-400">
                <Sparkles size={20} strokeWidth={1.5} />
              </div>
              
              <input 
                type="text" 
                placeholder={`${placeholderText}${showCursor ? '|' : ' '}`} 
                className="w-full h-[70px] md:h-[76px] pl-14 pr-16 bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-neutral-800 rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.03)] focus:outline-none focus:ring-[1px] focus:ring-[#8B6F47]/40 focus:border-[#8B6F47] transition-all duration-300 text-lg font-sans text-neutral-800 dark:text-white placeholder:text-[#A78BFA]/90"
              />
              
              <button className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[48px] h-[48px] bg-[#2A2A2A] dark:bg-white hover:bg-[#3A3A3A] dark:hover:bg-neutral-200 text-white dark:text-[#111] rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm">
                <Send size={20} strokeWidth={2} className="ml-0.5" />
              </button>
            </div>
          </div>

          {/* Pills */}
          <div className="flex flex-wrap justify-center gap-3 w-full max-w-[850px] mb-4">
            {actions.map((action) => {
              const Icon = action.icon;
              const isActive = activeCard === action.name;
              
              return (
                <button 
                  key={action.name} 
                  onClick={() => handleActionClick(action.name)}
                  className={`flex items-center justify-center gap-2 h-[48px] border rounded-[14px] px-5 font-semibold font-sans text-[14.5px] transition-all duration-200 group ${
                    isActive 
                      ? 'bg-[#3A364F] border-[#3A364F] text-white shadow-md' 
                      : 'bg-white dark:bg-[#1E1E1E] border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:-translate-y-[2px] hover:shadow-[0_6px_16px_rgba(0,0,0,0.04)] hover:bg-[#FAFAF8] dark:hover:bg-neutral-800'
                  }`}
                >
                  <Icon size={18} strokeWidth={2.2} className={`${isActive ? 'text-white' : action.color}`} />
                  <span>{action.name}</span>
                </button>
              )
            })}
          </div>

        </motion.div>


        {/* Home Social Links (Visible only when no card is active) */}
        {!activeCard && (
          <motion.div 
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-auto flex-1 flex items-end pt-12"
          >
            <SocialLinks />
          </motion.div>
        )}
      </motion.div>

      {/* About Section */}
      <AnimatePresence mode="wait">
        {activeCard === 'About' && (
          <motion.div 
            key="about-card"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 45 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[1300px] px-4 pb-24 z-10 flex flex-col -mt-12 md:-mt-16"
          >
            {/* Back Button - above the card, never overlaps content */}
            <button 
              onClick={() => setActiveCard(null)}
              className="flex items-center gap-2 text-indigo-700 font-semibold dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4 group font-sans text-[15px] self-start"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
            </button>

            {/* The About Layout */}
            <div className="bg-white/70 dark:bg-[#1A1A1A]/70 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 md:p-8 shadow-[0_8px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
              
              <div className="grid grid-cols-1 lg:grid-cols-[2.7fr_4fr_3fr] gap-8">
                
                {/* Left Col: Profile */}
                <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="w-[220px] h-[220px] lg:w-full lg:max-w-[240px] aspect-square mb-4 rounded-2xl overflow-hidden shadow-sm border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800">
                    <img src={aboutData.profile_image} alt={aboutData.name} className="w-full h-full object-cover" />
                  </div>
                  <h2 className="font-display text-[22px] font-bold text-neutral-900 dark:text-white mb-1">{aboutData.name}</h2>
                  <p className="font-sans text-[14.5px] text-neutral-500 dark:text-neutral-400 font-medium mb-4">{aboutData.role}</p>
                  
                  <div className="w-full h-[1px] bg-neutral-200 dark:bg-neutral-800 mb-4"></div>
                  
                  <div className="w-full flex flex-col gap-3 font-sans text-[13.5px] text-neutral-600 dark:text-neutral-400">
                    <div className="flex items-center gap-2.5">
                      <MapPin size={16} className="text-neutral-400" />
                      <span>{aboutData.location}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <GraduationCap size={16} className="text-neutral-400" />
                      <span className="leading-snug">Maharaja Institute of Technology</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Building2 size={16} className="text-neutral-400 mt-0.5 flex-shrink-0" />
                      <span className="leading-snug">ML Intern @ ProEmbysis Technologies Pvt. Ltd.</span>
                    </div>
                  </div>
                  
                  <div className="w-full h-[1px] bg-neutral-200 dark:bg-neutral-800 my-4"></div>

                  <div className="flex items-center gap-2.5 text-neutral-800 dark:text-neutral-300 w-full justify-center lg:justify-start">
                    <a href="https://github.com/keerthi-180205" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity bg-black text-white dark:bg-white dark:text-black p-2 rounded-full" aria-label="GitHub">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    </a>
                    <a href="https://linkedin.com/in/keerthi-n-tech" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity bg-[#0A66C2] text-white p-2 rounded-full" aria-label="LinkedIn">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                    </a>
                    <a href="https://x.com/Keerthi180205" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity bg-black text-white dark:bg-white dark:text-black p-2 rounded-full" aria-label="X">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
                    </a>
                    <a href="https://youtube.com/@codingkannadiga-18?si=xYBq-cPiWuYPX_0f" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity bg-[#FF0000] text-white p-2 rounded-full" aria-label="YouTube">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.6 6.3 3.3 5.6 4.1 5.5C5.8 5.2 12 5.2 12 5.2S18.2 5.2 19.9 5.5C20.7 5.6 21.4 6.3 21.5 7.1C21.8 8.7 21.8 12 21.8 12S21.8 15.3 21.5 16.9C21.4 17.7 20.7 18.4 19.9 18.5C18.2 18.8 12 18.8 12 18.8S5.8 18.8 4.1 18.5C3.3 18.4 2.6 17.7 2.5 16.9C2.2 15.3 2.2 12 2.2 12S2.2 8.7 2.5 7.1Z"/><path d="M9.8 15L15.3 12L9.8 9V15Z"/></svg>
                    </a>
                    <a href="mailto:keerthi.narayan1980@gmail.com" className="hover:text-neutral-500 transition-colors bg-white border border-neutral-200 dark:bg-neutral-800 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 p-2 rounded-full" aria-label="Email">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    </a>
                  </div>
                </div>

                {/* Middle Col: About text */}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                      <User2 size={16} strokeWidth={2.5} />
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-neutral-900 dark:text-white">About Me</h3>
                  </div>
                  
                  <div className="font-sans text-[15px] leading-[1.55] text-neutral-600 dark:text-neutral-400 space-y-3.5 mb-6">
                    <p>{aboutData.intro}</p>
                    <p>{aboutData.about_me}</p>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 flex items-center justify-center text-pink-600 dark:text-pink-400">
                      <Target size={16} strokeWidth={2.5} />
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-neutral-900 dark:text-white">Currently Exploring</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-7">
                    {aboutData.currently_exploring.map(tag => (
                      <span key={tag} className="px-3.5 py-1.5 bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-full font-sans text-[13px] font-medium border border-neutral-200/60 dark:border-neutral-700/60">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 flex items-center justify-center text-red-500 dark:text-red-400">
                      <Heart size={16} strokeWidth={2.5} />
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-neutral-900 dark:text-white">Beyond Code</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#FAF3E0] dark:bg-orange-900/20 text-[#D97706] dark:text-orange-400 flex items-center justify-center">
                        <Crown size={16} />
                      </div>
                      <span className="font-sans text-[14px] font-medium text-neutral-700 dark:text-neutral-300">Chess</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#FFE4E6] dark:bg-pink-900/20 text-[#E11D48] dark:text-pink-400 flex items-center justify-center">
                        <Box size={16} />
                      </div>
                      <span className="font-sans text-[14px] font-medium text-neutral-700 dark:text-neutral-300">Speedcubing</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#FEE2E2] dark:bg-red-900/20 text-[#DC2626] dark:text-red-400 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.6 6.3 3.3 5.6 4.1 5.5C5.8 5.2 12 5.2 12 5.2S18.2 5.2 19.9 5.5C20.7 5.6 21.4 6.3 21.5 7.1C21.8 8.7 21.8 12 21.8 12S21.8 15.3 21.5 16.9C21.4 17.7 20.7 18.4 19.9 18.5C18.2 18.8 12 18.8 12 18.8S5.8 18.8 4.1 18.5C3.3 18.4 2.6 17.7 2.5 16.9C2.2 15.3 2.2 12 2.2 12S2.2 8.7 2.5 7.1Z"/><path d="M9.8 15L15.3 12L9.8 9V15Z"/></svg>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-sans text-[12.5px] text-neutral-500 dark:text-neutral-400 leading-tight">Content Creation</span>
                        <a href="https://youtube.com/@codingkannadiga-18" className="font-sans text-[13.5px] font-medium text-blue-600 hover:underline flex items-center gap-1 leading-tight">Coding Kannadiga <ExternalLink size={11}/></a>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-[#E0F2FE] dark:bg-sky-900/20 text-[#0284C7] dark:text-sky-400 flex items-center justify-center">
                        <Laptop size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-sans text-[12.5px] text-neutral-500 dark:text-neutral-400 leading-tight">Exploring</span>
                        <span className="font-sans text-[13.5px] font-medium text-neutral-700 dark:text-neutral-300 leading-tight">New Technologies</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Col: Education & Experience */}
                <div className="flex flex-col gap-6">
                  {/* Education */}
                  <div className="bg-purple-50/40 dark:bg-[#231F33]/40 border border-purple-100/60 dark:border-purple-900/20 p-5 rounded-2xl flex flex-col h-fit shadow-sm">
                    <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 mb-3">
                      <GraduationCap size={18} strokeWidth={2.5} />
                      <h4 className="font-display font-bold text-[16px]">Education</h4>
                    </div>
                    <p className="font-sans font-semibold text-neutral-900 dark:text-white text-[14px] leading-snug mb-2">
                      {aboutData.education.degree}
                    </p>
                    <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 mb-3 leading-snug">
                      {aboutData.education.institution}
                    </p>
                    <p className="font-sans text-[13px] font-medium text-neutral-400 dark:text-neutral-500">
                      {aboutData.education.duration}
                    </p>
                  </div>

                  {/* Experience */}
                  <div className="bg-blue-50/40 dark:bg-[#1E2536]/40 border border-blue-100/60 dark:border-blue-900/20 p-5 rounded-2xl flex flex-col h-fit shadow-sm">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-3">
                      <Building2 size={18} strokeWidth={2.5} />
                      <h4 className="font-display font-bold text-[16px]">Experience</h4>
                    </div>
                    <p className="font-sans font-semibold text-neutral-900 dark:text-white text-[14px] leading-snug mb-2">
                      {aboutData.current_role.role}
                    </p>
                    <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 mb-3 leading-snug">
                      {aboutData.current_role.company}
                    </p>
                    <div className="flex flex-col gap-1.5 font-sans text-[12.5px] font-medium text-neutral-500 dark:text-neutral-400">
                      <div className="flex items-center gap-2">
                        <MapPin size={14} />
                        <span>{aboutData.current_role.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span>{aboutData.current_role.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom: Suggested Questions */}
              <div className="mt-8 pt-5 flex flex-col lg:flex-row items-center gap-4 bg-purple-50/40 dark:bg-purple-900/10 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-purple-700 dark:text-purple-400 font-display font-bold whitespace-nowrap px-2">
                  <MessageSquare size={16} />
                  <span className="text-[14.5px]">You might also ask</span>
                </div>
                
                <div className="flex overflow-x-auto w-full gap-3 pb-2 lg:pb-0 hide-scrollbar mask-gradient-right">
                  {aboutData.suggested_questions.map((q, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => {
                        const lowerQ = q.toLowerCase();
                        if (lowerQ.includes("projects")) setActiveCard('Projects');
                        else if (lowerQ.includes("internship") || lowerQ.includes("experience")) setActiveCard('Experience');
                        else if (lowerQ.includes("technologies") || lowerQ.includes("skills")) setActiveCard('Skills');
                      }}
                      className="flex-shrink-0 flex items-center justify-between gap-2.5 bg-white dark:bg-[#1A1A1A] border border-neutral-200 dark:border-neutral-700 rounded-full px-4 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:bg-neutral-50 dark:hover:bg-neutral-700 hover:border-purple-300 dark:hover:border-purple-600 transition-colors group"
                    >
                      <span className="font-sans text-[13px] font-medium text-neutral-700 dark:text-neutral-300">{q}</span>
                      <ArrowRight size={14} className="text-neutral-400 group-hover:text-purple-500 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Page Social Links */}
            <div className="mt-12 flex justify-center w-full">
              <SocialLinks />
            </div>

          </motion.div>
        )}

        {/* The Projects Section */}
        {activeCard === 'Projects' && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="w-full max-w-[1300px] px-4 pb-12 z-10 flex flex-col -mt-12 md:-mt-16"
          >
            {/* Back Button - above the card */}
            <button 
              onClick={() => setActiveCard(null)}
              className="flex items-center gap-2 text-indigo-700 font-semibold dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4 group font-sans text-[15px] self-start"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
            </button>

            {/* Outer Container */}
            <div className="bg-white/70 dark:bg-[#1A1A1A]/70 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-7 md:p-9 shadow-[0_8px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
              
              {/* 2×2 grid — equal height cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full" style={{alignItems: 'stretch'}}>
                {projectsData.map((project) => {
                  const t = themeStyles[project.colorTheme];
                  return (
                    <div 
                      key={project.id} 
                      className={`group bg-white dark:bg-[#1A1A1A] border-2 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 ${t.border} hover:shadow-md hover:-translate-y-[2px]`}
                    >
                      {/* Number + Title */}
                      <div className="flex items-start gap-3 mb-2.5">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-display text-[14px] font-bold ${t.badgeBg} ${t.badgeText}`}>
                          {project.id}
                        </div>
                        <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1.5">
                          {project.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="font-sans text-[13.5px] leading-[1.55] text-neutral-600 dark:text-neutral-400 mb-3 pl-12">
                        {project.description}
                      </p>

                      {/* Bullet Points */}
                      <ul className="flex flex-col gap-2 font-sans text-[13px] text-neutral-600 dark:text-neutral-400 mb-4 pl-3">
                        {project.points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className={`mt-[6px] w-1.5 h-1.5 rounded-full flex-shrink-0 ${t.badgeText.split(' ')[0].replace('text-', 'bg-')}`} />
                            <span className="leading-[1.5]">{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 mb-4 pl-3">
                        {project.tech.map((chip, idx) => (
                          <span 
                            key={idx} 
                            className={`px-2.5 py-1 rounded-full font-sans text-[12px] font-semibold ${t.badgeBg} ${t.badgeText}`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>

                      {/* Buttons — pinned to bottom via mt-auto */}
                      <div className="flex items-center gap-2 w-full pl-3 mt-auto pt-2">
                        {project.liveDemo && (
                          <a 
                            href={project.liveDemo} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-[13px] font-medium transition-colors ${t.primaryBtn} group/btn`}
                          >
                            <ExternalLink size={14} /> Live Demo <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                          </a>
                        )}
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-[13px] font-bold bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors group/btn"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                          View Code <ArrowRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Bottom Page Social Links */}
            <div className="mt-6 flex justify-center w-full">
              <SocialLinks />
            </div>

          </motion.div>
        )}

        {/* The Experience Section */}
        {activeCard === 'Experience' && (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="w-full max-w-[1300px] px-4 pb-12 z-10 flex flex-col -mt-12 md:-mt-16"
          >
            {/* Back Button - above the card */}
            <button 
              onClick={() => setActiveCard(null)}
              className="flex items-center gap-2 text-indigo-700 font-semibold dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4 group font-sans text-[15px] self-start"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
            </button>

            {/* Outer Container */}
            <div className="bg-white/70 dark:bg-[#1A1A1A]/70 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-7 md:p-9 shadow-[0_8px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
              
              {/* Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <Briefcase size={18} />
                  </div>
                  <h2 className="font-display text-[24px] md:text-[28px] font-bold tracking-tight text-neutral-900 dark:text-white">
                    Experience
                  </h2>
                </div>
                <p className="font-sans text-[14.5px] text-neutral-500 dark:text-neutral-400">
                  Here are the experiences and things I'm currently working on.
                </p>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full" style={{alignItems: 'stretch'}}>
                
                {/* Card 01 - Internship */}
                <div className="group bg-[#FAFAFA] dark:bg-[#1A1A1A] border-2 border-purple-100/60 dark:border-purple-900/30 rounded-[22px] p-7 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-display text-[16px] font-bold bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
                      01
                    </div>
                    <div className="flex flex-col flex-grow">
                      <h3 className="font-display text-[18px] font-bold text-neutral-900 dark:text-white leading-tight mb-2">
                        Machine Learning and Machine Vision Intern
                      </h3>
                      
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                        <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 font-semibold text-[14px]">
                          <Building2 size={16} className="text-purple-500 dark:text-purple-400" />
                          ProEmbysis Technologies Pvt. Ltd.
                        </div>
                        <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-[12px] font-medium whitespace-nowrap">
                          Internship
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 text-[13px] mb-1">
                        <MapPin size={14} /> Bengaluru, Karnataka
                      </div>
                      
                      <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 text-[13px]">
                        <Calendar size={14} /> Aug 2026 – Present
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-neutral-200 dark:bg-neutral-800 my-4"></div>

                  <ul className="flex flex-col gap-2 font-sans text-[13.5px] text-neutral-600 dark:text-neutral-400 mb-5 pl-2">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 bg-purple-500" />
                      <span className="leading-[1.6]">Built a PCB board variant classification system using OpenCV and CNNs, classifying 4 variants (LG Indicator, IG Indicator, LG Digital, LG Economy) across an 800-image dataset, achieving 90%+ classification accuracy.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 bg-purple-500" />
                      <span className="leading-[1.6]">Explored data processing and anomaly detection techniques for sensor-based applications in resource-constrained edge environments.</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {['Python', 'PyTorch', 'OpenCV', 'CNN', 'Computer Vision', 'Machine Learning', 'Edge AI', 'Sensor Data'].map((chip) => (
                      <span key={chip} className="px-3 py-1.5 rounded-full font-sans text-[12px] font-semibold bg-purple-50/80 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-800/50">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card 02 - Coding Kannadiga */}
                <div className="group bg-[#FFFBF7] dark:bg-[#1F1916] border-2 border-orange-100/80 dark:border-orange-900/30 rounded-[22px] p-7 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-display text-[16px] font-bold bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400">
                      02
                    </div>
                    <div className="flex flex-col flex-grow">
                      <h3 className="font-display text-[18px] font-bold text-neutral-900 dark:text-white leading-tight mb-2">
                        Content Creator & Technical Educator
                      </h3>
                      
                      <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                        <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 font-semibold text-[14px]">
                          <svg className="text-[#FF0000] w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                          Coding Kannadiga
                        </div>
                        <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full text-[12px] font-medium whitespace-nowrap">
                          Personal Project
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 text-[13px]">
                        <Calendar size={14} /> 2025 – Present
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-neutral-200 dark:bg-neutral-800 my-4"></div>

                  <ul className="flex flex-col gap-2 font-sans text-[13.5px] text-neutral-600 dark:text-neutral-400 mb-5 pl-2">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 bg-orange-500" />
                      <span className="leading-[1.6]">Create technical content focused on programming, machine learning, data science, and computer science.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 bg-orange-500" />
                      <span className="leading-[1.6]">Explain technical concepts through hands-on coding, practical projects, and simple Kannada + English explanations.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 bg-orange-500" />
                      <span className="leading-[1.6]">Share my learning journey, project builds, and useful resources for students and aspiring developers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full flex-shrink-0 bg-orange-500" />
                      <span className="leading-[1.6]">Use the channel as a platform to document, teach, and improve my own technical understanding.</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {['Python', 'Programming', 'Machine Learning', 'Data Science', 'Computer Science', 'Problem Solving', 'Tech Education'].map((chip) => (
                      <span key={chip} className="px-3 py-1.5 rounded-full font-sans text-[12px] font-semibold bg-orange-50/80 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-800/50">
                        {chip}
                      </span>
                    ))}
                  </div>

                  <a 
                    href="https://youtube.com/@codingkannadiga-18?si=xYBq-cPiWuYPX_0f" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center justify-center gap-2 w-fit px-5 py-2.5 rounded-full font-sans text-[14px] font-medium transition-transform transform hover:-translate-y-0.5 hover:shadow-md bg-orange-500 hover:bg-orange-600 text-white group/btn"
                  >
                    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> 
                    Visit YouTube Channel <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>

              </div>
            </div>
            
            {/* Bottom Page Social Links */}
            <div className="mt-6 flex justify-center w-full">
              <SocialLinks />
            </div>

          </motion.div>
        )}

        {/* The Skills Section */}
        {activeCard === 'Skills' && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="w-full max-w-[1300px] px-4 pb-12 z-10 flex flex-col -mt-12 md:-mt-16"
          >
            {/* Back Button - above the card */}
            <button 
              onClick={() => setActiveCard(null)}
              className="flex items-center gap-2 text-indigo-700 font-semibold dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4 group font-sans text-[15px] self-start"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
            </button>

            {/* Outer Container */}
            <div className="bg-white/70 dark:bg-[#1A1A1A]/70 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-7 md:p-9 shadow-[0_8px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
              
              {/* Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <Wrench size={18} />
                  </div>
                  <h2 className="font-display text-[24px] md:text-[28px] font-bold tracking-tight text-neutral-900 dark:text-white">
                    Skills
                  </h2>
                </div>
                <p className="font-sans text-[14.5px] text-neutral-500 dark:text-neutral-400">
                  Here are the technologies, tools and concepts I work with.
                </p>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                
                {/* 1. Programming */}
                <div className="group bg-[#FCFAFF] dark:bg-[#1F1C25] border border-purple-100 dark:border-purple-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
                      <Code size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Programming</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Languages I use to build projects and solve problems.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 ml-16">
                    {['Python', 'SQL', 'Java'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-purple-100/60 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* 2. Machine Learning */}
                <div className="group bg-[#FFF8F5] dark:bg-[#251D1A] border border-orange-100 dark:border-orange-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400">
                      <BarChart3 size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Machine Learning</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Models, algorithms and techniques for building predictive systems.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 ml-16">
                    {['XGBoost', 'Scikit-learn', 'Regression', 'Classification', 'Predictive Modeling', 'Model Evaluation'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-orange-100/60 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* 3. Statistics */}
                <div className="group bg-[#F5FAFF] dark:bg-[#1A202A] border border-blue-100 dark:border-blue-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                      <Sigma size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Statistics</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Statistical concepts for data understanding and inference.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 ml-16">
                    {['Probability', 'Hypothesis Testing', 'Regression Analysis', 'Correlation Analysis', 'A/B Reasoning'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-blue-100/60 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* 4. Data Analysis & Mining */}
                <div className="group bg-[#F5FFF8] dark:bg-[#1A251D] border border-green-100 dark:border-green-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400">
                      <Database size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Data Analysis & Mining</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Working with data from collection to insights.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 ml-16">
                    {['Pandas', 'NumPy', 'Data Collection', 'Data Cleaning', 'Preprocessing', 'EDA', 'Feature Engineering', 'Structured & Unstructured Data'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-green-100/60 dark:bg-green-900/30 text-green-700 dark:text-green-300">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* 5. Data Visualization */}
                <div className="group bg-[#FFF5F8] dark:bg-[#251A1E] border border-pink-100 dark:border-pink-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400">
                      <BarChart2 size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Data Visualization</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Visualizing data and building interactive dashboards.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 ml-16">
                    {['Matplotlib', 'Seaborn', 'Plotly', 'Streamlit Dashboards'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-pink-100/60 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* 6. Deep Learning & NLP */}
                <div className="group bg-[#F9F5FF] dark:bg-[#201A2A] border border-violet-100 dark:border-violet-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400">
                      <BrainCircuit size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Deep Learning & NLP</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Neural networks, computer vision and language models.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 ml-16">
                    {['PyTorch', 'CNNs', 'Transformers', 'Embeddings', 'OpenCV'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-violet-100/60 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300">{skill}</span>
                    ))}
                  </div>
                </div>

                {/* 7. Cloud & Deployment */}
                <div className="group bg-[#FFF9F0] dark:bg-[#2A231A] border border-amber-100 dark:border-amber-900/40 rounded-[20px] p-6 shadow-sm flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-[2px] md:col-span-2">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">
                      <Cloud size={22} />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight mb-1">Cloud & Deployment</h3>
                      <p className="font-sans text-[13px] text-neutral-500 dark:text-neutral-400 leading-snug">Tools for building, deploying and managing machine learning applications.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 lg:ml-16">
                    {['AWS (EC2, S3, ECR, IAM)', 'Docker', 'GitHub Actions (CI/CD)', 'FastAPI', 'MongoDB Atlas', 'Git'].map(skill => (
                      <span key={skill} className="px-3 py-1.5 rounded-full font-sans text-[12.5px] font-medium bg-amber-100/60 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300">{skill}</span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
            
            {/* Bottom Page Social Links */}
            <div className="mt-6 flex justify-center w-full">
              <SocialLinks />
            </div>

          </motion.div>
        )}

        {/* The Blogs Section */}
        {activeCard === 'Blogs' && (
          <motion.div
            key="blogs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="w-full max-w-[1400px] px-4 pb-12 z-10 flex flex-col -mt-12 md:-mt-16"
          >
            {/* Back Button - above the card */}
            <button 
              onClick={() => setActiveCard(null)}
              className="flex items-center gap-2 text-indigo-700 font-semibold dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors mb-4 group font-sans text-[15px] self-start"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back
            </button>

            {/* Outer Container */}
            <div className="bg-white/70 dark:bg-[#1A1A1A]/70 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 rounded-3xl p-7 md:p-9 shadow-[0_8px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)]">
              
              {/* Header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <FileText size={18} />
                  </div>
                  <h2 className="font-display text-[24px] md:text-[28px] font-bold tracking-tight text-neutral-900 dark:text-white relative">
                    Blogs
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-[3px] rounded-full bg-purple-500/20"></div>
                  </h2>
                </div>
                <p className="font-sans text-[15px] text-neutral-600 dark:text-neutral-300 font-medium mb-1">
                  Learning, building, and documenting along the way.
                </p>
                <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400">
                  Here you'll find technical notes, project write-ups, and things I learn while building.
                </p>
              </div>

              {/* Grid 3x2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 w-full mb-5" style={{alignItems: 'stretch'}}>
                
                {/* Blog 1 */}
                <div className="group bg-[#FCFAFF] dark:bg-[#1F1C25] border border-purple-100 dark:border-purple-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
                      <FileText size={20} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                      NLP From Scratch
                    </h3>
                  </div>
                  <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400 leading-[1.6] mb-4">
                    A step-by-step guide to tokenization, Word2Vec, embeddings, and semantic similarity with practical examples.
                  </p>
                  <div className="w-full h-[1px] bg-neutral-200/60 dark:bg-neutral-800/60 mb-4 mt-auto"></div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['NLP', 'Word2Vec', 'Embeddings'].map(chip => (
                      <span key={chip} className="px-2.5 py-1 rounded-full font-sans text-[12px] font-medium bg-purple-100/50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">{chip}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full w-fit bg-purple-100/60 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 font-sans text-[12px] font-semibold">
                    <Clock size={13} /> Coming soon
                  </div>
                </div>

                {/* Blog 2 */}
                <div className="group bg-[#FFF8F5] dark:bg-[#251D1A] border border-orange-100 dark:border-orange-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400">
                      <Settings size={20} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                      Building an ML Pipeline
                    </h3>
                  </div>
                  <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400 leading-[1.6] mb-4">
                    What I learned while building an end-to-end machine learning pipeline with MLOps tools.
                  </p>
                  <div className="w-full h-[1px] bg-neutral-200/60 dark:bg-neutral-800/60 mb-4 mt-auto"></div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['MLOps', 'ML Pipeline', 'Deployment'].map(chip => (
                      <span key={chip} className="px-2.5 py-1 rounded-full font-sans text-[12px] font-medium bg-orange-100/50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">{chip}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full w-fit bg-orange-100/60 dark:bg-orange-900/40 text-orange-600 dark:text-orange-300 font-sans text-[12px] font-semibold">
                    <Clock size={13} /> Coming soon
                  </div>
                </div>

                {/* Blog 3 */}
                <div className="group bg-[#F5FAFF] dark:bg-[#1A202A] border border-blue-100 dark:border-blue-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                      <Camera size={20} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                      Computer Vision for PCB Testing
                    </h3>
                  </div>
                  <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400 leading-[1.6] mb-4">
                    My experience working on PCB board classification using CNNs, OpenCV and real-time inference.
                  </p>
                  <div className="w-full h-[1px] bg-neutral-200/60 dark:bg-neutral-800/60 mb-4 mt-auto"></div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['Computer Vision', 'CNN', 'OpenCV'].map(chip => (
                      <span key={chip} className="px-2.5 py-1 rounded-full font-sans text-[12px] font-medium bg-blue-100/50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">{chip}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full w-fit bg-blue-100/60 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 font-sans text-[12px] font-semibold">
                    <Clock size={13} /> Coming soon
                  </div>
                </div>

                {/* Blog 4 */}
                <div className="group bg-[#F5FFF8] dark:bg-[#1A251D] border border-green-100 dark:border-green-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400">
                      <BarChart2 size={20} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                      Real Estate Price Prediction
                    </h3>
                  </div>
                  <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400 leading-[1.6] mb-4">
                    A deep dive into data analysis, feature engineering and model building for real estate price prediction.
                  </p>
                  <div className="w-full h-[1px] bg-neutral-200/60 dark:bg-neutral-800/60 mb-4 mt-auto"></div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['Data Science', 'Machine Learning', 'EDA'].map(chip => (
                      <span key={chip} className="px-2.5 py-1 rounded-full font-sans text-[12px] font-medium bg-green-100/50 dark:bg-green-900/30 text-green-600 dark:text-green-400">{chip}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full w-fit bg-green-100/60 dark:bg-green-900/40 text-green-600 dark:text-green-300 font-sans text-[12px] font-semibold">
                    <Clock size={13} /> Coming soon
                  </div>
                </div>

                {/* Blog 5 */}
                <div className="group bg-[#FFF5F8] dark:bg-[#251A1E] border border-pink-100 dark:border-pink-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-pink-100 dark:bg-pink-900/40 text-pink-600 dark:text-pink-400">
                      <Database size={20} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                      RAG and LLM Applications
                    </h3>
                  </div>
                  <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400 leading-[1.6] mb-4">
                    Exploring Retrieval-Augmented Generation (RAG) and how to build practical LLM applications with real-world use cases.
                  </p>
                  <div className="w-full h-[1px] bg-neutral-200/60 dark:bg-neutral-800/60 mb-4 mt-auto"></div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['RAG', 'LLMs', 'GenAI'].map(chip => (
                      <span key={chip} className="px-2.5 py-1 rounded-full font-sans text-[12px] font-medium bg-pink-100/50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">{chip}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full w-fit bg-pink-100/60 dark:bg-pink-900/40 text-pink-600 dark:text-pink-300 font-sans text-[12px] font-semibold">
                    <Clock size={13} /> Coming soon
                  </div>
                </div>

                {/* Blog 6 */}
                <div className="group bg-[#FCFAFF] dark:bg-[#1F1C25] border border-purple-100 dark:border-purple-900/40 rounded-[20px] p-6 shadow-sm flex flex-col h-full transition-all duration-300 hover:shadow-md hover:-translate-y-[2px]">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
                      <Lightbulb size={20} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-neutral-900 dark:text-white leading-tight pt-1">
                      Lessons from My Projects
                    </h3>
                  </div>
                  <p className="font-sans text-[13.5px] text-neutral-500 dark:text-neutral-400 leading-[1.6] mb-4">
                    Key learnings, challenges and takeaways from the projects I've built so far.
                  </p>
                  <div className="w-full h-[1px] bg-neutral-200/60 dark:bg-neutral-800/60 mb-4 mt-auto"></div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {['Learning', 'Projects', 'Career'].map(chip => (
                      <span key={chip} className="px-2.5 py-1 rounded-full font-sans text-[12px] font-medium bg-purple-100/50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">{chip}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full w-fit bg-purple-100/60 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 font-sans text-[12px] font-semibold">
                    <Clock size={13} /> Coming soon
                  </div>
                </div>
              </div>

              {/* YouTube Promo */}
              <div className="group bg-[#FFFBF7] dark:bg-[#1F1916] border border-orange-100/80 dark:border-orange-900/30 rounded-[20px] p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:shadow-md w-full">
                <div className="flex flex-col md:flex-row gap-5 items-start md:items-center">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400">
                    <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-display text-[18px] font-bold text-neutral-900 dark:text-white leading-tight mb-1.5">More Technical Content</h3>
                    <p className="font-sans text-[14px] text-neutral-500 dark:text-neutral-400 leading-[1.6] max-w-xl">
                      I also create technical content on YouTube where I explain programming, machine learning, data science and development topics in a simple and practical way.
                    </p>
                  </div>
                </div>
                <a 
                  href="https://youtube.com/@codingkannadiga-18?si=xYBq-cPiWuYPX_0f" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-sans text-[14.5px] font-semibold transition-transform transform hover:-translate-y-0.5 hover:shadow-md bg-[#FF4500] hover:bg-[#E63E00] text-white"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  Visit Coding Kannadiga <ExternalLink size={15} className="ml-1" />
                </a>
              </div>

            </div>
            
            {/* Bottom Page Social Links */}
            <div className="mt-6 flex justify-center w-full">
              <SocialLinks />
            </div>

          </motion.div>
        )}

        {/* Stats Section */}
        {activeCard === 'Stats' && <StatsSection setActiveCard={setActiveCard} />}
      </AnimatePresence>

    </div>
  );
}

export default App;
