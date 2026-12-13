// ============================================================
// PORTFOLIO CONFIG — Edit this file to customize everything!
// ============================================================

export const portfolio = {
  // ----------------------------------------------------------
  // Personal Info
  // ----------------------------------------------------------
  name: "Keo Mongkol",
  initials: "KM",
  role: "Frontend Developer",
  location: "Phnom Penh, Cambodia",
  bio: "I build clean, fast, and accessible web interfaces. Passionate about great UI, responsive design, and user experience. I love simplifying complex ideas.",
  shortBio: "Frontend Developer based in Phnom Penh, building clean and performant web interfaces.",
  avatar: "/avatar.jpg", // Place your photo in /public/avatar.jpg
  available: true, // Set to false to hide "Available for work" badge

  // ----------------------------------------------------------
  // Contact & Social
  // ----------------------------------------------------------
  email: "keomongkol8@gmail.com",
  github: "https://github.com/keo-mongkol",
  telegram: "https://t.me/+85570662693",
  facebook: "https://www.facebook.com/keo.mongkol.7",
  kofi: "https://ko-fi.com/mongkolkeo",

  // ----------------------------------------------------------
  // Skills
  // ----------------------------------------------------------
  skills: [
    "C#",
    "WinForms",
    "JavaScript",
    "HTML5 & CSS3",
    "Python",
    "React",
    "Java",
    "Kotlin",
    "Next.js",
    "Vercel",
    "Tailwind CSS",
    "TypeScript",
    "Git",
    "Figma",
    "Node.js",
    "AWS",
  ],

  // Tech stack logos shown in the animated strip (name + icon key)
  techStack: [
    { name: "C#" },
    { name: "WinForms" },
    { name: "JavaScript" },
    { name: "HTML5 & CSS3" },
    { name: "Python" },
    { name: "React" },
    { name: "Java" },
    { name: "Kotlin" },
    { name: "Next.js" },
    { name: "Vercel" },
    { name: "Tailwind CSS" },
    { name: "TypeScript" },
    { name: "Git" },
    { name: "Figma" },
    { name: "Node.js" },
    { name: "AWS" },
  ],

  // ----------------------------------------------------------
  // Projects
  // ----------------------------------------------------------
  projects: [
    {
      id: 1,
      title: "Weather Dashboard",
      description:
        "A responsive weather dashboard displaying real-time weather conditions and forecasts with a clean, intuitive interface.",
      image: "/projects/weather-dashboard.jpg",
      tech: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/Keo-Mongkol/Weather-dashboard",
      live: "https://weather-dashboard-mongkol2.vercel.app",
      category: "Web",
      featured: true,
    },
    {
      id: 2,
      title: "Library Management System",
      description:
        "A web-based library management system for organizing books, tracking loans, and managing member records through a clean interface.",
      image: "/projects/library-management-system.jpg",
      tech: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Keo-Mongkol/Library-Management-System",
      live: "https://library-management-system-mongkol2.vercel.app",
      category: "Web",
      featured: true,
    },
    {
      id: 3,
      title: "Hotel Management System",
      description:
        "A web-based hotel management system for handling room bookings, guest check-ins, and room availability through a clean interface.",
      image: "/projects/hotel-management-system.jpg",
      tech: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Keo-Mongkol/Hotel-Management-System",
      live: "https://hotelsystem.great-site.net/index.php",
      category: "Web",
      featured: true,
    },
  ],

  // ----------------------------------------------------------
  // Education
  // ----------------------------------------------------------
  education: [
    {
      institution: "IT STEP Academy",
      degree: "Software Development (Term 5 Student)",
      period: "2024 — Present",
      description:
          "Currently in Term 5 of an intensive Software Development program, building practical skills in modern web development, programming fundamentals, and real-world software engineering.",
    },
    {
      institution: "Norton University",
      degree: "Bachelor of Computer Science (Fourth Year Student)",
      period: "2024 — Present",
      description:
          "Currently a fourth-year Computer Science undergraduate focusing on software development, web technologies, and user-centered application design.",
    },
    {
      institution: "Australian Centre for Education (ACE)",
      degree: "Creative Thinking and Problem Solving Skills",
      period: "2025",
      description:
          "Completed a specialized course focused on analytical reasoning, structured problem-solving, and innovative approaches to complex challenges.",
    },
    {
      institution: "Australian Centre for Education (ACE)",
      degree: "IELTS Certification",
      period: "2024",
      description:
          "Completed the IELTS examination, demonstrating strong English proficiency in reading, writing, listening, and speaking.",
    },
    {
      institution: "Australian Centre for Education (ACE)",
      degree: "General English Program (GEP)",
      period: "2021 — 2024",
      description:
          "Completed the General English Program, developing strong written and verbal communication skills for professional and technical environments.",
    },
    {
      institution: "Wat Koh High School",
      degree: "High School Diploma (BacII)",
      period: "2019 — 2023",
      description:
          "Completed secondary education and passed the National High School Examination (BacII).",
    },
  ],

  // ----------------------------------------------------------
  // Project filter categories
  // ----------------------------------------------------------
  categories: ["All", "Web"],
} as const;

export type Project = typeof portfolio.projects[number];
export type Education = typeof portfolio.education[number];
