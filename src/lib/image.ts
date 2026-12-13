import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImage } from './types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || '97k8uax8';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

const builder = createImageUrlBuilder({ projectId, dataset });

export function imageUrl(source: SanityImage | string | null | undefined, width = 1400) {
  if (!source) return '/images/placeholder.svg';
  if (typeof source === 'string') return source || '/images/placeholder.svg';
  if (typeof source !== 'object') return '/images/placeholder.svg';
  if (source.src) return source.src;
  if (!source.asset || typeof source.asset !== 'object') return '/images/placeholder.svg';
  try {
    return builder.image(source).width(width).auto('format').quality(82).url();
  } catch {
    return source.asset.url || '/images/placeholder.svg';
  }
}
