import {defineField, defineType} from 'sanity'

export const achievement = defineType({
  name: 'achievement',
  title: 'Achievement',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Achievement Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon Name',
      type: 'string',
      description: 'Lucide icon name (e.g., "award", "users", "globe")',
    }),
    defineField({
      name: 'value',
      title: 'Value/Number',
      type: 'string',
      description: 'Achievement value (e.g., "25+", "98%", "1000+")',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      description: 'Year this achievement was earned',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
  },
})