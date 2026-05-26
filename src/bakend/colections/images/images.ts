import { CollectionConfig } from "payload";

export const Images: CollectionConfig = {
    slug: 'images',
    admin: {
        useAsTitle: 'name',
    },
    
    fields: [
        { name: "name", type: "text" },
       
    ],
}