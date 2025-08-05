// sanity/schemas/header.ts
import { defineField, defineType } from "sanity"

export const headerSettings = defineType({
  name: "headerSettings",
  title: "Header Settings",
  type: "document",
  fields: [
    defineField({
      name: "contactInfo",
      title: "Contact Information",
      type: "object",
      description: "Contact details displayed in the header's top bar.",
      fields: [
        defineField({
          name: "phone",
          title: "Phone Number",
          type: "string",
          description: "Phone number displayed in the header top bar (e.g., +44 (0) 20 8469 3714)",
          placeholder: "+44 (0) 20 7123 4567",
          validation: (Rule) => Rule.required().error("Phone number is required"),
        }),
        defineField({
          name: "email",
          title: "Email Address",
          type: "string",
          description: "Email address displayed in the header top bar (e.g., info@yourcompany.com)",
          placeholder: "info@michaelstevenssolicitors.com",
          validation: (Rule) => Rule.required().email().error("Please enter a valid email address"),
        }),
      ],
      options: {
        collapsible: true,
        collapsed: false,
      },
    }),
  ],
  preview: {
    select: {
      phone: "contactInfo.phone",
      email: "contactInfo.email",
    },
    prepare({ phone, email }) {
      return {
        title: "Header Contact Settings",
        subtitle: `${phone || "No phone"} | ${email || "No email"}`,
      }
    },
  },
})
