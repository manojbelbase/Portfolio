export type WorkCategory = "personal" | "client" | "company" | "experiment";

export interface WorkItem {
  title: string;
  note: string;
  description: string;
  category: WorkCategory;
  featured?: boolean;
  attribution?: string;
  highlights?: string[];
  stack?: string[];
  href?: string;
  image?: string;
  logo?: string;
}

export interface NpmPackage {
  name: string;
  href: string;
  description: string;
}

export interface VsCodeExtension {
  name: string;
  /** Marketplace item id, e.g. "Publisher.extension". */
  id: string;
  href: string;
  /** Optional Open VSX listing (Cursor, Windsurf, VSCodium, etc.). */
  openVsxHref?: string;
  description: string;
}

export interface ExperienceProject {
  name: string;
  logo: string;
  href?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  href?: string;
  logo?: string;
  description: string;
  projectsPrefix?: string;
  projects?: ExperienceProject[];
  continuation?: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  href?: string;
}

export interface WritingItem {
  title: string;
  meta: string;
  href: string;
}

export interface TechStackGroup {
  label: string;
  items: string[];
}
