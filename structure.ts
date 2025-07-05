import type {StructureResolver} from 'sanity/structure'
import {
  CogIcon,
  DocumentTextIcon,
  UsersIcon,
  BriefcaseIcon,
  NewspaperIcon,
  ChatBubbleLeftRightIcon,
  HomeIcon,
  InformationCircleIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content Management')
    .items([
      // Pages
      S.listItem()
        .title('Pages')
        .icon(DocumentTextIcon)
        .child(
          S.list()
            .title('Pages')
            .items([
              S.listItem()
                .title('Homepage')
                .icon(HomeIcon)
                .child(
                  S.document()
                    .schemaType('homepage')
                    .documentId('homepage')
                ),
              S.listItem()
                .title('About Page')
                .icon(InformationCircleIcon)
                .child(
                  S.document()
                    .schemaType('aboutPage')
                    .documentId('aboutPage')
                ),
              S.listItem()
                .title('Contact Page')
                .icon(PhoneIcon)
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
        .icon(BriefcaseIcon)
        .child(
          S.documentTypeList('service')
            .title('Legal Services')
        ),

      // Team Members
      S.listItem()
        .title('Team Members')
        .icon(UsersIcon)
        .child(
          S.documentTypeList('teamMember')
            .title('Team Members')
        ),

      // Blog Posts
      S.listItem()
        .title('News & Articles')
        .icon(NewspaperIcon)
        .child(
          S.documentTypeList('blogPost')
            .title('News & Articles')
        ),

      // Testimonials
      S.listItem()
        .title('Testimonials')
        .icon(ChatBubbleLeftRightIcon)
        .child(
          S.documentTypeList('testimonial')
            .title('Client Testimonials')
        ),

      // Site Settings
      S.listItem()
        .title('Site Settings')
        .icon(CogIcon)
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
            'blogPost',
            'testimonial',
            'siteSettings',
          ].includes(listItem.getId()!)
      ),
    ])