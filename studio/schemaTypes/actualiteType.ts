import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Actualité du chantier, affichée dans la frise de la page Actualités (filtrée par année). */
export const actualiteType = defineType({
  name: 'actualite',
  title: 'Actualité',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'Sert au tri et au classement par année. Le jour n’est pas affiché.',
      type: 'date',
      options: {dateFormat: 'MMMM YYYY'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'periodLabel',
      title: 'Période affichée (facultatif)',
      description: 'Remplace le mois affiché, ex. « Mai – Juin 2026 ». Laisser vide pour afficher le mois de la date.',
      type: 'string',
    }),
    defineField({
      name: 'tag',
      title: 'Étiquette',
      description: 'Ex. « Étape franchie », « Point d’étape », « Rentrée ! ».',
      type: 'string',
      initialValue: 'Étape franchie',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'upcoming',
      title: 'Étape à venir',
      description: 'Affiche la pastille de la frise en doré.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'body',
      title: 'Texte',
      type: 'text',
      rows: 6,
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
    select: {title: 'title', date: 'date', period: 'periodLabel', media: 'photos.0'},
    prepare({title, date, period, media}) {
      return {title, subtitle: period || date, media}
    },
  },
})
