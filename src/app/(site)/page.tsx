import Subscribe from '@/components/global/Subscribe/Subscribe'
import Advanced from '@/components/pages/home/Advanced/Advanced'
import Categories from '@/components/pages/home/Categories/Categories'
import { Hero } from '@/components/pages/home/Hero/Hero'
import Insta from '@/components/pages/home/Insta/insta'
import More from '@/components/pages/home/More/More'
import Recipes from '@/components/pages/home/Recipes/Recipes'
import ScrollAnimate from '@/components/global/ScrollAnimate'

export default function Home() {
   return (
      <main className="overflow-x-hidden">
         <ScrollAnimate animation="fade-in" duration={800}>
            <Hero />
         </ScrollAnimate>

         <ScrollAnimate animation="fade-up" duration={800} delay={100}>
            <Categories />
         </ScrollAnimate>

         <ScrollAnimate animation="fade-up" duration={800} delay={100}>
            <Recipes />
         </ScrollAnimate>

         <ScrollAnimate animation="fade-up" duration={900}>
            <More />
         </ScrollAnimate>

         <ScrollAnimate animation="fade-up" duration={800}>
            <Insta />
         </ScrollAnimate>

         <ScrollAnimate animation="fade-up" duration={800}>
            <Advanced />
         </ScrollAnimate>

         <ScrollAnimate animation="scale-in" duration={800}>
            <Subscribe />
         </ScrollAnimate>
      </main>
   )
}
