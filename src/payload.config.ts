import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { buildConfig } from 'payload'
import { ru } from '@payloadcms/translations/languages/ru'
import { en } from '@payloadcms/translations/languages/en'

import { Admins } from './bakend/colections/admins/Admins'
import { Users } from './bakend/colections/users/Users'
import { Images } from './bakend/colections/images/images'
import { Posts } from './bakend/colections/posts/Posts'
import { Media } from './bakend/colections/media/Media'
import { Recipes } from './bakend/colections/recipes/Recipes'





import { lexicalEditor } from '@payloadcms/richtext-lexical'

export default buildConfig( {

  i18n : {
    fallbackLanguage: "ru",
    supportedLanguages: {ru, en},
    
  },

   admin: {
      user: Admins.slug,
      theme: 'dark',

   },

   editor: lexicalEditor({}),

   collections: [ Admins, Users, Images, Posts, Media, Recipes ],


   db: vercelPostgresAdapter(),

   secret: process.env.PAYLOAD_SECRET || '',


   plugins: [
   vercelBlobStorage ({
      enabled: true, // Optional, defaults to true
      // Specify which collections should use Vercel Blob
      collections: {
        media: true,
    
      },
      // Token provided by Vercel once Blob storage is added to your Vercel project
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
   ]

} )
