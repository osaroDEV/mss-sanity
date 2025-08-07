import type {StructureResolver} from 'sanity/structure'
import {
  Cog,
  FileText,
  Users,
  Briefcase,
  MessageSquare,
  Home,
  Info,
  Phone,
} from 'lucide-react'


export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content Management')
    .items([
      // Pages
      S.listItem()
        .title('Pages')
        .icon(FileText)
        .child(
          S.list()
            .title('Pages')
            .items([
              S.listItem()
                .title('About Page')
                .icon(Info)
                .child(
                  S.document()
                    .schemaType('aboutPage')
                    .documentId('aboutPage')
                ),
            ])
        ),

      // Services
      S.listItem()
        .title('Services')
        .icon(Briefcase)
        .child(
          S.documentTypeList('service')
            .title('Legal Services')
        ),

      

      // Testimonials
      S.listItem()
        .title('Testimonials')
        .icon(MessageSquare)
        .child(
          S.documentTypeList('testimonial')
            .title('Client Testimonials')
        ),

      // Site Settings
      S.listItem()
        .title('Site Settings')
        .icon(Cog)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
        ),

      // Divider
      S.divider(),

      // All other document types
      ...S.documentTypeListItems().filter(
        (listItem) =>
          ![
            'aboutPage',
            'service',
            'testimonial',
            'siteSettings',
          ].includes(listItem.getId()!)
      ),
    ])