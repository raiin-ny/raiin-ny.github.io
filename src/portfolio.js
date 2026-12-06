/* Portfolio content for Rain Idala (Rainnier Jophet Idala III).
   Built on developerFolio by Saad Pasta (GPL-3.0): https://github.com/saadpasta/developerFolio */

import emoji from "react-easy-emoji";

// Splash Screen (off: it delays the first paint for visitors and crawlers)
const splashScreen = {
  enabled: false,
  animation: null,
  duration: 2000
};

// Summary And Greeting Section
const illustration = {
  animated: true
};

const greeting = {
  username: "Rain Idala",
  title: "Hi, I'm Rain Idala",
  fullName: "Rainnier Jophet Idala III",
  subTitle: emoji(
    "Full-Stack Developer and AI/ML Engineer from the Philippines 🚀 I build web, desktop and mobile business systems (e-commerce, inventory, POS, API and payment integrations) and AI-powered software: RAG engines, local LLM tooling and time-series machine learning."
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/raiin-ny",
  linkedin: "https://www.linkedin.com/in/rainidala",
  gmail: "idalarainnierjophet@gmail.com",
  onlinejobs: "https://www.onlinejobs.ph/jobseekers/info/3660605",
  display: true
};

// Skills Section
const skillsSection = {
  title: "What I do",
  subTitle:
    "FULL-STACK WEB DEVELOPER, SYSTEM DEVELOPER AND AI/ML ENGINEER",
  skills: [
    emoji(
      "⚡ Full-stack web development with React, Node.js and Express, from database design to responsive front ends"
    ),
    emoji(
      "⚡ Business system development: e-commerce, inventory management and POS systems across web, desktop (Electron) and mobile (React Native / Expo)"
    ),
    emoji(
      "⚡ API engineering: REST APIs, payment gateway and shipping integrations, authentication and role-based access control, real-time sync with Socket.io"
    ),
    emoji(
      "⚡ AI engineering: retrieval-augmented generation (RAG), code embeddings, AST analysis and local LLMs with Ollama"
    ),
    emoji(
      "⚡ Machine learning: XGBoost and Scikit-Learn time-series models with leakage-aware walk-forward validation, calibration and SHAP explainability"
    )
  ],

  softwareSkills: [
    {skillName: "JavaScript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "TypeScript", fontAwesomeClassname: "fas fa-code"},
    {skillName: "Python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "React", fontAwesomeClassname: "fab fa-react"},
    {skillName: "React Native", fontAwesomeClassname: "fas fa-mobile-alt"},
    {skillName: "Node.js", fontAwesomeClassname: "fab fa-node"},
    {skillName: "Electron", fontAwesomeClassname: "fas fa-desktop"},
    {skillName: "MongoDB / PostgreSQL", fontAwesomeClassname: "fas fa-database"},
    {skillName: "Docker", fontAwesomeClassname: "fab fa-docker"},
    {skillName: "Machine Learning", fontAwesomeClassname: "fas fa-brain"},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "Cloudflare / Vercel", fontAwesomeClassname: "fas fa-cloud"}
  ],
  display: true
};

// Sections without verified content are hidden rather than filled with guesses.
const educationInfo = {display: false, schools: []};

const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};

const workExperiences = {display: false, experience: []};

const openSource = {
  showGithubProfile: "false",
  display: false
};

// Featured projects
const bigProjects = {
  title: "Featured Projects",
  subtitle:
    "BUSINESS SYSTEMS, WEB APPLICATIONS AND AI/ML PROJECTS I HAVE BUILT",
  projects: [
    {
      image: "/assets/chambinuts-dashboard.webp",
      imageAlt: "Chambi Nuts e-commerce website built by Rain Idala",
      projectName: "Chambi Nuts: E-Commerce & Inventory Platform",
      projectDesc:
        "Production e-commerce and inventory system built for a real business: customer shopping, inventory workflows, payment and shipping integrations, authentication with role-based access control, real-time workflows, and a REST API with database architecture.",
      footerLink: [{name: "Visit Live Project", url: "https://chambinuts.vercel.app"}]
    },
    {
      image: "/assets/zian-desktop-dashboard.webp",
      imageAlt: "Zian Enterprise desktop POS and operations dashboard",
      projectName: "Zian Enterprise: Multi-Platform Business Management System",
      projectDesc:
        "Business management platform spanning web, desktop and mobile with shared backend services: customer-facing e-commerce, a desktop/POS app, mobile analytics, account management and real-time data synchronization. React · React Native · Expo · Electron · Node.js · Express · MongoDB · Socket.io."
    },
    {
      image: "/assets/forex-ml-training.webp",
      imageAlt: "Forex AI machine-learning training screen with XGBoost walk-forward validation",
      projectName: "Quantitative Intelligence & Time-Series ML Platform (Forex)",
      projectDesc:
        "Full-stack machine-learning platform for forex and macro markets: XGBoost and Scikit-Learn models, leakage-aware walk-forward validation, causal feature engineering, SHAP explainability, probability calibration, Brier score, log loss, ROC-AUC and F1 evaluation, with a React/Vite dashboard and Node.js/Express backend."
    },
    {
      projectName: "GLINK-X: Repository Intelligence & RAG Engine",
      projectDesc:
        "Personal AI engineering project that understands software repositories: repository-aware semantic retrieval, code chunking and embeddings, AST-based analysis, dependency mapping, context ranking within a token budget, AI-generated development plans, controlled patch execution, and Git checkpoints with rollback. Python · RAG · LLMs · Ollama · MongoDB."
    }
  ],
  display: true
};

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle: "",
  achievementsCards: [],
  display: false
};

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

const talkSection = {title: "TALKS", subtitle: "", talks: [], display: false};

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "",
  podcast: [],
  display: false
};

const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: false
};

const contactInfo = {
  title: emoji("Hire Me ☎️"),
  subtitle:
    "Need a full-stack web developer, a custom business system, or an AI/ML engineer? Reach out by email or on OnlineJobs.ph.",
  number: "",
  email_address: "idalarainnierjophet@gmail.com"
};

const twitterDetails = {userName: "", display: false};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
