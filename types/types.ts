export interface Project {
  _id?: string;
  title: string;
  slug: string;
  description: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  order: number;
}

export interface Profile {
  _id?: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  email?: string;
  socials?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
  cvUrl?: string;
}