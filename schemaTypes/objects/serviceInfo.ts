import {defineField, defineType} from 'sanity'

export const serviceInfo = defineType({
  name: 'serviceInfo',
  title: 'Services Information',
  type: 'object',
  fields: [
    defineField({
      name: 'servicePageTitle',
      title: 'Service Page Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'servicePageDescription',
      title: 'Service Page Description',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
})