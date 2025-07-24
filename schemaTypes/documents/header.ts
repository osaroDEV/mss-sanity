import { defineField, defineType } from "sanity"

export const header =  defineType({
  name: "headerSettings",
  title: "Header Settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
      description: "The title of your website",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "contactInfo",
      title: "Contact Information",
      type: "object",
      description: "Contact details displayed in the header",
      fields: [
        defineField({
          name: "phone",
          title: "Phone Number",
          type: "string",
          description: "Phone number displayed in the header top bar",
          placeholder: "+44 (0) 20 7123 4567",
          validation: (Rule) => Rule.required().error("Phone number is required"),
        }),
        defineField({
          name: "email",
          title: "Email Address",
          type: "string",
          description: "Email address displayed in the header top bar",
          placeholder: "info@michaelstevenssolicitors.co.uk",
          validation: (Rule) => Rule.required().email().error("Please enter a valid email address"),
        }),
      ],
      options: {
        collapsible: false,
      },
    }),
    defineField({
      name: "navigation",
      title: "Navigation Menu",
      type: "array",
      description: "Main navigation menu items",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Menu Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "string",
              description:
                'Internal links start with "/" (e.g., /about). External links include full URL (e.g., https://example.com)',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "external",
              title: "External Link",
              type: "boolean",
              description: "Check if this link goes to an external website",
              initialValue: false,
            }),
          ],
          preview: {
            select: {
              title: "title",
              url: "url",
              external: "external",
            },
            prepare({ title, url, external }) {
              return {
                title: title,
                subtitle: `${url} ${external ? "(External)" : "(Internal)"}`,
              }
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).error("At least one navigation item is required"),
    }),
  ],
  preview: {
    select: {
      title: "title",
      phone: "contactInfo.phone",
      email: "contactInfo.email",
    },
    prepare({ title, phone, email }) {
      return {
        title: title || "Site Settings",
        subtitle: `${phone || "No phone"} | ${email || "No email"}`,
      }
    },
  },
})
