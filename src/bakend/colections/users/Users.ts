import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
    slug: 'users',
    admin: {
        useAsTitle: 'name',
    },
    fields: [
        { name: "name", type: "text" },
        { name: "email", type: "email" },
        {name:"age",type:"number"}

    ],
    auth: true,
}