import {defineField, defineType} from 'sanity'
import {PhoneIcon} from '@heroicons/react/24/outline'

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  icon: PhoneIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Page Subtitle',
      type: 'string',
    }),
    defineField({
      name: 'introduction',
      title: 'Introduction Text',
      type: 'blockContent',
    }),
    defineField({
      name: 'offices',
      title: 'Office Locations',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Office Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'address',
              title: 'Address',
              type: 'address',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'phone',
              title: 'Phone Number',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'email',
              title: 'Email Address',
              type: 'string',
              validation: (Rule) => Rule.email(),
            },
            {
              name: 'hours',
              title: 'Opening Hours',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    {
                      name: 'days',
                      title: 'Days',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: 'hours',
                      title: 'Hours',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    },
                  ],
                },
              ],
            },
            {
              name: 'image',
              title: 'Office Image',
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
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'emergencyContact',
      title: 'Emergency Contact',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Section Title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'description',
          title: 'Description',
          type: 'text',
        },
        {
          name: 'phone',
          title: 'Emergency Phone',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Contact Page',
      }
    },
  },
})