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
  title: "Greetings, I'm Rain Idala",
  fullName: "Rainnier Jophet Idala III",
  roleLine: "Project Manager · Software Engineer · Philippines",
  subTitle: emoji(
    "Turns business ideas and requirements into working software systems 🚀 from planning and system design to development and deployment. Leads projects and builds them: requirements, architecture, sprints, frontend, backend and integrations. Also builds AI systems, including a repository-aware RAG engine and a time-series machine learning platform."
  ),
  resumeLink: "",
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
  title: "Capabilities",
  subTitle: "PROJECT LEADERSHIP · FULL-STACK ENGINEERING · AI/ML",
  skills: [
    emoji("⚡ Project leadership: requirements gathering, system architecture, sprint planning, task coordination and delivery"),
    emoji("⚡ Full-stack engineering: web, desktop and mobile apps with React, React Native, Electron, Node.js/Express, TypeScript and Python"),
    emoji("⚡ APIs and integrations: REST APIs, payment and shipping integrations, authentication with role-based access, real-time features"),
    emoji("⚡ Data: MongoDB, PostgreSQL and SQL database design"),
    emoji("⚡ AI/ML: retrieval-augmented generation (RAG), local LLMs with Ollama, XGBoost time-series models with SHAP explainability"),
    emoji("⚡ Quality: functional, integration, system and user acceptance testing; automated test suites with pytest"),
    emoji("⚡ IT support background: troubleshooting and explaining technical problems clearly to non-technical clients")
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
    {skillName: "Project Management", fontAwesomeClassname: "fas fa-tasks"}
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
  title: "Selected Work",
  subtitle: "CASE STUDIES: BUSINESS SYSTEMS AND AI/ML",
  projects: [
    {
      image: "/assets/chambinuts-dashboard.webp",
      imageAlt: "Chambi Nuts e-commerce website",
      projectName: "Chambi Nuts: E-Commerce & Inventory Platform",
      role: "Project Manager and Full-Stack Developer · Production client project",
      projectDesc:
        "A real business needed to sell online and manage stock in one system. The project went from business requirements to a deployed production platform.",
      sections: [
        {
          title: "Leadership",
          items: [
            "Gathered requirements from the business and translated them into a system plan",
            "Planned sprints, assigned tasks and coordinated the development team",
            "Kept the timeline on track through to deployment"
          ]
        },
        {
          title: "Built",
          items: [
            "Customer shopping, inventory workflows and real-time operations",
            "Payment and shipping integrations",
            "Authentication with role-based access control",
            "REST API and database architecture"
          ]
        }
      ],
      footerLink: [{name: "Visit Live Project", url: "https://chambinuts.vercel.app"}]
    },
    {
      image: "/assets/zian-web-home.webp",
      imageAlt: "Zian Enterprise web store homepage",
      projectName: "Zian Enterprise: Multi-Platform Business Management System",
      role: "Project Manager and Full-Stack Developer · Client project",
      projectDesc:
        "One business, three platforms: a customer-facing web store, a desktop POS for operations, and a mobile app for analytics, all sharing one backend with synchronized data.",
      sections: [
        {
          title: "Leadership",
          items: [
            "Identified the business needs and defined how the system works",
            "Chose the technology stack and designed the system architecture",
            "Built both the frontend and the backend"
          ]
        },
        {
          title: "Built",
          items: [
            "Web: customer-facing e-commerce and account workflows",
            "Desktop: POS and business operations (Electron)",
            "Mobile: analytics and operational visibility (React Native / Expo)",
            "Backend: shared APIs, database services and real-time sync (Socket.io)"
          ]
        }
      ],
      stack: ["React", "React Native", "Expo", "Electron", "Node.js", "Express", "MongoDB", "Socket.io"]
    },
    {
      image: "/assets/forex-ml-training.webp",
      imageAlt: "Forex AI machine-learning training screen with XGBoost walk-forward validation",
      projectName: "Quantitative Intelligence & Time-Series ML Platform",
      role: "Personal machine learning project",
      projectDesc:
        "A full-stack machine-learning platform for forex and macro markets, built around one rule: no future data may leak into training.",
      sections: [
        {
          title: "Built",
          items: [
            "Causal feature engineering from daily prices, weekly COT reports and seasonality",
            "XGBoost and Scikit-Learn models with leakage-aware walk-forward validation",
            "Evaluation with calibration, Brier score, log loss, ROC-AUC and F1",
            "SHAP explainability, with a React/Vite dashboard and Node.js/Express backend"
          ]
        }
      ],
      stack: ["Python", "XGBoost", "Scikit-Learn", "SHAP", "Pandas", "React", "Node.js", "MongoDB"]
    },
    {
      projectName: "GLINK-X: Repository Intelligence & RAG Engine",
      role: "Personal AI engineering project",
      projectDesc:
        "Finds the exact code a development task is about and packages it as evidence for an AI, then applies AI-written changes only after approval.",
      sections: [
        {
          title: "Built",
          items: [
            "Parsing of JavaScript, TypeScript and Python with Tree-sitter (AST analysis)",
            "Code chunking, embeddings with Ollama and repository-aware semantic retrieval",
            "Context ranking within a token budget and AI-generated development plans",
            "Controlled patch execution with Git checkpoints and rollback"
          ]
        }
      ],
      stack: ["Python", "RAG", "LLMs", "Ollama", "Tree-sitter", "MongoDB"]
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
  title: "Contact",
  subtitle: "For projects and collaborations: email, LinkedIn or OnlineJobs.ph.",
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
