import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Studio')
    .items([
      S.listItem()
        .title('About & Profile')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('About & Profile')),
      S.documentTypeListItem('project').title('Portfolio Projects'),
      S.documentTypeListItem('service').title('Services & Offerings'),
    ]);
