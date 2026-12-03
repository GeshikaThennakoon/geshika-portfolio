
export const profile = {
  firstName: "Geshika",
  lastName: "Thennakoon",
  title: "Software Engineer",
  location: "Sri Lanka",

  description:
    "Building meaningful digital experiences through clean code, creativity and modern technologies.",

  email: "geshikathennakoon@gmail.com",

  github: "https://github.com/GeshikaThennakoon",

  linkedin:
    "https://www.linkedin.com/in/geshika-thennakoon",

  resume: "/resume.pdf",
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
];



export const projects: Project[] = [
  {
    id: "quadra-leaf",
    number: "01",
    name: "Quadra Leaf",
    category: "AI & Machine Learning",
    type: "Research Project",
    period: "September 2025 – April 2026",
    description:
      "AI-based hydroponic lettuce spoilage detection and shelf-life prediction using a multi-modal deep learning framework.",
    technologies: [
      "Python",
      "TensorFlow",
      "MobileNetV2",
      "Computer Vision",
      "Machine Learning",
    ],
    image: "/images/projects/quadra-leaf.webp",
    accent: "#c5fa45",
    featured: true,
  },
  {
    id: "retail-rush",
    number: "02",
    name: "RetailRush",
    category: "Full-Stack Development",
    type: "Web Application",
    period: "June 2024 – October 2024",
    description:
      "A MERN-stack e-commerce application with customer and admin functionality, product reviews, ratings and filtering.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    image: "/images/projects/retail-rush.webp",
    accent: "#ff9b48",
    featured: false,
  },
  {
    id: "feed-forward",
    number: "03",
    name: "FeedForward",
    category: "Mobile Development",
    type: "Mobile Application",
    period: "February 2024 – May 2024",
    description:
      "A mobile application connecting donors with students requiring meal support, including volunteer coordination and scheduling.",
    technologies: [
      "React Native",
      "Figma",
    ],
    image: "/images/projects/feed-forward.webp",
    accent: "#c5fa45",
    featured: false,
  },

  {
    id: "cloud-food-ordering",
    number: "04",
    name: "Cloud-Native Food Ordering",
    category: "Cloud & Microservices",
    type: "Distributed System",
    period: "",

    description:
      "A cloud-native food ordering and delivery system built using a microservices architecture with independently managed services.",

    highlights: [
      "Independent restaurant and order services",
      "Delivery management",
      "User authentication",
      "Payment handling",
      "RESTful and message-based communication",
      "Docker containerization",
      "Kubernetes deployment support",
      "Separate database handling for services",
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "Docker",
      "Kubernetes",
      "REST APIs",
      "Microservices",
    ],

    image: "/images/projects/cloud-food-ordering.webp",
    accent: "#60a5fa",
    featured: false,
  },

  {
    id: "countries-explorer",
    number: "05",
    name: "REST Countries Explorer",
    category: "Frontend Development",
    type: "Web Application",
    period: "",

    description:
      "An interactive React application for exploring countries worldwide using the REST Countries API, with advanced filtering and responsive design.",

    highlights: [
      "Search by country name",
      "Filter by region and language",
      "Detailed country profiles",
      "User login and registration",
      "Light and dark modes",
      "Favorites using local storage",
      "Responsive mobile-friendly interface",
      "Deployed on Vercel",
    ],

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Vercel",
    ],

    image: "/images/projects/countries-explorer.webp",
    accent: "#2dd4bf",
    featured: false,
  },

  {
    id: "finance-tracker",
    number: "06",
    name: "Personal Finance Tracker",
    category: "Backend Development",
    type: "RESTful API",
    period: "",

    description:
      "A secure RESTful API for managing personal financial records, expenses, budgets and spending analysis.",

    highlights: [
      "Personal financial record management",
      "Expense and budget management",
      "Spending analysis",
      "RESTful CRUD endpoints",
      "Server-side request processing",
      "API testing with Postman",
      "Focus on secure access and data integrity",
    ],

    technologies: [
      "Node.js",
      "Express.js",
      "REST API",
      "Postman",
      "JavaScript",
    ],

    image: "/images/projects/finance-tracker.webp",
    accent: "#eab308",
    featured: false,
  },

];

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  type: string;
  period: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  image: string;
  accent: string;
  featured: boolean;
}


export const about = {
  headline:
    "Driven by curiosity. Inspired by technology.",

  introduction:
    "I'm a motivated and detail-oriented Software Engineer with hands-on experience in software development, backend development, API integration and database management.",

  description:
    "My journey combines professional software engineering, full-stack application development and academic research in artificial intelligence. I enjoy solving technical challenges, collaborating with development teams and building reliable software solutions.",

  passion:
    "I believe in continuous learning, thoughtful engineering and creating technology that makes a meaningful difference.",

  strengths: [
    "Problem Solving",
    "Continuous Learning",
    "Team Collaboration",
    "Adaptability",
    "Clean Code",
    "Attention to Detail",
  ],
};

export const experience = [
  {
    id: "iiml",
    company: "IIML (Pvt) Ltd",
    role: "Trainee Software Engineer",
    period: "October 2025 – Present",
    current: true,
    color: "#c5fa45",

    description:
      "Contributing to enterprise software development, system integrations and business application enhancements.",

    responsibilities: [
      "Developing and maintaining web application features using Python, MERN Stack and Spring Boot.",
      "Building responsive interfaces using React, JavaScript, HTML and CSS.",
      "Assisting in the development of RESTful APIs and backend services.",
      "Managing application data using MongoDB and implementing CRUD operations.",
      "Integrating frontend components with backend services.",
      "Identifying software bugs, debugging issues and optimizing existing features.",
      "Refactoring code to improve maintainability and application performance.",
      "Participating in Agile development activities, requirement analysis and technical discussions.",
    ],

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "Python",
      "Spring Boot",
      "MongoDB",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "realpos",
    company: "RealPOS (Pvt) Ltd",
    role: "Intern Web Developer",
    period: "September 2024 – March 2025",
    current: false,
    color: "#ff9b48",

    description:
      "Completed a six-month internship focused on full-stack web development, responsive interfaces and database operations.",

    responsibilities: [
      "Developed and maintained web applications using PHP, HTML, CSS, JavaScript and Bootstrap.",
      "Implemented responsive interfaces for desktop and mobile devices.",
      "Developed SQL queries and CRUD operations using MySQL.",
      "Implemented server-side functionality and integrated frontend components with backend processes.",
      "Performed client-side and server-side data validation.",
    ],

    technologies: [
      "PHP",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
      "MySQL",
      "SQL",
    ],
  },
];

export const education = [
  {
    id: "sliit",
    institution:
      "Sri Lanka Institute of Information Technology",

    shortName: "SLIIT",

    qualification:
      "BSc (Hons) in Information Technology",

    specialization: "Software Engineering",

    period: "2022 – 2026",

    description:
      "Academic studies in software engineering, full-stack development, databases and artificial intelligence research.",

    color: "#c5fa45",
  },
  {
    id: "taxila",
    institution: "Taxila Central College, Horana",

    shortName: "Taxila Central College",

    qualification: "GCE Advanced Level",

    specialization: "Physical Science Stream",

    period: "2020",

    description:
      "Physical Science education providing a foundation in analytical thinking and problem-solving.",

    color: "#ff9b48",
  },
];

