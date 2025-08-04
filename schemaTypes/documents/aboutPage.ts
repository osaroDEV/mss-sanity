// sanity/schemas/aboutPage.ts
import { defineField, defineType } from "sanity"

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      description: 'The main title for the hero section (e.g., "About Us")',
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: {
        hotspot: true, // Enables image cropping and hotspot selection
      },
      description: "The background image for the hero section.",
    }),
    defineField({
      name: "whoWeAreTitle",
      title: "Who We Are Title",
      type: "string",
    }),
    defineField({
      name: "whoWeAreContent",
      title: "Who We Are Content",
      type: "array",
      of: [{ type: "block" }], // Portable Text for rich content
    }),
    defineField({
      name: "whatWeDoTitle",
      title: "What We Do Title",
      type: "string",
    }),
    defineField({
      name: "whatWeDoContent",
      title: "What We Do Content",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "ourLocationTitle",
      title: "Our Location Title",
      type: "string",
    }),
    defineField({
      name: "ourLocationContent",
      title: "Our Location Content",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "contactUsTitle",
      title: "Contact Us Title",
      type: "string",
    }),
    defineField({
      name: "contactUsContent",
      title: "Contact Us Content",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
})
