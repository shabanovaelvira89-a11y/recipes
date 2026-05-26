import type { CollectionConfig } from 'payload'

export const Admins: CollectionConfig = {
    slug: 'admins',
    admin: {
        useAsTitle: 'name',
    },
    fields: [
        { name: "name", type: "text" },
        { name: "email", type: "email" },

    ],
    auth: true,
}