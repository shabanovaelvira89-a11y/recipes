import Subscribe from '@/components/global/Subscribe/Subscribe'
import { BlogHero } from '@/components/pages/blog/BlogHero'
import { BlogSearch } from '@/components/pages/blog/BlogSearch'
import { BlogList } from '@/components/pages/blog/BlogList'
import { BlogSidebar } from '@/components/pages/blog/BlogSidebar'
import { BlogPagination } from '@/components/pages/blog/BlogPagination'
import ScrollAnimate from '@/components/global/ScrollAnimate'

export default function BlogPage() {
   return (
      <main className="min-h-screen overflow-x-hidden">
         <ScrollAnimate animation="fade-in" duration={800}>
            <BlogHero />
         </ScrollAnimate>
         
         <ScrollAnimate animation="fade-up" duration={800}>
            <BlogSearch />
         </ScrollAnimate>
         
         <div className="container mx-auto px-4 pb-20">
            <div className="flex flex-col lg:flex-row gap-12">
               <div className="flex-1">
                  <ScrollAnimate animation="fade-right" duration={850}>
                     <BlogList />
                  </ScrollAnimate>
                  <ScrollAnimate animation="fade-up" duration={600}>
                     <BlogPagination />
                  </ScrollAnimate>
               </div>
               <ScrollAnimate animation="fade-left" duration={850} className="w-full lg:w-auto">
                  <BlogSidebar />
               </ScrollAnimate>
            </div>
         </div>

         <ScrollAnimate animation="scale-in" duration={800}>
            <Subscribe />
         </ScrollAnimate>
      </main>
   )
}