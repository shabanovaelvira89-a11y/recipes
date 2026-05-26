import { RECIPES } from '@/components/custom/recipe-item/const'
import RecipeItem from '@/components/custom/recipe-item/RecipeItem'
import Title from '@/components/custom/Title'
import { getPayload } from 'payload'
import config from '@/payload.config'
import Link from 'next/link'
import Image from 'next/image'

// Adapter: map Payload recipe doc to the shape expected by RecipeItem
function mapPayloadRecipe(doc: any) {
	return {
		id: doc.id,
		title: doc.title,
		desc: doc.desc || '',
		image: doc.image?.url || doc.imageUrl || '/recipes/item-1.jpg',
		category: doc.category || 'General',
		cookTime: doc.cookTime || 0,
		prepTime: doc.prepTime || 0,
		width: 368,
		height: 364,
		nutrionInfo: {
			calories: doc.calories || 0,
			totalFat: doc.totalFat || 0,
			protein: doc.protein || 0,
			carbohydrates: doc.carbohydrates || 0,
			cholesterol: doc.cholesterol || 0,
		},
		ingredients: doc.ingredients || [],
		instructions: (doc.instructions || []).map((inst: any) => ({
			step: inst.step,
			title: inst.title,
			desc: (inst.desc || []).map((d: any) => d.text),
		})),
		author: {
			name: doc.authorName || 'John Smith',
			image: doc.authorImage || '/hero/avatar.jpg',
			date: doc.publishDate || '15 March 2022',
		},
	}
}

export default async function ContactRecipes() {
	let recipesToShow: any[] = []

	// Try fetching from Payload backend
	try {
		const payload = await getPayload({ config })
		const { docs } = await payload.find({
			collection: 'recipes',
			limit: 4,
			depth: 1,
		})

		if (docs.length > 0) {
			recipesToShow = docs.map(mapPayloadRecipe)
		}
	} catch {
		// Backend not available or no recipes yet, fall back to static data
	}

	// Fallback to static const data
	if (recipesToShow.length === 0) {
		recipesToShow = RECIPES.slice(0, 4)
	}

	return (
		<section className='container my-40'>
			<header className='text-center mb-16'>
				<Title text='Check out the delicious recipe' as='h3' />
			</header>

			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>
				{recipesToShow.map((recipe) => (
					<RecipeItem key={recipe.id} recipe={recipe} type='default' />
				))}
			</div>
		</section>
	)
}
