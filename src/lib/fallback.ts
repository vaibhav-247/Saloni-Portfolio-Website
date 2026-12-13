import { paragraphs } from './portableText';
import type { ProjectRecord, ServiceRecord, SiteSettings } from './types';

export const fallbackSettings: SiteSettings = {
  designerName: 'Saloni Muttha',
  roleHeadline: 'Senior Graphic Designer',
  heroTagline: 'Crafting bold visual identities, brand systems, and tactile graphic experiences.',
  availableForWork: true,
  profilePhoto: '/images/profile.svg',
  shortBio:
    'Senior graphic designer shaping brand identities, packaging, and editorial systems for culture-led companies.',
  detailedAbout: paragraphs([
    'I am Saloni Muttha, a senior graphic designer working across brand identity, packaging, and print. My practice sits between precise systems and tactile craft: type that holds a room, color that feels material, and layouts that give a brand a recognizable rhythm.',
    'Over the last eight years I have partnered with founders, cultural institutions, and growing product teams to build identities that stay useful after launch. I care about the quiet details — paper stock, kerning, the way a label meets a shelf — because those details are what people remember.',
    'I work from Pune with clients across India and abroad. When a project needs a full visual system, I stay close from first sketches through production files, so the idea and the finished object remain the same thing.',
  ]),
  experienceHighlights: [
    { role: 'Senior Graphic Designer', company: 'Independent Studio', period: '2022 — Present' },
    { role: 'Graphic Designer', company: 'North & Form', period: '2019 — 2022' },
    { role: 'Junior Designer', company: 'Atelier Press', period: '2017 — 2019' },
  ],
  toolsAndSkills: [
    'Adobe Illustrator',
    'Photoshop',
    'InDesign',
    'Figma',
    'After Effects',
    'Brand Systems',
    'Typography',
    'Packaging',
    'Art Direction',
  ],
  resumePdf: '/saloni-muttha-resume.pdf',
  contactEmail: 'saloni.muttha@email.com',
  location: 'Pune, India',
  socialLinks: [
    { platform: 'Behance', url: 'https://www.behance.net' },
    { platform: 'Dribbble', url: 'https://dribbble.com' },
    { platform: 'Instagram', url: 'https://www.instagram.com' },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com' },
    { platform: 'X', url: 'https://x.com' },
  ],
};

