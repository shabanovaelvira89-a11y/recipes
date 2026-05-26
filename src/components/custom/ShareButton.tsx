'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, Share2, Copy, Check, MessageCircle } from 'lucide-react'

interface ShareButtonProps {
   recipeTitle: string
}

export default function ShareButton({ recipeTitle }: ShareButtonProps) {
   const [isShareOpen, setIsShareOpen] = useState(false)
   const [copied, setCopied] = useState(false)
   const shareRef = useRef<HTMLDivElement>(null)

   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (shareRef.current && !shareRef.current.contains(event.target as Node)) {
            setIsShareOpen(false)
         }
      }
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
         document.removeEventListener('mousedown', handleClickOutside)
      }
   }, [])

   const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
   const shareTitle = `Попробуйте этот вкусный рецепт: ${recipeTitle} | Foodieland`

   const handleCopy = async () => {
      try {
         await navigator.clipboard.writeText(shareUrl)
         setCopied(true)
         setTimeout(() => setCopied(false), 2000)
      } catch (err) {
         console.error('Failed to copy text: ', err)
      }
   }

   const shareOptions = [
      {
         name: 'Telegram',
         icon: <Send className="w-4 h-4 text-sky-500" />,
         url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`
      },
      {
         name: 'ВКонтакте',
         icon: <span className="text-xs font-bold text-blue-600 font-sans">VK</span>,
         url: `https://vk.com/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`
      },
      {
         name: 'WhatsApp',
         icon: <MessageCircle className="w-4 h-4 text-emerald-500" />,
         url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`
      },
      {
         name: 'Facebook',
         icon: <span className="text-xs font-bold text-blue-800 font-sans">FB</span>,
         url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
      }
   ]

   return (
      <div className="relative inline-block" ref={shareRef}>
         <button
            onClick={() => setIsShareOpen(!isShareOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 hover:bg-gray-50 active:scale-95 transition-all text-sm font-semibold text-black/70 hover:text-black cursor-pointer shadow-xs"
         >
            <Share2 className="w-4 h-4 text-black/60 group-hover:text-black transition-colors" />
            SHARE
         </button>

         {/* Dropdown Menu */}
         {isShareOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-black/5 shadow-2xl p-2 z-50 animate-fade-in-up duration-200">
               <div className="px-3 py-1.5 text-xs font-bold text-black/40 uppercase tracking-wider border-b border-black/5 mb-1.5">
                  Share recipe
               </div>
               
               <ul className="space-y-1">
                  {shareOptions.map((opt) => (
                     <li key={opt.name}>
                        <a
                           href={opt.url}
                           target="_blank"
                           rel="noopener noreferrer"
                           className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-black/70 hover:text-black hover:bg-black/5 transition-all"
                           onClick={() => setIsShareOpen(false)}
                        >
                           <div className="w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center shrink-0">
                              {opt.icon}
                           </div>
                           <span className="font-medium">{opt.name}</span>
                        </a>
                     </li>
                  ))}
                  
                  <li>
                     <button
                        onClick={handleCopy}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-black/70 hover:text-black hover:bg-black/5 transition-all text-left cursor-pointer"
                     >
                        <div className="w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center shrink-0">
                           {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-black/60" />}
                        </div>
                        <span className="font-medium">{copied ? 'Copied!' : 'Copy Link'}</span>
                     </button>
                  </li>
               </ul>
            </div>
         )}
      </div>
   )
}
