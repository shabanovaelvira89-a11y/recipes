import { RECIPES } from '@/components/custom/recipe-item/const'
import RecipeItem from '@/components/custom/recipe-item/RecipeItem'
import Title from '@/components/custom/Title'

export default function ContactRecipes() {
	// Taking exactly 4 recipes as shown in the mockup
	const recipesToShow = RECIPES.slice(0, 4)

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