export const fallbackProjects: ProjectRecord[] = [
  {
    title: 'Aether Botanica',
    slug: 'aether-botanica',
    featured: true,
    category: 'Brand Identity',
    year: '2025',
    client: 'Aether Botanica',
    coverImage: '/images/projects/aether-botanica.svg',
    summary: 'A botanical skincare identity built around quiet luxury, leaf geometry, and warm metallic type.',
    gallery: [
      '/images/projects/aether-botanica.svg',
      '/images/projects/aether-botanica-2.svg',
      '/images/projects/aether-botanica-3.svg',
    ],
    caseStudy: paragraphs([
      'Aether Botanica needed an identity that felt clinical enough for skincare and warm enough for a ritual. The system pairs a custom wordmark with a leaf-derived monogram and a restrained palette of forest, bone, and antique gold.',
      'Applications include cartons, tissue wraps, and a small editorial booklet that explains each formula without visual noise.',
    ]),
  },
  {
    title: 'Northline Coffee',
    slug: 'northline-coffee',
    featured: true,
    category: 'Packaging',
    year: '2025',
    client: 'Northline Roasters',
    coverImage: '/images/projects/northline-coffee.svg',
    summary: 'A packaging system for single-origin coffee, with origin bands, roast marks, and shelf-ready color coding.',
    gallery: [
      '/images/projects/northline-coffee.svg',
      '/images/projects/northline-coffee-2.svg',
      '/images/projects/northline-coffee-3.svg',
    ],
    caseStudy: paragraphs([
      'Northline wanted bags that could sit together as a family while still telling each origin apart at a glance. Color bands, roast marks, and a sturdy grotesque wordmark do that work.',
      'The system covers retail bags, sample tins, and a wholesale carton stamp.',
    ]),
  },
  {
    title: 'Monograph No. 12',
    slug: 'monograph-no-12',
    featured: true,
    category: 'Editorial & Print',
    year: '2024',
    client: 'Monograph Press',
    coverImage: '/images/projects/monograph-12.svg',
    summary: 'An architecture journal with generous margins, a strict grid, and a single vermilion accent.',
    gallery: [
      '/images/projects/monograph-12.svg',
      '/images/projects/monograph-12-2.svg',
      '/images/projects/monograph-12-3.svg',
    ],
    caseStudy: paragraphs([
      'Issue 12 documents adaptive reuse projects. The layout keeps photography large and captions quiet, with a vermilion rule used only for section openings.',
    ]),
  },
  {
    title: 'Lumen Festival',
    slug: 'lumen-festival',
    featured: true,
    category: 'Social & Campaign',
    year: '2024',
    client: 'Lumen Arts',
    coverImage: '/images/projects/lumen-festival.svg',
    summary: 'A night-festival campaign of posters, stories, and motion frames built from light trails and condensed type.',
    gallery: [
      '/images/projects/lumen-festival.svg',
      '/images/projects/lumen-festival-2.svg',
      '/images/projects/lumen-festival-3.svg',
    ],
    caseStudy: paragraphs([
      'The campaign needed to work as a street poster and as a vertical story. A modular type lockup and light-trail graphics scale across both formats.',
    ]),
  },
  {
    title: 'Kite Studio',
    slug: 'kite-studio',
    featured: true,
    category: 'UI & Digital',
    year: '2025',
    client: 'Kite Studio',
    coverImage: '/images/projects/kite-studio.svg',
    summary: 'A digital identity and interface language for an independent design studio site.',
    gallery: [
      '/images/projects/kite-studio.svg',
      '/images/projects/kite-studio-2.svg',
      '/images/projects/kite-studio-3.svg',
    ],
    caseStudy: paragraphs([
      'Kite Studio needed a site that felt like a portfolio and a working tool. The visual system uses a cool gray field, sharp rules, and a lime highlight for interaction.',
    ]),
  },
  {
    title: 'Saffron & Stem',
    slug: 'saffron-and-stem',
    featured: false,
    category: 'Brand Identity',
    year: '2024',
    client: 'Saffron & Stem',
    coverImage: '/images/projects/saffron-stem.svg',
    summary: 'A restaurant identity with saffron fields, ink linework, and menus designed for evening service.',
    gallery: ['/images/projects/saffron-stem.svg', '/images/projects/saffron-stem-2.svg'],
    caseStudy: paragraphs([
      'The identity draws from botanical illustration and contemporary dining rooms. Menus, coasters, and window vinyl share one line weight and a saffron accent.',
    ]),
  },
  {
    title: 'Mira Ceramics',
    slug: 'mira-ceramics',
    featured: false,
    category: 'Packaging',
    year: '2023',
    client: 'Mira Ceramics',
    coverImage: '/images/projects/mira-ceramics.svg',
    summary: 'Uncoated packaging for handmade tableware, stamped with a quiet mark and clay-toned labels.',
    gallery: ['/images/projects/mira-ceramics.svg', '/images/projects/mira-ceramics-2.svg'],
    caseStudy: paragraphs([
      'Each box is designed to feel like part of the object inside. Labels use a clay palette and a small maker stamp.',
    ]),
  },
  {
    title: 'Field Notes Quarterly',
    slug: 'field-notes-quarterly',
    featured: false,
    category: 'Editorial & Print',
    year: '2023',
    client: 'Field Notes',
    coverImage: '/images/projects/field-notes.svg',
    summary: 'A travel journal series with olive covers, map fragments, and long-form reading layouts.',
    gallery: ['/images/projects/field-notes.svg', '/images/projects/field-notes-2.svg'],
    caseStudy: paragraphs([
      'The quarterly is built for slow reading. Olive covers, map fragments, and a two-column text measure keep each issue calm and collectible.',
    ]),
  },
  {
    title: 'Pulse Athletics',
    slug: 'pulse-athletics',
    featured: false,
    category: 'Social & Campaign',
    year: '2025',
    client: 'Pulse Athletics',
    coverImage: '/images/projects/pulse-athletics.svg',
    summary: 'A performance apparel campaign with cropped photography, lime graphics, and kinetic headlines.',
    gallery: ['/images/projects/pulse-athletics.svg', '/images/projects/pulse-athletics-2.svg'],
    caseStudy: paragraphs([
      'The campaign system uses cropped motion, lime graphic bars, and short headlines that hold up in feed and on retail screens.',
    ]),
  },
  {
    title: 'Harbor Bank',
    slug: 'harbor-bank',
    featured: false,
    category: 'UI & Digital',
    year: '2024',
    client: 'Harbor Bank',
    coverImage: '/images/projects/harbor-bank.svg',
    summary: 'Marketing visuals and interface graphics for a calm, trustworthy digital banking launch.',
    gallery: ['/images/projects/harbor-bank.svg', '/images/projects/harbor-bank-2.svg'],
    caseStudy: paragraphs([
      'Harbor needed financial graphics that felt human. Soft navy fields, clear numerals, and a cyan accent keep the product marketing readable.',
    ]),
  },
];

export const fallbackServices: ServiceRecord[] = [
  {
    order: 1,
    title: 'Brand Identity & Visual Systems',
    shortDescription:
      'Complete identity systems for companies that need a clear voice, a durable mark, and guidelines teams can actually use.',
    deliverables: ['Logo Suite', 'Brand Guidelines', 'Typography & Color System', 'Stationery'],
    turnaroundTime: '3–5 Weeks',
  },
  {
    order: 2,
    title: 'Packaging Design',
    shortDescription:
      'Shelf-ready packaging that balances structure, material, and brand recognition from first sketch to print production.',
    deliverables: ['Structural Direction', 'Label & Carton Design', 'Print-ready Artwork', 'Finish Recommendations'],
    turnaroundTime: '4–6 Weeks',
  },
  {
    order: 3,
    title: 'Editorial & Print',
    shortDescription:
      'Books, journals, and printed matter with considered grids, paper choices, and typography built for long reading.',
    deliverables: ['Layout System', 'Cover Design', 'Print Production Files', 'Paper Specification'],
    turnaroundTime: '3–6 Weeks',
  },
  {
    order: 4,
    title: 'Social & Campaign Design',
    shortDescription:
      'Campaign kits for launches and seasons, designed so every post, story, and poster still feels like the same brand.',
    deliverables: ['Campaign Concept', 'Social Templates', 'Poster Series', 'Motion Frames'],
    turnaroundTime: '2–4 Weeks',
  },
  {
    order: 5,
    title: 'Art Direction',
    shortDescription:
      'Visual direction for shoots, campaigns, and brand refreshes, keeping the idea consistent from moodboard to final asset.',
    deliverables: ['Creative Direction', 'Moodboards', 'Shoot Guidance', 'Asset Review'],
    turnaroundTime: 'Scoped per project',
  },
];
