import { FileText, Github, Linkedin } from 'lucide-react';

export const personal = {
  name: "Adnan Shaikh",
  title: "MS Business Analytics Candidate",
  email: "adnanmdshaikh1234@gmail.com",
  phone: "215-391-3364",
  location: "Philadelphia, PA 19121",
  linkedin: "linkedin.com/in/adnan-shaikh1020",
  github: "github.com",
  roles: ["Business Analyst", "Data Analyst", "Process Improvement"]
};

export const navItems = [
  { id: 'home', label: 'HOME', path: '/' },
  { id: 'about', label: 'ABOUT', path: '/' },
  { id: 'portfolio', label: 'PORTFOLIO', path: '/' },
  { id: 'experience', label: 'EXPERIENCE', path: '/' },
  { id: 'education', label: 'EDUCATION', path: '/' },
  { id: 'contact', label: 'CONTACT', path: '/' },
];

export const aboutData = {
  text: "Hi, I'm Adnan. A Master of Science in Business Analytics student at Temple University and an aspiring Data Analyst. I am an ambitious professional with a learner mindset and a strong foundation in translating complex public and business data into actionable safety and operational insights.\n\nOutside work, I am passionate about understanding human behavior and decision-making processes. From what I have experienced, I believe in being accepting and open to new experiences, as each carries a uniqueness that one can truly embrace.",
  images: [
    { src: "https://placehold.co/300x400/2c80e1/ffffff?text=Travel", caption: "Traveling" },
    { src: "https://placehold.co/300x400/3d7a5a/ffffff?text=Data", caption: "Data Vis" },
    { src: "https://placehold.co/300x400/191919/ffffff?text=Nature", caption: "Nature" },
    { src: "https://placehold.co/300x400/5b96e3/ffffff?text=Photography", caption: "Photography" }
  ]
};

export const portfolioCategories = [
  {
    id: "data-analytics",
    title: "DATA ANALYTICS & DASHBOARDING",
    image: "https://placehold.co/500x400/f4f7f6/191919?text=Analytics+Illustration"
  },
  {
    id: "business-analysis",
    title: "BUSINESS ANALYSIS & STRATEGY",
    image: "https://placehold.co/500x400/f4f7f6/191919?text=Strategy+Illustration"
  }
];

export const projects = [
  {
    id: "retail-sales",
    category: "data-analytics",
    title: "Retail Sales Data Analysis",
    type: "SQL (PostgreSQL)",
    image: "https://placehold.co/600x400/191919/ffffff?text=Retail+Analysis",
    problem: "Need to clean retail transaction data and identify top customers, best-selling months, and peak hours.",
    process: [
      "Cleaned retail transaction data by identifying and removing null records to ensure data accuracy",
      "Analyzed 1000+ transactions, using Window Functions to identify top 5 customers and best-selling months",
      "Categorized sales into shifts using CASE statements, identifying peak hours and top product category"
    ],
    skills: ["SQL", "Data Cleaning", "Window Functions", "PostgreSQL", "Data Analysis"]
  },
  {
    id: "nyc-traffic",
    category: "data-analytics",
    title: "NYC Traffic Collision Analysis Dashboard",
    type: "Tableau",
    image: "https://placehold.co/600x400/191919/ffffff?text=Traffic+Dashboard",
    problem: "Complex public data of 19,000+ NYC crash records needed to be translated into actionable safety insights.",
    process: [
      "Analyzed 19,000+ NYC crash records (2022–2023) to identify driver inattention as the leading cause",
      "Modeled time-of-day analysis and visualized collision trends, revealing a rush hour spike between 4-7 PM",
      "Developed an interactive dashboard translating complex public data into actionable safety insights"
    ],
    skills: ["Tableau", "Dashboard Design", "Data Visualization", "Trend Analysis"]
  },
  {
    id: "happiness-index",
    category: "business-analysis",
    title: "Happiness Index Analysis",
    type: "Regression Analysis",
    image: "https://placehold.co/600x400/191919/ffffff?text=Regression+Analysis",
    problem: "Understand the predictors of happiness among social media users.",
    process: [
      "Cleaned and analyzed survey data from 500 social media users",
      "Utilized correlation and regression modeling",
      "Identified stress, sleep quality, and screen time as key predictors explaining 64% of variation in Happiness Index"
    ],
    skills: ["Regression Analysis", "Correlation", "Statistical Analysis", "Data Cleaning"]
  }
];

export const experience = [
  {
    role: "Business Development Executive",
    company: "OVERSEAS CONNEXTIONS",
    location: "Gandhinagar, India",
    date: "December 2024 – May 2025",
    bullets: [
      "Built and managed relationships with 20+ clients through personalized support, reducing churn by over 30%",
      "Achieved a 20% increase in qualified B2B inquiries via targeted LinkedIn, email, and direct calls",
      "Analyzed client interaction data to develop targeted marketing campaigns, boosting inbound inquiries by 40%"
    ]
  },
  {
    role: "Customer Service Executive",
    company: "ESMSYS",
    location: "Ahmedabad, India",
    date: "May 2023 – January 2024",
    bullets: [
      "Resolved 100+ customer queries daily with a 95% success rate using active listening and tailored solutions",
      "Reduced average query handling time by 30% through efficient use of CRM and backend coordination",
      "Evaluated customer interactions to personalize responses, boosting customer retention by 15%"
    ]
  }
];

export const education = [
  {
    degree: "Master of Science, Business Analytics",
    school: "TEMPLE UNIVERSITY, Fox School of Business",
    location: "Philadelphia, PA",
    date: "Expected Dec 2026",
    bullets: [
      "Recipient of Dean's Merit Scholarship for academic excellence",
      "Coursework: Quantitative Methods, Data Visualization, Statistical Learning, Decision Models"
    ]
  },
  {
    degree: "Bachelor of Commerce",
    school: "GUJARAT UNIVERSITY, Som-Lalit College of Commerce",
    location: "Gujarat, India",
    date: "April 2024",
    bullets: [
      "GPA: 3.6/4",
    ]
  }
];

export const achievements = [
  {
    title: "Dean's Merit Scholarship",
    subtitle: "Temple University",
    description: "Recipient of Dean's Merit Scholarship for academic excellence during the Master of Science in Business Analytics program.",
    color: "blue"
  },
  {
    title: "First Class Distinction",
    subtitle: "Gujarat University",
    description: "Graduated with First Class Distinction (equivalent to top-tier academic standing) during Bachelor of Commerce.",
    color: "red"
  }
];
