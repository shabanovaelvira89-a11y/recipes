import { Users } from '@/bakend/colections/users/Users'
import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres'

import { buildConfig } from 'payload'

export default buildConfig({
 

  
  collections: [Users],

   db: vercelPostgresAdapter(),

 
  secret: process.env.PAYLOAD_SECRET || '',

  
 
})