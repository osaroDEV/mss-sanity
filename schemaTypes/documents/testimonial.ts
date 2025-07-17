import { defineField, defineType } from "sanity"
import { MessageSquare } from "lucide-react"

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  icon: MessageSquare,
  fields: [
    defineField({
      name: "content",
      title: "Testimonial Content",
      type: "text",
      validation: (Rule) => Rule.required().max(500),
      description: "The main testimonial text from the client",
    }),
    defineField({
      name: "author",
      title: "Client Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "position",
      title: "Position/Company",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: "Client's job title and company name",
    }),
    defineField({
      name: "image",
      title: "Client Photo",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required(),
          description: "Describe the image for accessibility",
        },
      ],
      description: "Optional photo of the client",
    }),
    defineField({
      name: "rating",
      title: "Rating",
      type: "number",
      validation: (Rule) => Rule.required().min(1).max(5),
      initialValue: 5,
      description: "Star rating out of 5",
    }),
    defineField({
      name: "service",
      title: "Related Service",
      type: "reference",
      to: [{ type: "service" }],
      description: "The service this testimonial relates to (optional)",
    }),
    defineField({
      name: "featured",
      title: "Featured Testimonial",
      type: "boolean",
      description: "Show this testimonial prominently on homepage",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first. Leave empty for chronological order",
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      description: "When this testimonial was published",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Featured First",
      name: "featuredFirst",
      by: [
        { field: "featured", direction: "desc" },
        { field: "order", direction: "asc" },
      ],
    },
    {
      title: "Author A-Z",
      name: "authorAsc",
      by: [{ field: "author", direction: "asc" }],
    },
    {
      title: "Newest First",
      name: "publishedDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "author",
      subtitle: "position",
      content: "content",
      media: "image",
      featured: "featured",
      rating: "rating",
    },
    prepare({ title, subtitle, content, media, featured, rating }) {
      const stars = "★".repeat(rating || 0)
      return {
        title: `${title}${featured ? " ⭐" : ""}`,
        subtitle: `${subtitle} • ${stars}`,
        description: content?.slice(0, 100) + "...",
        media,
      }
    },
  },
})
