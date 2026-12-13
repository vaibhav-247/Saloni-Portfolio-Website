export interface SanityImage {
  _type?: string;
  asset?: { _ref?: string; _type?: string; url?: string };
  hotspot?: unknown;
  crop?: unknown;
  caption?: string;
  alt?: string;
  src?: string;
}

export interface PortableSpan {
  _type?: string;
  _key?: string;
  text?: string;
  marks?: string[];
}

export interface PortableMarkDef {
  _key: string;
  _type: string;
  href?: string;
}

export interface PortableBlock {
  _type?: string;
  _key?: string;
  style?: string;
  listItem?: string;
  markDefs?: PortableMarkDef[];
  children?: PortableSpan[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteSettings {
  designerName: string;
  roleHeadline: string;
  heroTagline: string;
  availableForWork: boolean;
  profilePhoto?: SanityImage | string | null;
  shortBio: string;
  detailedAbout: PortableBlock[] | string;
  experienceHighlights: ExperienceItem[];
  toolsAndSkills: string[];
  resumePdf?: { asset?: { url?: string } } | string | null;
  contactEmail: string;
  location: string;
  socialLinks: SocialLink[];
}

export interface ProjectRecord {
  _id?: string;
  title: string;
  slug: string | { current?: string };
  featured?: boolean;
  category?: string;
  year?: string;
  client?: string;
  coverImage?: SanityImage | string;
  summary?: string;
  gallery?: Array<SanityImage | string>;
  caseStudy?: PortableBlock[] | string;
  liveLink?: string;
}

export interface ServiceRecord {
  order?: number;
  title: string;
  shortDescription?: string;
  deliverables?: string[];
  turnaroundTime?: string;
}

export interface GalleryItem {
  src: string;
  srcLarge: string;
  caption?: string;
  alt: string;
}

export interface ProjectView {
  title: string;
  slug: string;
  featured: boolean;
  category: string;
  year: string;
  client?: string;
  coverUrl: string;
  summary: string;
  gallery: GalleryItem[];
  caseStudyHtml: string;
  liveLink?: string;
}

export interface SiteView {
  designerName: string;
  roleHeadline: string;
  heroTagline: string;
  availableForWork: boolean;
  profilePhotoUrl: string;
  shortBio: string;
  detailedAboutHtml: string;
  experienceHighlights: ExperienceItem[];
  toolsAndSkills: string[];
  resumeUrl: string;
  contactEmail: string;
  location: string;
  socialLinks: SocialLink[];
}

export interface ServiceView {
  order: number;
  title: string;
  shortDescription: string;
  deliverables: string[];
  turnaroundTime?: string;
}
