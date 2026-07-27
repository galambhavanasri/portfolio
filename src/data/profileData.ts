import { SkillItem, Project, EducationItem, Certification } from './types';

export const PROFILE = {
  name: "Bhavana Sri Galam",
  fullName: "Galam Bhavana Sri",
  title: "Java Full Stack Developer",
  typingTitles: [
    "Java Full Stack Developer",
    "Spring Boot Specialist",
    "React Frontend Developer",
    "Software Engineer"
  ],
  bio: "Passionate Computer Science graduate specializing in Java, Spring Boot, React, SQL, and modern web technologies. I enjoy building scalable, secure, and user-friendly applications.",
  aboutDetailed: "Motivated and detail-oriented Computer Science graduate with strong knowledge of Java Full Stack Development. Skilled in Java, HTML, CSS, JavaScript, SQL, Spring Boot, React, and web application development. Eager to launch my career as a Software Developer, apply technical skills, solve complex problems, and continuously learn while contributing to organizational growth.",
  email: "galambhavanasri@gmail.com",
  phone: "+91 6305542948",
  location: "India",
  github: "https://github.com/galambhavanasri",
  linkedin: "https://www.linkedin.com/in/galam-bhavanasri",
  stats: [
    { label: "Degree", value: "B.Tech CSE" },
    { label: "Inter Score", value: "97.8%" },
    { label: "Full Stack Projects", value: "3+" },
    { label: "Certifications", value: "3" },
  ]
};

