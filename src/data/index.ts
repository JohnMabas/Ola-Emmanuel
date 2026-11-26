import type { Project, Experience, Education, SkillCategory } from "@/types";

export const siteConfig = {
  name: "Ola Emmanuel Gomise",
  title: "Full-Stack Web Developer & Digital Professional",
  description:
    "I build functional digital experiences and database-driven web applications that solve real-world problems. I combine technical skills, creativity and problem-solving to transform ideas into practical solutions.",
  about: `I am a Computer Science graduate with practical experience in web development, website management and digital solutions.

I have developed web applications including a motorcycle booking platform, an election monitoring system and an AI-powered plant disease detection application.

My experience also includes managing WordPress websites, SEO optimization, content management and website maintenance.

I am passionate about continuous learning and using technology to create useful solutions.`,
  location: "Jos, Nigeria",
  email: "egommise@gmail.com",
  phone: "+234 814 827 7893",
  linkedin: "https://www.linkedin.com/in/emmanuel-ola-576288175/",
  cv: "/documents/ola-emmanuel-gomise-cv.pdf",
};

export const projects: Project[] = [
  {
    id: "loadnaija-com-ng",
    title: "Loadnaija (.com.ng)",
    category: "Web App",
    technologies: ["WordPress", "SEO", "PHP", "MySQL"],
    description:
      "A high-traffic Nigerian news and information platform covering general news, jobs, crypto, education, mobile phones and finance. Managed content, SEO and site performance.",
    features: [
      "Multi-category news publishing",
      "Job listings",
      "Crypto & finance updates",
      "School & education news",
      "SEO optimization",
      "Mobile-responsive design",
    ],
    image: "https://loadnaija.com.ng/wp-content/uploads/2025/09/cropped-loadnaijang-logo.png",
    liveUrl: "https://loadnaija.com.ng",
  },
  {
    id: "loadnaija-com",
    title: "Loadnaija (.com)",
    category: "Web App",
    technologies: ["WordPress", "SEO", "PHP", "MySQL"],
    description:
      "The international domain of Loadnaija — a Nigerian digital media platform delivering news, job listings, crypto updates and educational resources to a wide audience.",
    features: [
      "News aggregation",
      "Job board",
      "Cryptocurrency coverage",
      "Education & NYSC updates",
      "Content management",
      "SEO & performance tuning",
    ],
    image: "https://loadnaija.com.ng/wp-content/uploads/2026/01/cropped-Screenshot_20260130-085049-removebg-preview.png",
    liveUrl: "https://loadnaija.com",
  },
  {
    id: "motorcycle-booking",
    title: "Motorcycle Booking System",
    category: "Web App",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    description:
      "A web-based motorcycle booking system connecting students with approved riders.",
    features: [
      "User authentication",
      "Ride booking",
      "Rider approval system",
      "Booking management",
      "Admin dashboard",
      "Responsive interface",
    ],
  },
  {
    id: "election-situation-room",
    title: "Election Situation Room",
    category: "Web App",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    description:
      "A web application developed to support election monitoring and reporting.",
    features: [
      "Observer management",
      "Incident reporting",
      "Result collation",
      "Dashboard analytics",
      "User management",
    ],
  },
  {
    id: "plant-disease-detection",
    title: "Plant Disease Detection",
    category: "AI / ML",
    technologies: ["Python", "Flask", "TensorFlow", "MySQL"],
    description:
      "An AI-powered web application that predicts plant diseases from uploaded leaf images using machine learning.",
    features: [
      "Image upload & processing",
      "ML-based disease prediction",
      "TensorFlow model integration",
      "Disease information display",
      "Farmer-friendly interface",
    ],
  },
];

export const experience: Experience[] = [
  {
    title: "Web Developer / Digital Manager",
    company: "Loadnaija Media",
    location: "Nigeria",
    duration: "2020 – 2024",
    responsibilities: [
      "Managed and maintained a high-traffic WordPress website.",
      "Improved website visibility through SEO optimization.",
      "Published and optimized hundreds of articles for search engines.",
      "Performed routine maintenance, backups and troubleshooting to ensure website reliability.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "B.Sc. Computer Science",
    institution: "Plateau State University, Bokkos",
    duration: "2020 – 2025",
    result: "Second Class Upper (2:1)",
  },
  {
    degree: "National Diploma in Computer Science",
    institution: "Plateau State Polytechnic",
    duration: "2016 – 2018",
    result: "Lower Division",
  },
  {
    degree: "NECO",
    institution: "Sacred Heart Private School",
    duration: "2009 – 2015",
  },
  {
    degree: "First School Leaving Certificate",
    institution: "L.E.A. Barkin Acha",
    duration: "2003 – 2009",
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["PHP", "JavaScript", "Python", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks & Technologies",
    skills: ["Bootstrap", "WordPress", "REST API Integration", "Flask", "Responsive Web Design"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "SQL"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "XAMPP", "Visual Studio Code", "Microsoft Office Suite"],
  },
  {
    category: "Digital Skills",
    skills: ["SEO", "Content Management", "Website Administration", "Social Media Management", "Email Marketing", "PPC"],
  },
];

export const achievements = [
  "Built three production-ready web applications using PHP and MySQL.",
  "Developed an AI-powered plant disease detection system using TensorFlow and Flask.",
  "Designed an election monitoring system for real-time incident reporting.",
  "Improved website search visibility through SEO best practices.",
];

export const certifications = [
  {
    title: "Software Development Internship",
    issuer: "NHUB Nigeria",
  },
  {
    title: "Software Development Internship",
    issuer: "Bluehouse Technologies",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#process", label: "Process" },
  { href: "#skills", label: "Skills" },
  { href: "#faqs", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];
