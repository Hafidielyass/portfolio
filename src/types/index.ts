export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  screenshots: string[];
  github: string;
  live: string;
  tags: string[];
  functionalities: string[];
  techStack: string[];
  role: string;
  year: string;
  device?: "desktop" | "mobile";
}

export interface TechIcon {
  name: string;
  icon: string;
}
