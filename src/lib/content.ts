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

function slugOf(project: ProjectRecord) {
  if (typeof project.slug === 'string') return project.slug;
  return project.slug?.current || '';
}

function galleryItem(source: SanityImage | string, title: string): GalleryItem {
  if (typeof source === 'string') {
    return { src: source, srcLarge: source, alt: title };
  }
  return {
    src: imageUrl(source, 1400),
    srcLarge: imageUrl(source, 2200),
    caption: source.caption,
    alt: source.alt || source.caption || title,
  };
}

function toProjectView(project: ProjectRecord): ProjectView {
  const title = project.title;
  const cover = project.coverImage;
  const gallerySource = project.gallery?.length ? project.gallery : cover ? [cover] : [];
  return {
    title,
    slug: slugOf(project),
    featured: Boolean(project.featured),
    category: project.category || 'Brand Identity',
    year: project.year || '',
    client: project.client,
    coverUrl: imageUrl(cover, 1400),
    summary: project.summary || '',
    gallery: gallerySource.map((item) => galleryItem(item, title)),
    caseStudyHtml: renderPortableText(project.caseStudy),
    liveLink: project.liveLink,
  };
}

function resumeUrl(settings: SiteSettings) {
  if (!settings.resumePdf) return '';
  if (typeof settings.resumePdf === 'string') return settings.resumePdf;
  return settings.resumePdf.asset?.url || '';
}

function experienceList(settings: SiteSettings) {
  const items = (settings.experienceHighlights || []).filter((item) => item?.role || item?.company || item?.period);
  return items.length ? items : fallbackSettings.experienceHighlights;
}

function toSiteView(settings: SiteSettings): SiteView {
  return {
    designerName: settings.designerName || fallbackSettings.designerName,
    roleHeadline: settings.roleHeadline || fallbackSettings.roleHeadline,
    heroTagline: settings.heroTagline || fallbackSettings.heroTagline,
    availableForWork: settings.availableForWork ?? true,
    profilePhotoUrl: imageUrl(settings.profilePhoto || fallbackSettings.profilePhoto, 1200),
    shortBio: settings.shortBio || fallbackSettings.shortBio,
    detailedAboutHtml: renderPortableText(settings.detailedAbout || fallbackSettings.detailedAbout),
    experienceHighlights: experienceList(settings),
    toolsAndSkills: settings.toolsAndSkills?.length ? settings.toolsAndSkills : fallbackSettings.toolsAndSkills,
    resumeUrl: resumeUrl(settings) || resumeUrl(fallbackSettings),
    contactEmail: settings.contactEmail || fallbackSettings.contactEmail,
    location: settings.location || fallbackSettings.location,
    socialLinks: settings.socialLinks?.length ? settings.socialLinks : fallbackSettings.socialLinks,
  };
}

function toServiceView(service: ServiceRecord, index: number): ServiceView {
  return {
    order: service.order ?? index + 1,
    title: service.title,
    shortDescription: service.shortDescription || '',
    deliverables: service.deliverables || [],
    turnaroundTime: service.turnaroundTime,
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
  if (!isConfigured()) return fallbackProjects.map(toProjectView);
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
    if (!data?.length) return fallbackProjects.map(toProjectView);
    return data.map(toProjectView);
  } catch {
    return fallbackProjects.map(toProjectView);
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
  if (!isConfigured()) return fallbackServices.map(toServiceView);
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
    if (!data?.length) return fallbackServices.map(toServiceView);
    return data.map(toServiceView);
  } catch {
    return fallbackServices.map(toServiceView);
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
