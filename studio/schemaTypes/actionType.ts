import {BulbOutlineIcon} from '@sanity/icons/BulbOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const ACTION_CATEGORIES = [
  {title: 'Collecte de fonds', value: 'collecte'},
  {title: 'Sensibilisation', value: 'sensibilisation'},
  {title: 'Rencontre', value: 'rencontre'},
]

/** Événement organisé en France (loto, théâtre, interventions en école…), page Nos actions. */
export const actionType = defineType({
  name: 'action',
  title: 'Action',
  type: 'document',
  icon: BulbOutlineIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'emoji',
      title: 'Emoji',
      description: 'Affiché devant le titre, ex. 🎟️ 🎭 🏫 🌭',
      type: 'string',
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'Sert au tri. Seuls le mois et l’année sont affichés.',
      type: 'date',
      options: {dateFormat: 'MMMM YYYY'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {list: ACTION_CATEGORIES, layout: 'radio'},
      initialValue: 'collecte',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'impact',
      title: 'Ligne d’impact (facultatif)',
      description: 'Ex. « 💶 Fonds reversés au projet de Lao ».',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Texte',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      of: [defineArrayMember({type: 'photo'})],
      options: {layout: 'grid'},
    }),
  ],
  orderings: [
    {title: 'Date (récentes d’abord)', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]},
    {title: 'Date (anciennes d’abord)', name: 'dateAsc', by: [{field: 'date', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', emoji: 'emoji', date: 'date', media: 'photos.0'},
    prepare({title, emoji, date, media}) {
      return {title: [emoji, title].filter(Boolean).join(' '), subtitle: date, media}
    },
  },
})
