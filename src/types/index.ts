export type SkillLevel = 'HANDS-ON' | 'WORKING KNOWLEDGE' | 'LEARNING' | 'EXPLORED';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  note?: string;
  icon?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: SkillItem[];
}

export interface Profile {
  name: string;
  handle: string;
  title: string;
  eyebrow: string;
  education: string;
  institution: string;
  location: string;
  bio: string[];
  interests: string[];
  status: string;
  email: string;
  github: string;
  githubAccount2: string;
  linkedin: string;
  resumeUrl: string;
  portraitUrl: string;
}
