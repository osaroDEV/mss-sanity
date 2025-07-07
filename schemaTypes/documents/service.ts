import {defineField, defineType} from 'sanity'
import {BriefcaseIcon} from '@heroicons/react/24/outline'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  icon: BriefcaseIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Service Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'The main title of the service (e.g., "Corporate Law")',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
      description: 'URL-friendly version of the title (auto-generated)',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      description: 'Brief description for cards and previews (max 500 characters)',
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'icon',
      title: 'Icon Name',
      type: 'string',
      description: 'Enter any Lucide React icon name (e.g., "Building2", "Users", "Heart", "Scale", "Shield")',
      validation: (Rule) => Rule.required(),
      placeholder: 'Building2',
    }),
    defineField({
      name: 'features',
      title: 'Key Features',
      type: 'array',
      of: [{type: 'string'}],
      description: 'List of key features or services included (e.g., "Company Formation", "M&A Advisory")',
      validation: (Rule) => Rule.required().min(3).max(6),
    }),
    defineField({
      name: 'featured',
      title: 'Featured Service',
      type: 'boolean',
      description: 'Show this service prominently with a badge',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this service appears (lower numbers first)',
      validation: (Rule) => Rule.min(0),
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
    {
      title: 'Title A-Z',
      name: 'titleAsc',
      by: [{field: 'title', direction: 'asc'}],
    },
    {
      title: 'Featured First',
      name: 'featuredFirst',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'shortDescription',
      order: 'order',
      featured: 'featured',
      icon: 'icon',
    },
    prepare({title, subtitle, order, featured, icon}) {
      return {
        title: `${featured ? '⭐ ' : ''}${title}`,
        subtitle: `Order: ${order || 0} • Icon: ${icon} • ${subtitle?.slice(0, 40)}...`,
      }
    },
  },
})