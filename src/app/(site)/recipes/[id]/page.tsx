import { RECIPES } from '@/components/custom/recipe-item/const'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Subscribe from '@/components/global/Subscribe/Subscribe'
import ShareButton from '@/components/custom/ShareButton'

export default async function RecipeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    // Try to fetch from Payload backend first; fall back to static data
    let recipe: any = null

    try {
        const { getPayload } = await import('payload')
        const config = (await import('@/payload.config')).default
        const payload = await getPayload({ config })

        try {
            const result = await payload.findByID({
                collection: 'recipes',
                id: Number(id),
                depth: 2,
            })
            if (result) {
                // Map Payload fields to the shape we need
                recipe = {
                    id: result.id,
                    title: (result as any).title,
                    desc: (result as any).desc,
                    category: (result as any).category,
                    cookTime: (result as any).cookTime,
                    prepTime: (result as any).prepTime,
                    image: (result as any).image?.url || (result as any).imageUrl || '/recipes/item-1.jpg',
                    authorName: (result as any).authorName || 'John Smith',
                    authorImage: (result as any).authorImage || '/hero/avatar.jpg',
                    publishDate: (result as any).publishDate || '15 March 2022',
                    nutrionInfo: {
                        calories: (result as any).calories || 0,
                        totalFat: (result as any).totalFat || 0,
                        protein: (result as any).protein || 0,
                        carbohydrates: (result as any).carbohydrates || 0,
                        cholesterol: (result as any).cholesterol || 0,
                    },
                    ingredients: (result as any).ingredients || [],
                    instructions: ((result as any).instructions || []).map((inst: any) => ({
                        step: inst.step,
                        title: inst.title,
                        desc: (inst.desc || []).map((d: any) => d.text),
                    })),
                }
            }
        } catch {
            // Payload record not found, fall through to static data
        }
    } catch {
        // Payload not available (e.g. no DB), fall through to static data
    }

    // Fallback to static const data
    if (!recipe) {
        const staticRecipe = RECIPES.find((r) => r.id === Number(id))
        if (!staticRecipe) notFound()
        recipe = {
            ...staticRecipe,
            authorName: staticRecipe.author.name,
            authorImage: staticRecipe.author.image,
            publishDate: staticRecipe.author.date,
        }
    }

    // Other recipes (sidebar)
    const otherRecipes = RECIPES.filter((r) => r.id !== Number(id)).slice(0, 3)
    // "You may like" section
    const relatedRecipes = RECIPES.filter((r) => r.id !== Number(id)).slice(0, 4)

    return (
        <main className="min-h-screen bg-white">
            <div className="container mx-auto px-4 md:px-8 max-w-[1240px] pt-12 md:pt-16">

                {/* ── HERO ── */}
                <section className="mb-12">
                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-black tracking-tight leading-[1.1] mb-6">
                        {recipe.title}
                    </h1>

                    {/* Author + Metadata row */}
                    <div className="flex flex-wrap items-center gap-6 mb-8">
                        {/* Author */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 shrink-0">
                                <Image
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${recipe.authorName}`}
                                    alt={recipe.authorName}
                                    width={40}
                                    height={40}
                                />
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium">By</p>
                                <p className="font-bold text-sm text-black leading-none">{recipe.authorName}</p>
                                <p className="text-xs text-gray-400">{recipe.publishDate}</p>
                            </div>
                        </div>

                        <div className="w-px h-10 bg-black/10 hidden sm:block" />

                        {/* Prep Time */}
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">PREP TIME</p>
                                <p className="font-bold text-sm text-black">{recipe.prepTime} Minutes</p>
                            </div>
                        </div>

                        <div className="w-px h-10 bg-black/10 hidden sm:block" />

                        {/* Cook Time */}
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">COOK TIME</p>
                                <p className="font-bold text-sm text-black">{recipe.cookTime} Minutes</p>
                            </div>
                        </div>

                        <div className="w-px h-10 bg-black/10 hidden sm:block" />

                        {/* Category */}
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">CATEGORY</p>
                                <p className="font-bold text-sm text-black">{recipe.category}</p>
                            </div>
                        </div>

                        {/* Print / Share – pushed right */}
                        <div className="flex items-center gap-3 ml-auto">
                            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 hover:bg-gray-50 transition-colors text-sm font-semibold text-black/70 hover:text-black">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" />
                                </svg>
                                PRINT
                            </button>
                            <ShareButton recipeTitle={recipe.title} />
                        </div>
                    </div>

                    {/* Hero two-column: Image + Nutrition Card */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
                        {/* Cover image with play button */}
                        <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[420px] group">
                            <Image
                                src={recipe.image}
                                alt={recipe.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                priority
                            />
                            {/* Play button overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="w-16 h-16 rounded-full bg-white/90 hover:bg-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group/play">
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="black" className="ml-1">
                                        <polygon points="5 3 19 12 5 21 5 3" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Nutrition Info Card */}
                        <div className="bg-[#e7fafe] rounded-[28px] p-8 flex flex-col justify-between">
                            <h2 className="text-xl font-bold text-black mb-6">Nutrition Information</h2>
                            <div className="space-y-4">
                                {[
                                    { label: 'Calories', value: `${recipe.nutrionInfo?.calories ?? 0} kcal` },
                                    { label: 'Total Fat', value: `${recipe.nutrionInfo?.totalFat ?? 0} g` },
                                    { label: 'Protein', value: `${recipe.nutrionInfo?.protein ?? 0} g` },
                                    { label: 'Carbohydrate', value: `${recipe.nutrionInfo?.carbohydrates ?? 0} g` },
                                    { label: 'Cholesterol', value: `${recipe.nutrionInfo?.cholesterol ?? 0} mg` },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-black/10 last:border-0">
                                        <span className="text-gray-600 text-sm font-medium">{item.label}</span>
                                        <span className="font-bold text-black text-sm">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            {recipe.desc && (
                                <p className="text-gray-500 text-xs mt-6 leading-relaxed line-clamp-4">{recipe.desc}</p>
                            )}
                        </div>
                    </div>
                </section>

                {/* ── DESCRIPTION ── */}
                {recipe.desc && (
                    <section className="mb-16 max-w-3xl">
                        <p className="text-gray-600 text-base leading-relaxed">{recipe.desc}</p>
                    </section>
                )}

                {/* ── INGREDIENTS + SIDEBAR ── */}
                <section className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16 mb-20">
                    {/* Left: Ingredients */}
                    <div>
                        <h2 className="text-3xl font-bold text-black mb-8 tracking-tight">Ingredients</h2>

                        {recipe.ingredients && recipe.ingredients.length > 0 ? (
                            <div>
                                <h3 className="font-bold text-black mb-4 text-base">For main dish</h3>
                                <ul className="space-y-4">
                                    {recipe.ingredients.map((ing: any, i: number) => (
                                        <li key={i} className="flex items-center gap-4 group cursor-pointer">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 flex-shrink-0 ${ing.isReady ? 'border-black bg-black' : 'border-gray-300 group-hover:border-black'}`}>
                                                {ing.isReady && (
                                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                        <path d="M1.5 5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </div>
                                            <span className={`text-base transition-colors duration-300 ${ing.isReady ? 'line-through text-gray-400' : 'text-gray-700 group-hover:text-black'}`}>
                                                {ing.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <p className="text-gray-400">Ингредиенты не указаны.</p>
                        )}
                    </div>

                    {/* Right: Sidebar */}
                    <div className="space-y-8">
                        <h2 className="text-2xl font-bold text-black tracking-tight">Other Recipe</h2>
                        <div className="space-y-5">
                            {otherRecipes.map((r) => (
                                <Link
                                    key={r.id}
                                    href={`/recipes/${r.id}`}
                                    className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-gray-50 transition-all duration-300 -mx-3"
                                >
                                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                        <Image
                                            src={r.image}
                                            alt={r.title}
                                            width={80}
                                            height={80}
                                            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-bold text-sm text-black line-clamp-2 group-hover:text-black/70 transition-colors">
                                            {r.title}
                                        </h4>
                                        <p className="text-xs text-gray-400 mt-1">By {r.author.name}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Ad Banner */}
                        <div className="rounded-[24px] overflow-hidden bg-[#2a5c45] relative h-[200px] flex items-end">
                            <Image
                                src="/recipes/ad.png"
                                alt="Healthy food banner"
                                fill
                                className="object-cover opacity-80"
                            />
                            <div className="relative z-10 p-6 text-white">
                                <p className="font-bold text-lg leading-snug">Don't forget to eat healthy food</p>
                                <p className="text-xs text-white/70 mt-1">www.foodieland.com</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── DIRECTIONS ── */}
                {recipe.instructions && recipe.instructions.length > 0 && (
                    <section className="mb-20">
                        <h2 className="text-3xl font-bold text-black mb-10 tracking-tight">Directions</h2>
                        <div className="space-y-12 max-w-3xl">
                            {recipe.instructions.map((inst: any, idx: number) => (
                                <div key={idx} className="group">
                                    {/* Step header */}
                                    <div className="flex items-start gap-4 mb-5">
                                        <div className="w-8 h-8 rounded-full bg-black text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110">
                                            {inst.step ?? idx + 1}
                                        </div>
                                        <h3 className="text-xl font-bold text-black leading-snug">{inst.title}</h3>
                                    </div>

                                    {/* Step description paragraphs */}
                                    <div className="pl-12 space-y-3">
                                        {(inst.desc || []).map((line: string, li: number) => (
                                            <p key={li} className="text-gray-600 leading-relaxed">{line}</p>
                                        ))}
                                    </div>

                                    {/* Show an image after step 1 if available */}
                                    {idx === 0 && (
                                        <div className="pl-12 mt-6">
                                            <div className="rounded-[24px] overflow-hidden h-64 relative group/img">
                                                <Image
                                                    src={recipe.image}
                                                    alt={`Step ${inst.step} - ${inst.title}`}
                                                    fill
                                                    className="object-cover transition-transform duration-700 group-hover/img:scale-105"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* ── SUBSCRIBE ── */}
            <Subscribe />

            {/* ── YOU MAY LIKE ── */}
            <section className="container mx-auto px-4 md:px-8 max-w-[1240px] py-20">
                <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12 tracking-tight">
                    You may like these recipe too
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {relatedRecipes.map((r) => (
                        <Link
                            key={r.id}
                            href={`/recipes/${r.id}`}
                            className="group block rounded-[24px] overflow-hidden border border-black/5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-400 bg-white"
                        >
                            <div className="relative h-52 overflow-hidden">
                                <Image
                                    src={r.image}
                                    alt={r.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Like button */}
                                <div className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                    </svg>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-black text-base line-clamp-2 mb-4 group-hover:text-black/70 transition-colors">
                                    {r.title}
                                </h3>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        {r.cookTime} Minutes
                                    </div>
                                    <div className="w-px h-4 bg-black/10" />
                                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" />
                                        </svg>
                                        {r.category}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}
