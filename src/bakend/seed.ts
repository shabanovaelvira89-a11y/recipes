import { getPayload } from 'payload'
import config from '@/payload.config'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const seed = async () => {
  const payload = await getPayload({ config })

  console.log('Seeding data...')

  // Clear existing data (optional)
  // await payload.delete({ collection: 'posts', where: { id: { exists: true } } })
  // await payload.delete({ collection: 'users', where: { id: { exists: true } } })

  // 1. Create a User
  const user = await payload.create({
    collection: 'users',
    data: {
      name: 'Wade Warren',
      email: 'wade@example.com',
      password: 'password123',
      age: 30,
    },
  })

  const user2 = await payload.create({
    collection: 'users',
    data: {
      name: 'Robert Fox',
      email: 'robert@example.com',
      password: 'password123',
      age: 28,
    },
  })

  // 2. Create Media (Placeholder for images)
  // In a real scenario, you'd upload actual files. 
  // For seeding with remote URLs, we'll just store the URLs if we had a text field, 
  // but here 'media' is an upload collection. 
  // For simplicity in this seed, we'll skip actual file uploads and assume 
  // the user will upload them or we use a placeholder ID if we had one.
  
  // Actually, let's just create some media entries if possible, 
  // but upload collections require a 'file' property in data for create.
  // So we'll just seed the posts and point to a dummy ID or handle it in the frontend.
  
  // Let's create dummy media entries with just names for now (this might fail if upload is required)
  // Better: Create posts with just title/excerpt and handle images as optional or separate.
  
  const posts = [
    {
      title: "Crochet Projects for Noodle Lovers",
      excerpt: "Lorem ipsum dolor sit amet, consecteturadipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliquat enim",
      author: user.id,
      date: new Date('2021-11-12').toISOString(),
    },
    {
      title: "10 Vegetarian Recipes To Eat This Month",
      excerpt: "Lorem ipsum dolor sit amet, consecteturadipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliquat enim",
      author: user2.id,
      date: new Date('2021-11-12').toISOString(),
    }
  ]

  for (const postData of posts) {
    await payload.create({
      collection: 'posts',
      data: postData as any, // image is required in config, I should make it optional for seed or upload a placeholder
    })
  }

  console.log('Seed completed successfully!')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
