export interface Project {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const personalInfo = {
  name: "Pulikanti Varsha",
  firstName: "Varsha",
  title: "AI & Full-Stack Developer",
  tagline:
    "Building end-to-end ML pipelines and scalable MERN applications with real-world impact",
  email: "pulikantivarsha@gmail.com",
  phone: "+91 93281 25766",
  github: "https://github.com/VarshaPulikanti",
  linkedin: "https://www.linkedin.com/in/varshapulikanti/",
  profileImage: "/profile.jpeg",
  resumeUrl: "/resume.pdf",
  about: `Final-year B.Tech Computer Science student at IIIT Surat, specializing in Machine Learning and Data Science. I've built end-to-end ML pipelines achieving R² ≈ 0.85 on regression and 94.44% accuracy on classification tasks. As a results-driven Full-Stack Developer, I design scalable web applications using the MERN stack — developing secure REST APIs, JWT authentication, and responsive interfaces. Experienced integrating AI services (Gemini API), RAG pipelines, and cloud platforms (AWS). Proficient in Python, scikit-learn, TensorFlow, and PyTorch. Certified by Andrew Ng (DeepLearning.AI) and IBM.`,
  availability: "Seeking entry-level AI & Full-Stack roles",
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Machine Learning",
    skills: [
      "Supervised Learning",
      "Regression",
      "Classification",
      "Clustering",
      "Feature Engineering",
      "RAG",
      "GridSearchCV",
    ],
  },
  {
    category: "Deep Learning",
    skills: [
      "TensorFlow",
      "Keras",
      "PyTorch",
      "CNN",
      "RNN",
      "LSTM",
      "Transfer Learning",
    ],
  },
  {
    category: "Full-Stack",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "JWT Auth",
    ],
  },
  {
    category: "Databases & Cloud",
    skills: [
      "MongoDB",
      "MySQL",
      "SQLite",
      "AWS (EC2, S3, RDS)",
      "Docker",
      "Git",
    ],
  },
  {
    category: "Data Science & Tools",
    skills: [
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Jupyter",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "MindForge — Document Intelligence",
    description:
      "Full-stack document intelligence platform with real-time NLP analysis and contextual Q&A powered by RAG.",
    highlights: [
      "FastAPI backend with React/TypeScript frontend; users upload text for real-time NLP analysis",
      "Summary, sentiment, keywords, and readability metrics delivered instantly",
      "RAG pipeline retrieves relevant document chunks to answer user questions contextually",
    ],
    tech: ["Python", "FastAPI", "React", "TypeScript", "RAG", "SQLite", "TextBlob"],
    github: "https://github.com/VarshaPulikanti/MindForge",
    live: "https://mind-forge-phi.vercel.app/",
    featured: true,
  },
  {
    title: "E-Commerce Web Application",
    description:
      "Full-stack e-commerce platform with authentication, product catalog, shopping cart, checkout, and admin dashboard.",
    highlights: [
      "Scalable RESTful APIs with Node.js & Express following MVC architecture",
      "JWT-based authentication and authorization protecting sensitive endpoints",
      "Integrated Stripe and Razorpay payment gateways supporting multiple payment methods",
      "Fully responsive React frontend with reusable component architecture",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "Stripe", "Razorpay"],
    github: "https://github.com/VarshaPulikanti/e-commerce_application",
    featured: true,
  },
  {
    title: "AI-Powered Blog Platform",
    description:
      "Full-stack MERN blog with admin CMS and Gemini API integration for AI-generated content.",
    highlights: [
      "Admin CMS to create, edit, publish, and delete blog posts with a clean interface",
      "Google Gemini API generates high-quality blog content from AI prompts",
      "JWT authentication with role-based authorization for secure content management",
      "Modular React frontend with dynamic rendering of AI-generated content",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "Gemini API"],
    github: "https://github.com/VarshaPulikanti/QuickBlog",
    featured: true,
  },
  {
    title: "California Housing Price Prediction",
    description:
      "End-to-end regression pipeline predicting California housing prices with production-style ML workflow.",
    highlights: [
      "Full pipeline: data ingestion, preprocessing, train/val/test splits, and k-fold cross-validation",
      "Benchmarked Linear Regression, Ridge, Lasso, and Random Forest models",
      "Achieved R² ≈ 0.85 on held-out test data via GridSearchCV and feature engineering",
      "Deployed via Streamlit UI, FastAPI service, and Docker with GitHub Actions CI",
    ],
    tech: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib", "FastAPI"],
    github: "https://github.com/VarshaPulikanti/Price_Prediction",
    featured: true,
  },
  {
    title: "SpaceX Falcon 9 Landing Prediction",
    description:
      "ML pipeline predicting first-stage rocket landings with 94.44% accuracy using launch telemetry data.",
    highlights: [
      "Collected and cleaned launch data using SQL and Pandas; built interactive Folium maps",
      "Engineered features: payload mass, orbit type, and launch site",
      "Benchmarked Logistic Regression, SVM, KNN & Decision Tree via cross-validation",
      "Decision Tree achieved 94.44% test accuracy",
    ],
    tech: ["Python", "scikit-learn", "SQL", "Pandas", "Plotly", "Folium"],
    github: "https://github.com/VarshaPulikanti/Datascience_capstone_project",
    featured: false,
  },
];

export const certifications: Certification[] = [
  {
    name: "Machine Learning Specialization",
    issuer: "DeepLearning.AI — Andrew Ng",
    year: "2025",
  },
  {
    name: "Deep Learning Specialization",
    issuer: "DeepLearning.AI — Andrew Ng",
    year: "2025",
  },
  {
    name: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    year: "2025",
  },
];

export const education = {
  degree: "B.Tech in Computer Science and Engineering",
  institution: "Indian Institute of Information Technology (IIIT), Surat",
  expected: "May 2027",
  focus: "Machine Learning, Data Science & Full-Stack Development",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Object-Oriented Programming",
    "System Design",
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
