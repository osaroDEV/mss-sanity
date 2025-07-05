import {defineField, defineType} from 'sanity'

export const qualification = defineType({
  name: 'qualification',
  title: 'Qualification',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Qualification Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'institution',
      title: 'Institution',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year Obtained',
      type: 'number',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'type',
      title: 'Qualification Type',
      type: 'string',
      options: {
        list: [
          {title: 'Degree', value: 'degree'},
          {title: 'Certification', value: 'certification'},
          {title: 'Professional Membership', value: 'membership'},
          {title: 'Award', value: 'award'},
          {title: 'Other', value: 'other'},
        ],
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'institution',
      year: 'year',
    },
    prepare({title, subtitle, year}) {
      return {
        title,
        subtitle: `${subtitle}${year ? ` (${year})` : ''}`,
      }
    },
  },
})