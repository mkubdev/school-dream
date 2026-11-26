import {defineField, defineType} from 'sanity'

export const PHOTO_FORMATS = [
  {title: 'Paysage (4:3)', value: 'paysage'},
  {title: 'Portrait (3:4)', value: 'portrait'},
  {title: 'Panoramique', value: 'panoramique'},
]

/**
 * Photo d'une actualité ou d'une action : image + texte alternatif obligatoire
 * + format d'affichage. Les photos consécutives de même format sont rangées
 * dans la même grille côté site.
 */
export const photoType = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Description de la photo',
      description: 'Lue par les lecteurs d’écran et les moteurs de recherche. Ex. « Les maçons élèvent les murs des salles de classe ».',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'format',
      title: 'Format d’affichage',
      type: 'string',
      options: {list: PHOTO_FORMATS, layout: 'radio', direction: 'horizontal'},
      initialValue: 'paysage',
    }),
  ],
})
