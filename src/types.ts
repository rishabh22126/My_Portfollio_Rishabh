
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  tech: string[];
  github?: string;
  image: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  details: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  details: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}
