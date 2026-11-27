export const personalInfo = {
  name: "Ranadeep Reddy Yasa",
  shortName: "Ranadeep",
  role: "Artificial Intelligence & Full Stack Developer",
  tagline: "Turning machine learning models and clean code into high-impact digital experiences.",
  summary: "B.Tech student specializing in Artificial Intelligence & Machine Learning at Woxsen University, with hands-on experience in Python, machine learning, data analysis, and frontend development. Dedicated to building intelligent full-stack applications, working with Large Language Models (LLMs), and turning data into actionable insights.",
  location: "Hyderabad, India",
  email: "ranadeepreddyyasa@gmail.com",
  phone: "+91 90146 85763",
  github: "https://github.com/ranadeepyasa",
  githubUsername: "ranadeepyasa",
  linkedin: "https://linkedin.com/in/ranadeep-reddy-yasa-0775432ba",
  resumeUrl: "/Ranadeep_Reddy_Yasa_Resume.pdf",
  photoUrl: "/ranadeep_avatar.jpg",
  avatarUrl: "/ranadeep_avatar.jpg",
  faceUrl: "/ranadeep_face.png",
  audioUrl: "/intro_voice.mp3",
  spokenIntro: "Hi, I'm Ranadeep Reddy Yasa, an AI and Full Stack Developer. Welcome to my portfolio. Scroll down to see my work.",
  quickFacts: [
    { label: "Based in", value: "Hyderabad, India" },
    { label: "Degree", value: "B.Tech, AI & Machine Learning" },
    { label: "University", value: "Woxsen University" },
    { label: "Batch", value: "2024 – 2028" },
    { label: "Focus", value: "Full Stack · AI/ML · LLMs" },
    { label: "Core Strength", value: "Problem Solving & UI Engineering" },
  ],
  quote: "From raw neural weights to interactive human-centric experiences."
};

