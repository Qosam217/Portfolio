export type SectionId = 'summary' | 'experience' | 'projects' | 'education';

export interface SectionMeta {
  id: SectionId;
  indexLabel: string;
  label: string;
  ariaLabel: string;
}

export interface Profile {
  name: string;
  title: string;
  statement: string;
  portraitPath?: string;
  portraitAlt: string;
  resumePath?: string;
  resumeDownloadFilename: string;
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  startDate: string;
  endDate?: string;
  description: string;
  contributions: string[];
  technologies?: string[];
  isPlaceholder?: boolean;
}

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  purpose: string;
  features: string[];
  technologies: string[];
  thumbnailPath?: string;
  videoPath?: string;
  repositoryVisibility: 'public' | 'private' | 'none';
  repositoryUrl?: string;
  liveUrl?: string;
  status?: 'completed' | 'in-progress';
  isPlaceholder?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  program: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  emphasis?: 'primary' | 'secondary';
  isPlaceholder?: boolean;
}

export interface ContactLinks {
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  copyrightOwner: string;
  closingStatement?: string;
}
