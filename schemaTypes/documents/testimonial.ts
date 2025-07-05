import {defineField, defineType} from 'sanity'
import {ChatBubbleLeftRightIcon} from '@heroicons/react/24/outline'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: ChatBubbleLeftRightIcon,
  fields: [
    defineField({
      name: 'content',
      title: 'Testimonial Content',
      type: 'text',
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'author',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position/Company',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Client Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).max(5),
      initialValue: 5,
    }),
    defineField({
      name: 'service',
      title: 'Related Service',
      type: 'reference',
      to: [{type: 'service'}],
      description: 'The service this testimonial relates to',
    }),
    defineField({
      name: 'featured',
      title: 'Featured Testimonial',
      type: 'boolean',
      description: 'Show this testimonial prominently on homepage',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order in which this testimonial appears',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
    {
      title: 'Author A-Z',
      name: 'authorAsc',
      by: [{field: 'author', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'author',
      subtitle: 'position',
      content: 'content',
      media: 'image',
    },
    prepare({title, subtitle, content}) {
      return {
        title,
        subtitle,
        description: content?.slice(0, 100) + '...',
      }
    },
  },
})