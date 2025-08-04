// sanity/schemas/hero.ts
import { defineField, defineType } from "sanity"

export const heroComponent = defineType({
  name: "heroComponent",
  title: "Hero Section Content",
  type: "document",
  fields: [
    defineField({
      name: "mainHeading",
      title: "Main Heading",
      type: "string",
      description: "The main title for the hero section (e.g., 'It is a privilege to be of service')",
    }),
    defineField({
      name: "paragraph1",
      title: "First Paragraph",
      type: "string",
      description: "The first descriptive paragraph in the hero section.",
    }),
    defineField({
      name: "paragraph2",
      title: "Second Paragraph",
      type: "string",
      description: "The second descriptive paragraph in the hero section.",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      type: "image",
      options: {
        hotspot: true, // Enables image cropping and hotspot selection
      },
      description: "The background image for the right side of the hero section.",
    }),
  ],
  preview: {
    select: {
      title: "mainHeading",
    },
    prepare({ title }) {
      return {
        title: title || "Hero Section Content",
      }
    },
  },
})
