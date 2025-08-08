import {defineField, defineType} from 'sanity'
import { Cog } from 'lucide-react'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: Cog,
  fields: [
    defineField({
      name: 'contactInfo',
      title: 'Contact Information',
      type: 'contactInfo',
    }),
    defineField({
      name: 'serviceInfo',
      title: 'Services Information',
      type: 'serviceInfo',
    }),
    defineField({
      name: 'navigation',
      title: 'Navigation Menu',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Menu Title',
              type: 'string',
            },
            {
              name: 'url',
              title: 'URL',
              type: 'string',
            },
            {
              name: 'external',
              title: 'External Link',
              type: 'boolean',
              initialValue: false,
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'footerText',
      title: 'Footer Text',
      type: 'blockContent',
    }),
    defineField({
      name: 'legalNotices',
      title: 'Legal Notices',
      type: 'object',
      fields: [
        defineField({
          name: 'privacySecurity',
          title: 'Privacy Security',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              description: 'Title for the Privacy Policy page (e.g., "Privacy Policy")',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              description: 'Optional image for the Privacy Policy page hero.',
            }),
            defineField({
              name: 'content',
              title: 'Page Content',
              type: 'array',
              of: [{ type: 'block' }],
              description: 'Full content for the Privacy Policy page.',
            }),
            defineField({
              name: 'externalUrl',
              title: 'External URL (Optional)',
              type: 'url',
              description: 'Optional: URL to an external Privacy Policy document (e.g., PDF).',
            }),
          ],
        }),
        defineField({
          name: 'termsConditions',
          title: 'Terms & Conditions',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              description: 'Title for the Terms & Conditions page (e.g., "Terms of Service")',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              description: 'Optional image for the Terms & Conditions page hero.',
            }),
            defineField({
              name: 'content',
              title: 'Page Content',
              type: 'array',
              of: [{ type: 'block' }],
              description: 'Full content for the Terms & Conditions page.',
            }),
            defineField({
              name: 'externalUrl',
              title: 'External URL (Optional)',
              type: 'url',
              description: 'Optional: URL to an external Terms & Conditions document (e.g., PDF).',
            }),
          ],
        }),
        defineField({
          name: 'complaintsProcedure',
          title: 'Complaints Procedure',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              description: 'Title for the Complaints Procedure page (e.g., "Complaints Procedure")',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              description: 'Optional image for the Complaints Procedure page hero.',
            }),
            defineField({
              name: 'content',
              title: 'Page Content',
              type: 'array',
              of: [{ type: 'block' }],
              description: 'Full content for the Complaints Procedure page.',
            }),
            defineField({
              name: 'externalUrl',
              title: 'External URL (Optional)',
              type: 'url',
              description: 'Optional: URL to an external Complaints Procedure document (e.g., PDF).',
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'analytics',
      title: 'Analytics',
      type: 'object',
      fields: [
        {
          name: 'googleAnalyticsId',
          title: 'Google Analytics ID',
          type: 'string',
        },
        {
          name: 'googleTagManagerId',
          title: 'Google Tag Manager ID',
          type: 'string',
        },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'Default SEO',
      type: 'seo',
      description: 'Default SEO settings for the site',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Site Settings',
      }
    },
  },
})
