import Image from 'next/image'
import Link from 'next/link'
import { Award, ChefHat, Heart, Users, CheckCircle, ArrowRight, Star, Smile, Sparkles } from 'lucide-react'
import ScrollAnimate from '@/components/global/ScrollAnimate'
import { Btn } from '@/components/custom/Btn'
import Title from '@/components/custom/Title'
import Text from '@/components/custom/Text'

export const metadata = {
   title: 'About Us | Foodieland',
   description: 'Learn more about the team of chefs, writers, and food lovers behind Foodieland.',
}

export default function AboutPage() {

   const team = [
      {
         name: 'Elvira Shabanova',
         role: 'Founder & Editor-in-Chief',
         image: '/recipes/item-1.jpg',
         bio: 'Passionate about bringing simple, healthy, and premium recipes to home cooks worldwide.',
         socials: { twitter: '#', instagram: '#', linkedin: '#' }
      },
      {
         name: 'Marcus Stone',
         role: 'Culinary Director',
         image: '/recipes/item-3.jpg',
         bio: 'Michelin-starred chef with 15+ years of kitchen experience. Crafting perfect tastes.',
         socials: { twitter: '#', instagram: '#', linkedin: '#' }
      },
      {
         name: 'Sophia Chen',
         role: 'Pastry Specialist & Baker',
         image: '/recipes/item-5.jpg',
         bio: 'Transforming baking into an accessible art for everyone. Sweet tooth enthusiast.',
         socials: { twitter: '#', instagram: '#', linkedin: '#' }
      },
   ]

   const stats = [
      { value: '1.2M+', label: 'Recipes Cooked', icon: ChefHat, bg: 'bg-custom-blue' },
      { value: '250k+', label: 'Happy Home Cooks', icon: Users, bg: 'bg-green-50' },
      { value: '4.9 ★', label: 'Average Recipe Rating', icon: Star, bg: 'bg-amber-50' },
      { value: '150+', label: 'Professional Chefs', icon: Award, bg: 'bg-rose-50' },
   ]

   const values = [
      {
         title: 'Quality First',
         desc: 'We test every recipe multiple times in our test kitchens to guarantee perfect results at your home.',
         icon: CheckCircle,
      },
      {
         title: 'Healthy Living',
         desc: 'Eating delicious food shouldn’t compromise your health. We focus on balanced, nourishing ingredients.',
         icon: Heart,
      },
      {
         title: 'Chef-grade Easy',
         desc: 'We break down complex professional techniques into easy-to-follow, beautiful visual steps.',
         icon: Sparkles,
      },
   ]

   return (
      <main className="flex-1 py-16 md:py-24">
         {/* Breadcrumbs / Title */}
         <div className="container mb-12">
            <ScrollAnimate animation="fade-down" duration={600}>
               <div className="flex flex-col items-center text-center">
                  <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-2">Who We Are</span>
                  <Title text="About Foodieland" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-black" />
                  <div className="h-1.5 w-16 bg-primary rounded-full mt-4"></div>
               </div>
            </ScrollAnimate>
         </div>

         {/* 1. Hero Block: Mission & Vision */}
         <section className="container mb-24 md:mb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
               <div className="lg:col-span-5 space-y-6">
                  <ScrollAnimate animation="fade-right" duration={800} delay={100}>
                     <h3 className="text-2xl md:text-3xl font-bold text-black leading-snug">
                        Everyone can be a chef in their own kitchen. We make it easy.
                     </h3>
                     <Text
                        className="text-base text-black/70 leading-relaxed"
                        text="Foodieland was born out of a simple idea: that premium culinary experiences should not be locked behind restaurant doors. We believe that cooking is a form of art, connection, and joy that belongs in every household."
                     />
                     <Text
                        className="text-base text-black/70 leading-relaxed"
                        text="Our dedicated team of professional culinary chefs, experienced food writers, and passionate home creators work hand-in-hand to bring you delicious, approachable recipes accompanied by step-by-step masterclasses."
                     />
                     <div className="pt-4">
                        <Btn as="Link" href="/recipes" text="Explore Recipes" size="md" color="default" className="inline-flex" />
                     </div>
                  </ScrollAnimate>
               </div>

               <div className="lg:col-span-7">
                  <ScrollAnimate animation="fade-left" duration={800} delay={200}>
                     <div className="relative group">
                        {/* Decorative background shape */}
                        <div className="absolute -inset-4 bg-linear-to-tr from-custom-blue to-green-100 rounded-[40px] -z-10 opacity-70 blur-xl transition-all duration-700 group-hover:scale-105"></div>
                        
                        {/* Elegant Grid Collage */}
                        <div className="grid grid-cols-12 gap-4">
                           <div className="col-span-8 relative rounded-3xl overflow-hidden h-[300px] md:h-[400px] shadow-2xl transition-all duration-700 hover:scale-[1.02]">
                              <Image 
                                 src="/recipes/item-2.jpg" 
                                 alt="Culinary art" 
                                 fill 
                                 className="object-cover transition-transform duration-700 hover:scale-110"
                                 sizes="(max-width: 768px) 100vw, 50vw"
                              />
                           </div>
                           <div className="col-span-4 flex flex-col gap-4">
                              <div className="relative rounded-3xl overflow-hidden h-[142px] md:h-[192px] shadow-lg hover:scale-105 transition-all duration-500">
                                 <Image 
                                    src="/recipes/item-4.jpg" 
                                    alt="Fresh ingredients" 
                                    fill 
                                    className="object-cover"
                                    sizes="(max-width: 768px) 33vw, 20vw"
                                 />
                              </div>
                              <div className="relative rounded-3xl overflow-hidden h-[142px] md:h-[192px] shadow-lg hover:scale-105 transition-all duration-500 bg-custom-blue flex flex-col justify-center items-center p-6 text-center">
                                 <Smile className="w-8 h-8 text-black mb-2 animate-bounce" />
                                 <span className="text-xs md:text-sm font-bold text-black">100% Tested & Approved</span>
                              </div>
                           </div>
                        </div>
                     </div>
                  </ScrollAnimate>
               </div>
            </div>
         </section>

         {/* 2. Stats Section */}
         <section className="bg-custom-blue/40 py-20 mb-24 md:mb-32">
            <div className="container">
               <ScrollAnimate animation="fade-up" duration={800}>
                  <div className="text-center max-w-xl mx-auto mb-16">
                     <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">Our Growing Community</h3>
                     <Text text="Here is a look at what we have achieved together over the past few years with passion and love for gastronomy." />
                  </div>
               </ScrollAnimate>

               <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
                  {stats.map((stat, idx) => {
                     const Icon = stat.icon
                     return (
                        <ScrollAnimate key={idx} animation="scale-in" duration={600} delay={idx * 100}>
                           <div className={`p-8 rounded-[30px] ${stat.bg} shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center group`}>
                              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-md mb-6 transition-transform duration-500 group-hover:rotate-12">
                                 <Icon className="w-7 h-7 text-black" />
                              </div>
                              <span className="text-3xl md:text-4xl font-extrabold text-black tracking-tight mb-2">{stat.value}</span>
                              <span className="text-sm font-medium text-black/60">{stat.label}</span>
                           </div>
                        </ScrollAnimate>
                     )
                  })}
               </div>
            </div>
         </section>

         {/* 3. Core Values Section */}
         <section className="container mb-24 md:mb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
               <div className="lg:col-span-4">
                  <ScrollAnimate animation="fade-right" duration={800}>
                     <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-2 block">Our Philosophy</span>
                     <Title text="What Guides Our Craft" className="text-3xl md:text-4xl font-bold mb-6 text-black" />
                     <Text 
                        className="text-base text-black/70 mb-8"
                        text="We follow a meticulous creative process. From selecting local seasonal products to snapping gorgeous photographs, our focus is always on high quality and user simplicity."
                     />
                     <Btn as="Link" href="/contact" text="Get In Touch" size="sm" color="blue" />
                  </ScrollAnimate>
               </div>

               <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                  {values.map((val, idx) => {
                     const Icon = val.icon
                     return (
                        <ScrollAnimate key={idx} animation="fade-up" duration={800} delay={idx * 150}>
                           <div className="h-full bg-white border border-black/5 hover:border-black/10 rounded-[30px] p-8 shadow-xs hover:shadow-lg transition-all duration-500 flex flex-col">
                              <div className="w-12 h-12 rounded-xl bg-custom-blue flex items-center justify-center mb-6">
                                 <Icon className="w-6 h-6 text-black" />
                              </div>
                              <h4 className="text-lg font-bold text-black mb-3">{val.title}</h4>
                              <p className="text-sm text-black/60 leading-relaxed mt-auto">{val.desc}</p>
                           </div>
                        </ScrollAnimate>
                     )
                  })}
               </div>
            </div>
         </section>

         {/* 4. Our Team / Founders Section */}
         <section className="container mb-24 md:mb-32">
            <ScrollAnimate animation="fade-down" duration={800}>
               <div className="text-center max-w-xl mx-auto mb-16">
                  <span className="text-sm font-semibold tracking-wider text-primary uppercase mb-2 block">The Creators</span>
                  <Title text="Meet Our Passionate Team" className="text-3xl md:text-4xl font-bold mb-4 text-black" />
                  <Text text="The masterminds behind the recipes, photographs, and culinary ideas that reach your screen every single day." />
               </div>
            </ScrollAnimate>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {team.map((member, idx) => (
                  <ScrollAnimate key={idx} animation="fade-up" duration={800} delay={idx * 150}>
                     <div className="group rounded-[30px] overflow-hidden border border-black/5 bg-white shadow-xs hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
                        {/* Profile Image Wrap */}
                        <div className="relative h-[280px] w-full overflow-hidden">
                           <Image 
                              src={member.image} 
                              alt={member.name} 
                              fill 
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 768px) 100vw, 33vw"
                           />
                           {/* Tint Overlay on Hover */}
                           <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Card Content */}
                        <div className="p-8 flex flex-col flex-1">
                           <span className="text-xs font-semibold tracking-wider text-primary uppercase mb-1">{member.role}</span>
                           <h4 className="text-xl font-bold text-black mb-3">{member.name}</h4>
                           <p className="text-sm text-black/60 leading-relaxed mb-6 flex-1">{member.bio}</p>
                           
                           {/* Social Links */}
                           <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                              <Link href="#" className="w-8 h-8 rounded-full bg-black/5 hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300">
                                 <span className="text-xs font-bold font-sans">𝕏</span>
                              </Link>
                              <Link href="#" className="w-8 h-8 rounded-full bg-black/5 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all duration-300">
                                 <span className="text-xs font-bold font-sans">ig</span>
                              </Link>
                              <Link href="#" className="w-8 h-8 rounded-full bg-black/5 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all duration-300">
                                 <span className="text-xs font-bold font-sans">in</span>
                              </Link>
                           </div>
                        </div>
                     </div>
                  </ScrollAnimate>
               ))}
            </div>
         </section>

         {/* 5. CTA Join Us */}
         <section className="container">
            <ScrollAnimate animation="scale-in" duration={800}>
               <div className="bg-[#18392B] rounded-[40px] text-white p-12 md:p-20 relative overflow-hidden text-center max-w-5xl mx-auto shadow-2xl group">
                  {/* Decorative background visual ingredients / leaves floating effect */}
                  <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-12 -translate-y-12 blur-2xl group-hover:scale-120 transition-all duration-700"></div>
                  <div className="absolute bottom-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full translate-x-12 translate-y-12 blur-3xl group-hover:scale-120 transition-all duration-700"></div>

                  <span className="text-emerald-400 font-bold uppercase tracking-wider text-xs md:text-sm mb-4 block">Let's Connect</span>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 max-w-2xl mx-auto leading-tight">
                     Have a Great Recipe or Idea to Share with Us?
                  </h3>
                  <p className="text-emerald-100/70 max-w-xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
                     We are always looking for passionate creators, home chefs, and brands to cooperate with. Reach out today and let's craft something special!
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                     <Btn as="Link" href="/contact" text="Work With Us" size="md" color="blue" className="w-full sm:w-auto shadow-lg hover:shadow-cyan-400/20" />
                     <Btn as="Link" href="/recipes" text="Browse Recipes" size="md" color="default" className="w-full sm:w-auto bg-white text-black hover:bg-white/90 shadow-lg" />
                  </div>
               </div>
            </ScrollAnimate>
         </section>
      </main>
   )
}
