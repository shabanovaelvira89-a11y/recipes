import { getPayload } from 'payload';
import config from '@/payload.config';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { RenderBlocks } from '@/components/pages/blog/RenderBlocks';
import Subscribe from '@/components/global/Subscribe/Subscribe';
import ContactRecipes from '@/components/pages/contact/ContactRecipes';

const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const dateObj = new Date(dateString);
    const day = dateObj.getDate();
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June', 
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const month = months[dateObj.getMonth()];
    const year = dateObj.getFullYear();
    return `${day} ${month} ${year}`;
};

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const payload = await getPayload({ config });

    let post;
    try {
        post = await payload.findByID({
            collection: 'posts',
            id: Number(id), // Vercel Postgres usually uses numeric serial IDs
            depth: 2,
        });
    } catch (error) {
        // Fallback to string id if database uses string IDs (e.g. UUID)
        try {
            post = await payload.findByID({
                collection: 'posts',
                id: id,
                depth: 2,
            });
        } catch (e) {
            notFound();
        }
    }

    if (!post) {
        notFound();
    }

    const { title, subtitle, author, date, coverImage, content } = post as any;
    const coverImageUrl = coverImage?.url || "https://images.unsplash.com/photo-1556761223-4c4282c73f77?q=80&w=2000&auto=format&fit=crop";

    return (
        <main className="min-h-screen bg-[#FDFDFD]">
            <div className="container mx-auto px-4 md:px-8 max-w-[1240px] pt-12 md:pt-16 pb-24">
                {/* 1. Header Metadata Section (Title, Author, Date, Subtitle) */}
                <div className="text-center max-w-4xl mx-auto mb-10">
                    <h1 className="text-4xl md:text-5xl lg:text-[64px] font-extrabold text-black mb-6 leading-[1.1] tracking-tight">
                        {title}
                    </h1>
                    
                    {/* Author & Date Metadata */}
                    <div className="flex items-center justify-center gap-4 mb-8 text-black">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                                <Image 
                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${author || 'Anon'}`} 
                                    alt={author || 'Author'} 
                                    width={40} 
                                    height={40} 
                                />
                            </div>
                            <span className="font-bold text-base">{author}</span>
                        </div>
                        <div className="w-px h-6 bg-black/15" />
                        <time className="text-gray-500 font-medium">
                            {formatDate(date)}
                        </time>
                    </div>

                    {/* Subtitle/Excerpt */}
                    {subtitle && (
                        <p className="text-gray-500 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* 2. Cover Image Section */}
                <div className="w-full relative aspect-[16/9] md:aspect-[21/9] rounded-[32px] overflow-hidden mb-16 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
                    <Image
                        src={coverImageUrl}
                        alt={title || "Blog Post Cover"}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* 3. Main content (Two Column Layout) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left Column - Article Content */}
                    <article className="lg:col-span-9">
                        {content && content.length > 0 ? (
                            <RenderBlocks blocks={content} />
                        ) : (
                            <div className="text-center py-20">
                                <p className="text-gray-400 text-lg">Контент для этого поста пока не добавлен.</p>
                            </div>
                        )}
                    </article>

                    {/* Right Column - Sharing Sidebar */}
                    <aside className="lg:col-span-3 lg:sticky lg:top-8 flex flex-col items-center lg:items-start mt-6 lg:mt-0 border-t lg:border-t-0 pt-8 lg:pt-0 border-gray-100">
                        <span className="text-[12px] font-extrabold tracking-[0.2em] text-black uppercase mb-6">
                            SHARE THIS ON:
                        </span>
                        <div className="flex lg:flex-col gap-6">
                            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full hover:bg-gray-50 text-black transition-colors" aria-label="Share on Facebook">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                                </svg>
                            </a>
                            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full hover:bg-gray-50 text-black transition-colors" aria-label="Share on Twitter">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                </svg>
                            </a>
                            <a href="#" className="flex items-center justify-center w-12 h-12 rounded-full hover:bg-gray-50 text-black transition-colors" aria-label="Share on Instagram">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                        </div>
                    </aside>
                </div>
            </div>

            {/* 4. Newsletter Subscription Section */}
            <Subscribe />

            {/* 5. Recommended Recipes Grid Section */}
            <ContactRecipes />
        </main>
    );
}