export const skillsData = [
  {
    category: "AI & Machine Learning",
    description: "Core algorithms, model architectures, and data preparation pipelines",
    skills: [
      { name: "Machine Learning Fundamentals", level: "Advanced", icon: "Brain" },
      { name: "Supervised & Unsupervised Learning", level: "Advanced", icon: "Layers" },
      { name: "Data Preprocessing & Cleaning", level: "Advanced", icon: "Filter" },
      { name: "Feature Engineering", level: "Intermediate", icon: "Cpu" },
      { name: "Model Training & Evaluation", level: "Advanced", icon: "Activity" },
      { name: "Foundations of AI & LLMs", level: "Intermediate", icon: "Sparkles" }
    ]
  },
  {
    category: "Data Science & Analytics",
    description: "Mathematical computing, numerical analysis, and visualization",
    skills: [
      { name: "NumPy", level: "Advanced", icon: "Hash" },
      { name: "Pandas", level: "Advanced", icon: "Table" },
      { name: "Matplotlib & Seaborn", level: "Advanced", icon: "BarChart3" },
      { name: "Scikit-learn", level: "Advanced", icon: "GitBranch" },
      { name: "Statistics & Probability", level: "Intermediate", icon: "PieChart" },
      { name: "Data Analysis & Visualization", level: "Advanced", icon: "LineChart" }
    ]
  },
  {
    category: "Programming Languages",
    description: "Strong algorithmic foundations and object-oriented paradigms",
    skills: [
      { name: "Python", level: "Advanced", icon: "Code2" },
      { name: "Java", level: "Intermediate", icon: "Coffee" },
      { name: "C", level: "Intermediate", icon: "Terminal" },
      { name: "JavaScript", level: "Intermediate", icon: "FileCode" }
    ]
  },
  {
    category: "Frontend & Web Design",
    description: "Modern responsive web applications and interactive UI engineering",
    skills: [
      { name: "HTML5 & Modern CSS3", level: "Advanced", icon: "Layout" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "Zap" },
      { name: "UI/UX Development", level: "Advanced", icon: "Palette" },
      { name: "Web Design & Responsiveness", level: "Advanced", icon: "Smartphone" },
      { name: "Three.js & 3D Web", level: "Intermediate", icon: "Box" },
      { name: "Tailwind CSS & Component UI", level: "Advanced", icon: "Component" }
    ]
  },
  {
    category: "Databases & Core CS",
    description: "Database management, computational complexity, and system design",
    skills: [
      { name: "MySQL", level: "Intermediate", icon: "Database" },
      { name: "Data Structures & Algorithms (DSA)", level: "Advanced", icon: "Network" },
      { name: "Design & Analysis of Algorithms (DAA)", level: "Advanced", icon: "Workflow" },
      { name: "Database Management Systems (DBMS)", level: "Intermediate", icon: "HardDrive" },
      { name: "Object-Oriented Programming (OOP)", level: "Advanced", icon: "Boxes" },
      { name: "Problem Solving", level: "Advanced", icon: "CheckCircle2" }
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Route Planning System Using Graph Algorithms",
    category: "Algorithms & Graph Theory",
    summary: "Developed a route planning system using Dijkstra's Algorithm and Breadth-First Search (BFS) to find optimal shortest paths across complex simulated road networks.",
    technologies: ["Python", "Dijkstra's Algorithm", "BFS", "Graph Theory", "Data Structures"],
    highlights: [
      "Implemented weighted graph representations with adjacency lists",
      "Calculated shortest paths and dynamic obstacle routing",
      "Benchmarked time complexity between priority queue Dijkstra and BFS"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed Academic Project"
  },
  {
    id: 2,
    title: "Heart Disease Risk Prediction System",
    category: "Machine Learning & Healthcare",
    summary: "Built an intelligent ML prediction system utilizing clinical biometric data, data preprocessing, feature engineering, and model evaluation techniques to predict cardiovascular disease risk.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Classification"],
    highlights: [
      "Preprocessed patient data with imputation, outlier detection, and standard scaling",
      "Trained supervised classification algorithms and tuned hyper-parameters",
      "Achieved high sensitivity and specificity metrics with confusion matrix validation"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed ML System"
  },
  {
    id: 3,
    title: "Personalized Music Recommendation System",
    category: "AI & Recommendation Engines",
    summary: "Built a personalized music recommendation engine using machine learning algorithms and collaborative/content-based filtering to tailor song recommendations to listener preferences.",
    technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "Cosine Similarity"],
    highlights: [
      "Engineered feature vectors based on acoustic properties, genre, and tempo",
      "Calculated similarity matrices using cosine distance",
      "Designed dynamic playlist clustering based on user listening patterns"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed AI System"
  },
  {
    id: 4,
    title: "Student Performance Tracker",
    category: "Data Management & Analytics",
    summary: "Created a centralized application for managing and analyzing student academic performance with structured data handling, automated grade computation, and trend visualization.",
    technologies: ["Python", "Data Structures", "MySQL", "Data Analysis", "Matplotlib"],
    highlights: [
      "Engineered structured schemas for course scores, attendance, and exam marks",
      "Generated automated student progress reports and statistical distributions",
      "Provided instructors with actionable insights on student learning trends"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed Application"
  },
  {
    id: 5,
    title: "Online Examination System",
    category: "Full Stack & Web Systems",
    summary: "Developed a comprehensive online examination platform featuring question bank management, timed student test interfaces, automated evaluation, and instantaneous result processing.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Database Management", "UI Development"],
    highlights: [
      "Designed an intuitive test-taking interface with countdown timers",
      "Engineered question randomization and auto-save mechanisms",
      "Implemented instant score generation and detailed question breakdowns"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed Web Platform"
  }
];

export const experienceData = [
  {
    title: "Frontend Developer",
    organization: "C Bhanu's Interiors",
    period: "Completed Website",
    type: "Client Project",
    url: "https://cbhanusinteriors.in",
    displayUrl: "cbhanusinteriors.in",
    description: "Designed and developed a modern, responsive website with structured sections, custom styling, interactive UI elements, and fast loading performance.",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI Engineering"]
  },
  {
    title: "Machine Learning Intern",
    organization: "Learn Depth Academy",
    period: "Completed Internship",
    type: "Internship",
    description: "Completed an intensive Machine Learning internship, gaining practical exposure to core machine learning concepts, supervised/unsupervised algorithms, and applied problem-solving on real-world datasets.",
    skills: ["Machine Learning", "Python", "Data Preprocessing", "Model Evaluation"]
  },
  {
    title: "Frontend Developer",
    organization: "Website Development",
    period: "Ongoing",
    type: "Independent Practice",
    description: "Currently developing modern, responsive websites with clean UI, interactive components, and user-friendly layouts using HTML, CSS, JavaScript, and modern web tools.",
    skills: ["Modern Web Development", "Interactive UI", "Component Design", "Three.js"]
  }
];

export const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    major: "Artificial Intelligence & Machine Learning",
    institution: "Woxsen University",
    location: "Hyderabad, India",
    period: "2024 – 2028",
    status: "Currently Pursuing",
    coursework: [
      "Data Structures & Algorithms",
      "Design & Analysis of Algorithms",
      "Database Management Systems",
      "Foundations of AI",
      "Object-Oriented Programming",
      "Statistics & Probability"
    ]
  }
];

export const certificationsData = [
  {
    title: "Microsoft GitHub Foundations",
    issuer: "Microsoft / GitHub",
    badge: "Official Certification"
  },
  {
    title: "Data Structures Using Python",
    issuer: "Academic & Professional Certification",
    badge: "DSA Specialization"
  },
  {
    title: "Java Programming: Solving Problems with Software",
    issuer: "Software Development Course",
    badge: "Core Engineering"
  },
  {
    title: "Object-Oriented Design",
    issuer: "Engineering Design Principles",
    badge: "Architecture"
  }
];
