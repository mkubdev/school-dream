import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

/** Entreprise ou artisan partenaire, section « Ils nous soutiennent » de l'accueil. */
export const partenaireType = defineType({
  name: 'partenaire',
  title: 'Partenaire',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Nom',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'activity',
      title: 'Activité (facultatif)',
      description: 'Ex. « charpente, couverture, zinguerie ». Affichée au survol du logo.',
      type: 'string',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      description: 'PNG ou SVG sur fond transparent ou blanc, de préférence.',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'url',
      title: 'Site web (facultatif)',
      type: 'url',
    }),
    defineField({
      name: 'order',
      title: 'Ordre d’affichage',
      description: 'Les plus petits nombres s’affichent en premier.',
      type: 'number',
      initialValue: 100,
    }),
  ],
  orderings: [{title: 'Ordre d’affichage', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'name', subtitle: 'activity', media: 'logo'},
  },
})
