import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'About & Profile',
  type: 'document',
  fields: [
    defineField({
      name: 'designerName',
      title: 'Designer name',
      type: 'string',
      initialValue: 'Saloni Muttha',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'roleHeadline',
      title: 'Role headline',
      type: 'string',
      initialValue: 'Senior Graphic Designer',
    }),
    defineField({
      name: 'heroTagline',
      title: 'Hero tagline',
      type: 'string',
      initialValue: 'Crafting bold visual identities, brand systems, and tactile graphic experiences.',
    }),
    defineField({
      name: 'availableForWork',
      title: 'Available for work',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'profilePhoto',
      title: 'Profile photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'shortBio',
      title: 'Short bio',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'detailedAbout',
      title: 'Detailed about',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [{ name: 'href', type: 'url', title: 'URL' }],
              },
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'experienceHighlights',
      title: 'Experience highlights',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'role', title: 'Role', type: 'string' }),
            defineField({ name: 'company', title: 'Company', type: 'string' }),
            defineField({ name: 'period', title: 'Period', type: 'string' }),
          ],
          preview: {
            select: { title: 'role', subtitle: 'company' },
          },
        },
      ],
    }),
    defineField({
      name: 'toolsAndSkills',
      title: 'Tools and skills',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'resumePdf',
      title: 'Resume PDF',
      type: 'file',
      options: { accept: '.pdf' },
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Behance', value: 'Behance' },
                  { title: 'Dribbble', value: 'Dribbble' },
                  { title: 'Instagram', value: 'Instagram' },
                  { title: 'LinkedIn', value: 'LinkedIn' },
                  { title: 'X', value: 'X' },
                ],
              },
            }),
            defineField({ name: 'url', title: 'URL', type: 'url' }),
          ],
          preview: {
            select: { title: 'platform', subtitle: 'url' },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'About & Profile' };
    },
  },
});
