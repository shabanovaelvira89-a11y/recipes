import { RECIPES } from '@/components/custom/recipe-item/const'
import RecipeItem from '@/components/custom/recipe-item/RecipeItem'
import Subscribe from '@/components/global/Subscribe/Subscribe'
import ScrollAnimate from '@/components/global/ScrollAnimate'

async function getRecipes() {
	try {
		const { getPayload } = await import('payload')
		const config = (await import('@/payload.config')).default
		const payload = await getPayload({ config })
		const { docs } = await payload.find({
			collection: 'recipes',
			limit: 100,
			depth: 1,
		})

		if (docs.length > 0) {
			return docs.map((doc: any) => ({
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
				instructions: [],
				author: {
					name: doc.authorName || 'John Smith',
					image: doc.authorImage || '/hero/avatar.jpg',
					date: doc.publishDate || '15 March 2022',
				},
			}))
		}
	} catch {
		// fallback
	}
	return RECIPES
}

export default async function RecipesPage() {
	const recipes = await getRecipes()

	const categories = ['All', ...Array.from(new Set(recipes.map((r: any) => r.category)))]

	return (
		<main className="min-h-screen bg-white overflow-x-hidden">
			{/* Hero */}
			<ScrollAnimate animation="fade-down" duration={800}>
				<section className="py-16 text-center container mx-auto px-4 max-w-[1240px]">
					<h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-black tracking-tight mb-5">
						Simple and Tasty Recipes
					</h1>
					<p className="text-gray-500 max-w-xl mx-auto text-base md:text-lg">
						Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim
					</p>
				</section>
			</ScrollAnimate>

			{/* Category filter pills */}
			<ScrollAnimate animation="fade-in" duration={800} delay={150}>
				<div className="container mx-auto px-4 max-w-[1240px] mb-12">
					<div className="flex flex-wrap gap-3 justify-center">
						{categories.map((cat) => (
							<span
								key={cat}
								className="px-5 py-2 rounded-full text-sm font-semibold cursor-pointer border border-black/10 hover:bg-black hover:text-white transition-all duration-300 select-none"
							>
								{cat}
							</span>
						))}
					</div>
				</div>
			</ScrollAnimate>

			{/* Recipe Grid */}
			<section className="container mx-auto px-4 max-w-[1240px] pb-24">
				{recipes.length === 0 ? (
					<ScrollAnimate animation="scale-in" duration={600}>
						<div className="text-center py-24">
							<p className="text-2xl font-bold text-gray-300">No recipes yet</p>
							<p className="text-gray-400 mt-2">Add recipes in the admin panel to see them here.</p>
						</div>
					</ScrollAnimate>
				) : (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
						{recipes.map((recipe: any, idx: number) => (
							<ScrollAnimate key={recipe.id} animation="fade-up" duration={700} delay={(idx % 3) * 100}>
								<RecipeItem recipe={recipe} type="default" />
							</ScrollAnimate>
						))}
					</div>
				)}
			</section>

			<ScrollAnimate animation="scale-in" duration={800}>
				<Subscribe />
			</ScrollAnimate>
		</main>
	)
}
