import { IAdvanced } from '@/components/pages/home/Advanced/const'
import Image from 'next/image'
import Link from 'next/link'
import { RecipeBadge } from '../RecipeBadge'
import LikeBtn from './like-btn'
import { IRecipe } from './types'
import { cn } from '@/lib/utils'

export default function RecipeItem({ recipe, type }: { recipe: IRecipe | IAdvanced; type?: 'advanced' | 'default' }) {
	const CardContent = (
		<div
			className={cn(
				`p-4 rounded-custom flex flex-col gap-6 transition-all duration-300 hover:shadow-[0_16px_36px_rgba(0,0,0,0.06)] hover:-translate-y-2 border border-transparent hover:border-black/5 bg-white`,
				type === 'default' && 'bg-gradient-to-b from-transparent to-[#E7FAFE]/30 hover:to-[#E7FAFE]/80',
			)}>
			<div className={`relative overflow-hidden rounded-custom group`}>
				<div className="w-full h-auto overflow-hidden rounded-custom">
					<Image
						className={`rounded-custom transition-transform duration-500 group-hover:scale-105`}
						src={recipe.image}
						alt={recipe.title}
						width={type === 'default' ? 368 : 290}
						height={type === 'default' ? 364 : 291}
					/>
				</div>
				<div className="absolute top-4 right-4 z-10">
					<LikeBtn />
				</div>
			</div>
			<h3 className={cn(`font-bold tracking-[-0.04em] text-black hover:text-black/70 transition-colors line-clamp-2`, type === 'default' ? ' text-xl' : 'text-base')}>
				{recipe.title}
			</h3>
			<div className={`flex items-center gap-6 pb-4 mt-auto`}>
				<RecipeBadge variant={'timer'} text={`${recipe.cookTime} Minutes`} />
				<RecipeBadge variant={'knife'} text={`${recipe.category}`} />
			</div>
		</div>
	)

	if ('id' in recipe) {
		return (
			<Link href={`/recipes/${recipe.id}`} className="block">
				{CardContent}
			</Link>
		)
	}

	return CardContent
}
