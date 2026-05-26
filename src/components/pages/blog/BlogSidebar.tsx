import React from 'react';
import Image from 'next/image';

const TASTY_RECIPES = [
  {
    title: "Chicken Meatballs with Cream Cheese",
    author: "By Andreas Paula",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=150&auto=format&fit=crop"
  },
  {
    title: "Traditional Bolognaise Ragu",
    author: "By Andreas Paula",
    image: "https://images.unsplash.com/photo-1622973536968-3ead9e780960?q=80&w=150&auto=format&fit=crop"
  },
  {
    title: "Pork and Chive Chinese Dumplings",
    author: "By Andreas Paula",
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=150&auto=format&fit=crop"
  }
];

export const BlogSidebar = () => {
  return (
    <aside className="w-full lg:w-[400px] flex flex-col gap-10">
      <div>
        <h2 className="text-3xl font-bold mb-8">Tasty Recipes</h2>
        <div className="flex flex-col gap-6">
          {TASTY_RECIPES.map((recipe, index) => (
            <div key={index} className="flex gap-4 items-center group cursor-pointer">
              <div className="relative w-44 h-32 rounded-2xl overflow-hidden shrink-0">
                <Image 
                  src={recipe.image} 
                  alt={recipe.title} 
                  fill 
                  className="object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-black/70 transition-colors">
                  {recipe.title}
                </h3>
                <p className="text-gray-400 text-sm">{recipe.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative aspect-[1/1.2] rounded-3xl overflow-hidden bg-emerald-900 flex flex-col items-center justify-center p-8 text-center text-white">
        {/* Background pattern or decoration can be added here */}
        <div className="z-10 flex flex-col items-center">
            <h2 className="text-2xl font-bold italic mb-6 leading-tight">
                Don't forget to eat healthy food
            </h2>
            <div className="relative w-48 h-48 mb-6">
                 <Image 
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=300&auto=format&fit=crop" 
                    alt="Healthy food" 
                    fill 
                    className="object-cover rounded-full border-4 border-white/20"
                />
            </div>
            <p className="text-white/60 text-sm">www.foodieland.com</p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-transparent to-black/20" />
      </div>
    </aside>
  );
};
