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
                .title('Homepage')
                .icon(Home)
                .child(
                  S.document()
                    .schemaType('homepage')
                    .documentId('homepage')
                ),
              S.listItem()
                .title('About Page')
                .icon(Info)
                .child(
                  S.document()
                    .schemaType('aboutPage')
                    .documentId('aboutPage')
                ),
              S.listItem()
                .title('Contact Page')
                .icon(Phone)
                .child(
                  S.document()
                    .schemaType('contactPage')
                    .documentId('contactPage')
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

      // Team Members
      S.listItem()
        .title('Team Members')
        .icon(Users)
        .child(
          S.documentTypeList('teamMember')
            .title('Team Members')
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
            'homepage',
            'aboutPage',
            'contactPage',
            'service',
            'teamMember',
            'testimonial',
            'siteSettings',
          ].includes(listItem.getId()!)
      ),
    ])