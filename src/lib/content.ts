import { sanityClient } from 'sanity:client';
import { fallbackProjects, fallbackServices, fallbackSettings } from './fallback';
import { imageUrl } from './image';
import { renderPortableText } from './portableText';
import type {
  GalleryItem,
  ProjectRecord,
  ProjectView,
  SanityImage,
  ServiceRecord,
  ServiceView,
  SiteSettings,
  SiteView,
} from './types';

function isConfigured() {
  const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || '97k8uax8';
  return Boolean(projectId);
}

function text(value: unknown, fallback = '') {
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function slugOf(project: ProjectRecord) {
  if (!project || typeof project !== 'object') return '';
  if (typeof project.slug === 'string') return project.slug.trim();
  return text(project.slug?.current);
}

function galleryItem(source: SanityImage | string, title: string): GalleryItem {
  if (typeof source === 'string') {
    return { src: source, srcLarge: source, alt: title };
  }
  if (!source || typeof source !== 'object') {
    return { src: '/images/placeholder.svg', srcLarge: '/images/placeholder.svg', alt: title };
  }
  return {
    src: imageUrl(source, 1400),
    srcLarge: imageUrl(source, 2200),
    caption: text(source.caption),
    alt: text(source.alt) || text(source.caption) || title,
  };
}

function toProjectView(project: ProjectRecord): ProjectView | null {
  const title = text(project?.title);
  const slug = slugOf(project);
  if (!title || !slug) return null;
  const cover = project.coverImage;
  const gallerySource = Array.isArray(project.gallery) && project.gallery.length ? project.gallery : cover ? [cover] : [];
  return {
    title,
    slug,
    featured: Boolean(project.featured),
    category: text(project.category, 'Brand Identity'),
    year: text(project.year),
    client: text(project.client),
    coverUrl: imageUrl(cover, 1400),
    summary: text(project.summary),
    gallery: gallerySource.filter(Boolean).map((item) => galleryItem(item, title)),
    caseStudyHtml: renderPortableText(project.caseStudy),
    liveLink: text(project.liveLink),
  };
}

function resumeUrl(settings: SiteSettings) {
  if (!settings.resumePdf) return '';
  if (typeof settings.resumePdf === 'string') return settings.resumePdf;
  return settings.resumePdf.asset?.url || '';
}

function experienceList(settings: SiteSettings) {
  const items = (Array.isArray(settings.experienceHighlights) ? settings.experienceHighlights : []).flatMap((item) => {
    const role = text(item?.role);
    const company = text(item?.company);
    const period = text(item?.period);
    if (!role && !company && !period) return [];
    return [{ role, company, period }];
  });
  return items.length ? items : fallbackSettings.experienceHighlights;
}

function skillList(settings: SiteSettings) {
  const skills = (Array.isArray(settings.toolsAndSkills) ? settings.toolsAndSkills : []).filter(
    (skill) => typeof skill === 'string' && skill.trim(),
  );
  return skills.length ? skills.map((skill) => skill.trim()) : fallbackSettings.toolsAndSkills;
}

function socialList(settings: SiteSettings) {
  const links = (Array.isArray(settings.socialLinks) ? settings.socialLinks : []).flatMap((link) => {
    const platform = text(link?.platform);
    const url = text(link?.url);
    if (!platform || !url) return [];
    return [{ platform, url }];
  });
  return links.length ? links : fallbackSettings.socialLinks;
}

function toSiteView(settings: SiteSettings): SiteView {
  const aboutHtml = renderPortableText(settings.detailedAbout);
  return {
    designerName: text(settings.designerName, fallbackSettings.designerName),
    roleHeadline: text(settings.roleHeadline, fallbackSettings.roleHeadline),
    heroTagline: text(settings.heroTagline, fallbackSettings.heroTagline),
    availableForWork: typeof settings.availableForWork === 'boolean' ? settings.availableForWork : true,
    profilePhotoUrl: imageUrl(settings.profilePhoto || fallbackSettings.profilePhoto, 1200),
    shortBio: text(settings.shortBio, fallbackSettings.shortBio),
    detailedAboutHtml: aboutHtml || renderPortableText(fallbackSettings.detailedAbout),
    experienceHighlights: experienceList(settings),
    toolsAndSkills: skillList(settings),
    resumeUrl: resumeUrl(settings) || resumeUrl(fallbackSettings),
    contactEmail: text(settings.contactEmail, fallbackSettings.contactEmail),
    location: text(settings.location, fallbackSettings.location),
    socialLinks: socialList(settings),
  };
}

function toServiceView(service: ServiceRecord, index: number): ServiceView | null {
  const title = text(service?.title);
  if (!title) return null;
  const deliverables = (Array.isArray(service.deliverables) ? service.deliverables : []).filter(
    (item) => typeof item === 'string' && item.trim(),
  );
  return {
    order: typeof service.order === 'number' ? service.order : index + 1,
    title,
    shortDescription: text(service.shortDescription),
    deliverables,
    turnaroundTime: text(service.turnaroundTime),
  };
}

export async function getSiteSettings(): Promise<SiteView> {
  if (!isConfigured()) return toSiteView(fallbackSettings);
  try {
    const data = await sanityClient.fetch<SiteSettings | null>(`*[_type == "siteSettings"][0]{
      designerName,
      roleHeadline,
      heroTagline,
      availableForWork,
      profilePhoto,
      shortBio,
      detailedAbout,
      experienceHighlights,
      toolsAndSkills,
      resumePdf { asset-> { url } },
      contactEmail,
      location,
      socialLinks
    }`);
    if (!data) return toSiteView(fallbackSettings);
    return toSiteView({ ...fallbackSettings, ...data });
  } catch {
    return toSiteView(fallbackSettings);
  }
}

export async function getProjects(): Promise<ProjectView[]> {
  if (!isConfigured()) return fallbackProjects.flatMap((project) => toProjectView(project) || []);
  try {
    const data = await sanityClient.fetch<ProjectRecord[]>(`*[_type == "project" && defined(slug.current)] | order(year desc, title asc) {
      _id,
      title,
      slug,
      featured,
      category,
      year,
      client,
      coverImage,
      summary,
      gallery,
      caseStudy,
      liveLink
    }`);
    if (!Array.isArray(data) || !data.length) return fallbackProjects.flatMap((project) => toProjectView(project) || []);
    const projects = data.flatMap((project) => {
      try {
        const view = toProjectView(project);
        return view ? [view] : [];
      } catch {
        return [];
      }
    });
    return projects.length ? projects : fallbackProjects.flatMap((project) => toProjectView(project) || []);
  } catch {
    return fallbackProjects.flatMap((project) => toProjectView(project) || []);
  }
}

export async function getFeaturedProjects(): Promise<ProjectView[]> {
  const projects = await getProjects();
  const featured = projects.filter((project) => project.featured);
  return featured.length ? featured : projects.slice(0, 5);
}

export async function getProjectBySlug(slug: string): Promise<ProjectView | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}

export async function getNextProject(slug: string): Promise<ProjectView | undefined> {
  const projects = await getProjects();
  if (!projects.length) return undefined;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
}

export async function getServices(): Promise<ServiceView[]> {
  if (!isConfigured()) return fallbackServices.flatMap((service, index) => toServiceView(service, index) || []);
  try {
    const data = await sanityClient.fetch<ServiceRecord[]>(
      `*[_type == "service"] | order(order asc, title asc) {
        order,
        title,
        shortDescription,
        deliverables,
        turnaroundTime
      }`,
    );
    if (!Array.isArray(data) || !data.length) return fallbackServices.flatMap((service, index) => toServiceView(service, index) || []);
    const services = data.flatMap((service, index) => {
      try {
        const view = toServiceView(service, index);
        return view ? [view] : [];
      } catch {
        return [];
      }
    });
    return services.length ? services : fallbackServices.flatMap((service, index) => toServiceView(service, index) || []);
  } catch {
    return fallbackServices.flatMap((service, index) => toServiceView(service, index) || []);
  }
}

export const categories = [
  'All',
  'Brand Identity',
  'Packaging',
  'Editorial & Print',
  'Social & Campaign',
  'UI & Digital',
];
