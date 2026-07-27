export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  iconName: string;
  category: 'languages' | 'frameworks' | 'databases' | 'tools';
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDetails?: string[];
  techStack: string[];
  category: 'all' | 'fullstack' | 'spring' | 'react' | 'blockchain';
  githubUrl: string;
  liveDemoUrl?: string;
  highlights: string[];
  imagePlaceholderGradient: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location?: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  issueDate?: string;
  credentialUrl?: string;
  skills: string[];
  icon: string;
}
