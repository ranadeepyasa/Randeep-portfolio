export const personalInfo = {
  name: "Ranadeep Reddy Yasa",
  shortName: "Ranadeep",
  role: "Artificial Intelligence & Full Stack Developer",
  tagline: "Turning machine learning models and clean code into high-impact digital experiences.",
  summary: "Pre-final-year B.Tech student in Artificial Intelligence & Machine Learning at Woxsen University with experience in full-stack web development, Python, and machine learning. Seeking internship opportunities in Frontend Development, Full-Stack Development, Software Development Engineering (SDE), LLMs, and Generative AI.",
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
    { label: "Batch", value: "2024 – 2028 (Pre-Final Year)" },
    { label: "Focus", value: "Full Stack · SDE · AI/ML · GenAI" },
    { label: "Seeking", value: "SDE, Full-Stack & AI Internships" },
  ],
  quote: "From raw neural weights to interactive human-centric experiences."
};

export const skillsData = [
  {
    category: "Web Development",
    description: "Modern responsive client interfaces and full-stack web applications",
    skills: [
      { name: "React", level: "Advanced", icon: "Component" },
      { name: "Node.js", level: "Intermediate", icon: "Cpu" },
      { name: "Express.js", level: "Intermediate", icon: "Zap" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "FileCode" },
      { name: "HTML5 & Modern CSS3", level: "Advanced", icon: "Layout" },
      { name: "Tailwind CSS", level: "Advanced", icon: "Palette" },
      { name: "Responsive Web Design", level: "Advanced", icon: "Smartphone" },
      { name: "UI Development", level: "Advanced", icon: "Sparkles" },
      { name: "Three.js & 3D Web", level: "Intermediate", icon: "Box" }
    ]
  },
  {
    category: "AI / ML & Data",
    description: "End-to-end machine learning pipelines, deep learning models, and analytics",
    skills: [
      { name: "Supervised & Unsupervised Learning", level: "Advanced", icon: "Layers" },
      { name: "Deep Learning Models", level: "Intermediate", icon: "Brain" },
      { name: "Data Preprocessing & Cleaning", level: "Advanced", icon: "Filter" },
      { name: "Feature Engineering", level: "Advanced", icon: "Cpu" },
      { name: "Model Training & Evaluation", level: "Advanced", icon: "Activity" },
      { name: "Scikit-learn", level: "Advanced", icon: "GitBranch" },
      { name: "NumPy & Pandas", level: "Advanced", icon: "Table" },
      { name: "Matplotlib", level: "Advanced", icon: "BarChart3" },
      { name: "LLMs & Generative AI", level: "Intermediate", icon: "Sparkles" }
    ]
  },
  {
    category: "Languages",
    description: "Core programming and database query languages across software and AI",
    skills: [
      { name: "Python", level: "Advanced", icon: "Code2" },
      { name: "JavaScript", level: "Advanced", icon: "FileCode" },
      { name: "SQL", level: "Advanced", icon: "Database" },
      { name: "Java", level: "Intermediate", icon: "Coffee" },
      { name: "C", level: "Intermediate", icon: "Terminal" }
    ]
  },
  {
    category: "Databases",
    description: "Relational database architecture, backend persistence, and cloud Postgres",
    skills: [
      { name: "PostgreSQL", level: "Intermediate", icon: "Database" },
      { name: "Supabase", level: "Intermediate", icon: "HardDrive" },
      { name: "MySQL (Schema Design, Joins, Queries)", level: "Advanced", icon: "Database" },
      { name: "DBMS & Normalization", level: "Advanced", icon: "Layers" }
    ]
  },
  {
    category: "Software Engineering & DSA",
    description: "Algorithmic problem solving, version control, and clean system architecture",
    skills: [
      { name: "Object-Oriented Design", level: "Advanced", icon: "Boxes" },
      { name: "DSA: Arrays, Strings & Linked Lists", level: "Advanced", icon: "Network" },
      { name: "DSA: Stacks, Queues, Searching & Sorting", level: "Advanced", icon: "Workflow" },
      { name: "Version Control (Git, GitHub)", level: "Advanced", icon: "GitBranch" },
      { name: "Problem Decomposition", level: "Advanced", icon: "CheckCircle2" },
      { name: "Design & Analysis of Algorithms", level: "Advanced", icon: "Cpu" }
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Route Planning System (Graph Algorithms)",
    category: "Algorithms & Graph Theory",
    summary: "Designed and implemented a shortest-path route planner using Dijkstra's Algorithm and BFS on a weighted graph model; analyzed time and space complexity to choose the right algorithm for each scenario.",
    technologies: ["Python", "Graphs", "Priority Queue", "Dijkstra's Algorithm", "BFS"],
    highlights: [
      "Modeled weighted road networks using graph adjacency structures and priority queues",
      "Implemented shortest-path routing with Dijkstra's Algorithm and Breadth-First Search (BFS)",
      "Analyzed time and space complexity trade-offs to select the optimal algorithm per scenario"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed Academic Project"
  },
  {
    id: 2,
    title: "Heart Disease Risk Prediction System",
    category: "Machine Learning & Healthcare",
    summary: "Built an end-to-end ML pipeline in Python (Pandas, NumPy, Scikit-learn) covering data cleaning, feature engineering, model training, and evaluation to predict patient cardiovascular risk.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    highlights: [
      "Cleaned clinical datasets and engineered predictive features with Pandas & NumPy",
      "Trained and evaluated supervised classification models with Scikit-learn",
      "Visualized model performance metrics and feature insights using Matplotlib"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed ML System"
  },
  {
    id: 3,
    title: "Personalized Music Recommendation System",
    category: "AI & Recommendation Engines",
    summary: "Developed a recommendation engine using machine learning and data analysis to suggest songs based on user preferences and listening patterns.",
    technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn", "Data Analysis"],
    highlights: [
      "Analyzed listening history and audio feature profiles to model user preferences",
      "Calculated similarity matrices to surface personalized track recommendations",
      "Built dynamic recommendation pipelines tailored to evolving listening patterns"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed AI System"
  },
  {
    id: 4,
    title: "Online Examination System",
    category: "Full Stack & Database Systems",
    summary: "Developed a full-stack exam platform with question management, student interaction, and automated result processing backed by a relational database; designed the schema and queries for questions, users, and results.",
    technologies: ["HTML5", "CSS3", "JavaScript", "SQL", "Relational Database"],
    highlights: [
      "Architected normalized relational database schemas and SQL queries for questions, users, and results",
      "Built question bank management alongside a responsive student test-taking interface",
      "Implemented automated exam evaluation and instant result processing"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed Full-Stack Platform"
  },
  {
    id: 5,
    title: "Student Performance Tracker",
    category: "Data Management & Analytics",
    summary: "Built an application to record, manage, and analyze student academic data using structured data handling and strict input validation.",
    technologies: ["Python", "SQL", "MySQL", "Data Handling", "Input Validation"],
    highlights: [
      "Engineered structured data handling workflows for tracking academic scores and metrics",
      "Implemented input validation to ensure clean, reliable student academic records",
      "Generated analytical summaries to track academic trends and student progress"
    ],
    github: "https://github.com/ranadeepyasa",
    status: "Completed Application"
  }
];

export const experienceData = [
  {
    title: "Full-Stack Developer",
    organization: "Bharathi Vidyalaya Group of Schools",
    period: "Completed",
    type: "Full-Stack Client Project",
    url: "https://www.bharathividyalayagroupofschools.com",
    displayUrl: "www.bharathividyalayagroupofschools.com",
    description: "Completed end-to-end development and deployment of the school website using React, Tailwind CSS, Node.js, Express.js, and Supabase PostgreSQL. Built backend APIs, admissions and campus visit forms, and an admin dashboard for managing news, campuses, gallery, and enquiries.",
    highlights: [
      "End-to-end development and deployment using React, Tailwind CSS, Node.js, Express.js, and Supabase PostgreSQL",
      "Built backend REST APIs, admissions and campus visit forms, and full admin dashboard for news, campuses, gallery, and enquiries"
    ],
    skills: ["React", "Tailwind CSS", "Node.js", "Express.js", "Supabase", "PostgreSQL"]
  },
  {
    title: "Frontend Developer (Freelance)",
    organization: "C Bhanu's Interiors",
    period: "Completed",
    type: "Freelance Client Project",
    url: "https://cbhanusinteriors.in",
    displayUrl: "cbhanusinteriors.in",
    description: "Designed, developed, and deployed a modern, responsive client website from requirements to launch, working directly with the client to meet their needs. Built structured page layouts and interactive UI components with HTML, CSS, and JavaScript, taking full ownership through live production delivery.",
    highlights: [
      "Delivered a modern, responsive client website from requirements to launch in direct collaboration with the client",
      "Built structured layouts and interactive UI components with HTML, CSS, and JavaScript across all screen sizes"
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "UI Development"]
  },
  {
    title: "Machine Learning Intern",
    organization: "Learn Depth Academy",
    period: "Completed",
    type: "Internship",
    description: "Applied core ML concepts to hands-on problems, covering data preprocessing, model building, and evaluation.",
    highlights: [
      "Applied supervised and unsupervised Machine Learning concepts to practical datasets",
      "Handled end-to-end data preprocessing, model training, and performance evaluation"
    ],
    skills: ["Machine Learning", "Python", "Data Preprocessing", "Model Evaluation"]
  }
];

export const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    major: "Artificial Intelligence & Machine Learning",
    institution: "Woxsen University",
    location: "Hyderabad, India",
    period: "2024 – 2028",
    status: "Pre-Final Year · Currently Pursuing",
    coursework: [
      "DBMS",
      "Object-Oriented Programming",
      "Statistics & Probability",
      "Foundations of AI",
      "Machine Learning",
      "Data Structures & Algorithms"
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
    issuer: "Python & Algorithmic Foundations",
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

export const activitiesAndStrengthsData = {
  activities: [
    "Participated in hackathons and technical workshops, building solutions under time pressure and collaborating in teams."
  ],
  strengths: [
    "Problem Solving",
    "Analytical Thinking",
    "Customer Focus",
    "Ownership",
    "Team Collaboration",
    "Adaptability"
  ]
};
