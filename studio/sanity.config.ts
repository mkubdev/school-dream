import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool, type StructureBuilder} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Une école et des rêves')
    .items([
      S.documentTypeListItem('actualite')
        .title('Actualités')
        .child(
          S.documentTypeList('actualite')
            .title('Actualités')
            .defaultOrdering([{field: 'date', direction: 'desc'}]),
        ),
      S.documentTypeListItem('action')
        .title('Nos actions')
        .child(
          S.documentTypeList('action')
            .title('Nos actions')
            .defaultOrdering([{field: 'date', direction: 'desc'}]),
        ),
      S.documentTypeListItem('partenaire')
        .title('Partenaires')
        .child(
          S.documentTypeList('partenaire')
            .title('Partenaires')
            .defaultOrdering([{field: 'order', direction: 'asc'}]),
        ),
    ])

export default defineConfig({
  name: 'default',
  title: 'Une école et des rêves',

  projectId: 'kc38tbiy',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
