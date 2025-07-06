import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {colorInput} from '@sanity/color-input'
import {imageHotspotArrayPlugin} from 'sanity-plugin-hotspot-array'
import {media} from 'sanity-plugin-media'
import { vercelDeployTool } from 'sanity-plugin-vercel-deploy'

import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  studioHost: 'mss-studio',
  name: 'default',
  title: 'mss',

  projectId: '79kq4upu',
  dataset: 'production',

  plugins: [
    structureTool({
      structure,
    }),
    colorInput(),
    imageHotspotArrayPlugin(),
    media(),
    visionTool(),
    vercelDeployTool()
  ],

  schema: {
    types: schemaTypes,
  },
  document: {
    productionUrl: async (prev, context) => {
      const {document} = context
      const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

      if (document._type === 'service') {
        return `${url}/services/${(document.slug as {current: string}).current}`
      }

      if (document._type === 'teamMember') {
        return `${url}/team/${(document.slug as {current: string}).current}`
      }

      return prev
    },
  },
})