export const SKILLS: SkillItem[] = [
  // Languages
  { name: "Java", level: 90, iconName: "Code2", category: "languages" },
  { name: "Python", level: 80, iconName: "Terminal", category: "languages" },
  { name: "JavaScript", level: 85, iconName: "FileCode", category: "languages" },
  { name: "SQL", level: 88, iconName: "Database", category: "languages" },
  { name: "HTML5", level: 95, iconName: "Layout", category: "languages" },
  { name: "CSS3 / Tailwind", level: 90, iconName: "Palette", category: "languages" },

  // Frameworks
  { name: "Spring Boot", level: 88, iconName: "Layers", category: "frameworks" },
  { name: "Spring MVC", level: 82, iconName: "Cpu", category: "frameworks" },
  { name: "Hibernate / JPA", level: 85, iconName: "Server", category: "frameworks" },
  { name: "React", level: 85, iconName: "Component", category: "frameworks" },

  // Databases
  { name: "MySQL", level: 88, iconName: "Database", category: "databases" },

  // Tools
  { name: "Git", level: 88, iconName: "GitBranch", category: "tools" },
  { name: "GitHub", level: 90, iconName: "Github", category: "tools" },
  { name: "Maven", level: 82, iconName: "PackageCheck", category: "tools" },
  { name: "VS Code", level: 92, iconName: "Code", category: "tools" },
  { name: "Eclipse / STS", level: 85, iconName: "Laptop", category: "tools" },
  { name: "Postman", level: 88, iconName: "Send", category: "tools" },
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Books Catalog Application",
    subtitle: "Full-stack web application with Admin and User modules",
    description: "Developed a comprehensive full-stack web application for managing book catalogs. Includes separate Admin and User modules, full CRUD capabilities, intuitive search, and interactive UI.",
    fullDetails: [
      "Designed & developed Admin portal for managing book inventories, adding new titles, updating pricing, and handling user records.",
      "Built user-facing catalog browser with dynamic filtering, real-time availability checks, and responsive layouts.",
      "Integrated Spring Data JPA for object-relational mapping and database persistence with MySQL.",
      "Rendered dynamic web pages using Thymeleaf template engine with clean layout structures."
    ],
    techStack: ["Spring Boot", "Spring Data JPA", "Thymeleaf", "MySQL", "Maven"],
    category: "spring",
    githubUrl: "https://github.com/galambhavanasri",
    liveDemoUrl: "#",
    highlights: ["Admin & User Modules", "Full CRUD Operations", "Thymeleaf Rendering", "MySQL Database Integration"],
    imagePlaceholderGradient: "from-blue-600 to-indigo-900"
  },
  {
    id: "project-2",
    title: "E-Commerce Product Management System",
    subtitle: "Modern React & Spring Boot RESTful application",
    description: "Developed a scalable full-stack e-commerce product management application. Supports CRUD operations, dynamic product filtering, REST API communication, and dynamic UI updates with image rendering.",
    fullDetails: [
      "Constructed a modular React frontend featuring product cards, instant category filtering, price sliders, and reactive state management.",
      "Engineered secure Spring Boot REST APIs handling JSON payload processing, data validation, and error reporting.",
      "Configured MySQL relational database models for product categories, inventory stock, and customer reviews.",
      "Implemented dynamic image rendering and fallback mechanisms for product catalogs."
    ],
    techStack: ["React.js", "JavaScript", "Spring Boot", "REST APIs", "MySQL", "Bootstrap/Tailwind"],
    category: "fullstack",
    githubUrl: "https://github.com/galambhavanasri",
    liveDemoUrl: "#",
    highlights: ["RESTful API Architecture", "React Dynamic UI", "Product Filtering", "Image Upload & Rendering"],
    imagePlaceholderGradient: "from-purple-600 to-pink-900"
  },
  {
    id: "project-3",
    title: "Blockchain-Based Secure Data Sharing in IoT",
    subtitle: "Decentralized & cryptographically secure IoT framework",
    description: "Architected a privacy-focused decentralized data sharing network leveraging blockchain technology to guarantee data immutability, tamper-proof IoT sensor logs, and robust node authentication.",
    fullDetails: [
      "Utilized cryptographic key pairs and decentralized ledgers to prevent unauthorized tampering of sensitive IoT sensor readings.",
      "Implemented access control policies and identity verification for participating IoT nodes.",
      "Designed immutable data logging structures ensuring full auditability of transmitted records."
    ],
    techStack: ["Blockchain", "Privacy", "Authentication", "Secure Data Storage", "Cryptography"],
    category: "blockchain",
    githubUrl: "https://github.com/galambhavanasri",
    liveDemoUrl: "#",
    highlights: ["Decentralized Ledger", "Cryptographic Authentication", "IoT Sensor Data Security", "Tamper-Proof Audit Logs"],
    imagePlaceholderGradient: "from-cyan-600 to-blue-900"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science & Engineering",
    institution: "Sai Spurthi Institute of Technology",
    location: "Gangaram, Telangana",
    duration: "2021 – 2025",
    scoreLabel: "CGPA",
    scoreValue: "7.5 / 10",
    highlights: [
      "Specialized in Java Full Stack Development, Data Structures, OOPs, and Database Management Systems.",
      "Active participant in technical symposiums, coding challenges, and web development workshops.",
      "Maintained consistent academic performance and collaborative project leadership."
    ]
  },
  {
    degree: "Intermediate (Class XII)",
    field: "MPC (Mathematics, Physics, Chemistry)",
    institution: "Telangana State Board of Intermediate Education",
    duration: "2019 – 2021",
    scoreLabel: "Percentage",
    scoreValue: "97.8%",
    highlights: [
      "Achieved outstanding academic distinction with 97.8% overall score.",
      "Strong foundation in analytical mathematics, logical reasoning, and physical sciences."
    ]
  },
  {
    degree: "Secondary School Certificate (SSC)",
    field: "General Academics",
    institution: "Schooling Board",
    duration: "2018 – 2019",
    scoreLabel: "CGPA",
    scoreValue: "9.7 / 10",
    highlights: [
      "Graduated with 9.7 CGPA distinction.",
      "Excellence in mathematics, science, and extracurricular activities."
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Oracle Academy Certified: Introduction to Java Fundamentals",
    issuer: "Oracle Academy",
    skills: ["Java Basics", "OOP Principles", "Data Types & Collections", "Algorithms"],
    icon: "Award"
  },
  {
    title: "CISCO Certified: Introduction to Cyber Security",
    issuer: "Cisco Networking Academy",
    skills: ["Network Security", "Data Privacy", "Cyber Threat Analysis", "Security Best Practices"],
    icon: "ShieldCheck"
  },
  {
    title: "Geekster Certified: Python Programming",
    issuer: "Geekster",
    skills: ["Python Core", "Data Structures", "Control Flow", "File Handling"],
    icon: "Code"
  }
];
