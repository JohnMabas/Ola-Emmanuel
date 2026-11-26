export interface Project {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  features: string[];
  image?: string;
  liveUrl?: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  result?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface NavLink {
  href: string;
  label: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href: string;
}
