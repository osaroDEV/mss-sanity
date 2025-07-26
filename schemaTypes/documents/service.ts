import { defineField, defineType } from "sanity"

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Service Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      description: 'The main title of the service (e.g., "Banking & Finance")',
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
      description: "URL-friendly version of the title (auto-generated)",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Important for SEO and accessibility.",
        },
      ],
      description: "Background image for the hero section (recommended: 1920x1080px or larger)",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Service Category",
      type: "string",
      options: {
        list: [
          { title: "Business", value: "business" },
          { title: "Corporate", value: "corporate" },
          { title: "Finance", value: "finance" },
          { title: "Legal", value: "legal" },
          { title: "Consulting", value: "consulting" },
        ],
      },
      description: "Category for breadcrumb navigation",
      initialValue: "business",
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      description: "Brief description for cards and hero section (max 500 characters)",
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: "detailedDescription",
      title: "Detailed Description",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Number", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                title: "URL",
                name: "link",
                type: "object",
                fields: [
                  {
                    title: "URL",
                    name: "href",
                    type: "url",
                  },
                ],
              },
            ],
          },
        },
      ],
      description: "Detailed content for the individual service page with rich text formatting",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon Name",
      type: "string",
      description: 'Enter any Lucide React icon name (e.g., "Building2", "Users", "Banknote", "TrendingUp")',
      validation: (Rule) => Rule.required(),
      placeholder: "Banknote",
    }),
    defineField({
      name: "features",
      title: "Key Features",
      type: "array",
      of: [{ type: "string" }],
      description: 'List of key features or services included (e.g., "Regulatory Compliance", "M&A Advisory")',
      validation: (Rule) => Rule.required().min(3).max(10),
    }),
    defineField({
      name: "benefits",
      title: "Service Benefits",
      type: "array",
      of: [{ type: "string" }],
      description: "Detailed benefits or advantages of this service for the service page",
      validation: (Rule) => Rule.max(8),
    }),
    defineField({
      name: "processSteps",
      title: "Process Steps",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "step",
              title: "Step Number",
              type: "number",
              validation: (Rule) => Rule.required().min(1),
            },
            {
              name: "title",
              title: "Step Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "description",
              title: "Step Description",
              type: "text",
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              step: "step",
              title: "title",
              description: "description",
            },
            prepare({ step, title, description }) {
              return {
                title: `Step ${step}: ${title}`,
                subtitle: description?.slice(0, 60) + "...",
              }
            },
          },
        },
      ],
      description: "Step-by-step process for this service (optional)",
    }),
    defineField({
      name: "featured",
      title: "Featured Service",
      type: "boolean",
      description: "Show this service prominently with a badge",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Order in which this service appears (lower numbers first)",
      validation: (Rule) => Rule.min(0),
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
    {
      title: "Title A-Z",
      name: "titleAsc",
      by: [{ field: "title", direction: "asc" }],
    },
    {
      title: "Featured First",
      name: "featuredFirst",
      by: [
        { field: "featured", direction: "desc" },
        { field: "order", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "shortDescription",
      order: "order",
      featured: "featured",
      icon: "icon",
      category: "category",
      media: "heroImage",
    },
    prepare({ title, subtitle, order, featured, icon, category, media }) {
      return {
        title: `${featured ? "⭐ " : ""}${title}`,
        subtitle: `${category?.toUpperCase()} • Order: ${order || 0} • Icon: ${icon} • ${subtitle?.slice(0, 30)}...`,
        media,
      }
    },
  },
})
