import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {colorInput} from '@sanity/color-input'
import {imageHotspotArrayPlugin} from 'sanity-plugin-hotspot-array'
import {media} from 'sanity-plugin-media'

import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Michael Stevens Solicitors',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '79kq4upu',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',

  plugins: [
    structureTool({
      structure,
    }),
    visionTool(),
    colorInput(),
    imageHotspotArrayPlugin(),
    media(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    productionUrl: async (prev, context) => {
      const {document} = context
      const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
      
      // Check if document and slug exist before accessing
      if (document._type === 'service' && document.slug?.current) {
        return `${url}/services/${document.slug.current}`
      }
      
      if (document._type === 'teamMember' && document.slug?.current) {
        return `${url}/team/${document.slug.current}`
      }
      
      
      // Return null if no valid preview URL can be generated
      return null
    },
  },
})