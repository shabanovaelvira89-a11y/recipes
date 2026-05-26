'use client'

import React, { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface ScrollAnimateProps {
   children: React.ReactNode
   className?: string
   animation?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale-in' | 'fade-in'
   duration?: number // in ms
   delay?: number // in ms
   threshold?: number
   once?: boolean
}

export default function ScrollAnimate({
   children,
   className,
   animation = 'fade-up',
   duration = 800,
   delay = 0,
   threshold = 0.05,
   once = true,
}: ScrollAnimateProps) {
   const [isIntersecting, setIsIntersecting] = useState(false)
   const ref = useRef<HTMLDivElement>(null)

   useEffect(() => {
      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) {
               setIsIntersecting(true)
               if (once && ref.current) {
                  observer.unobserve(ref.current)
               }
            } else if (!once) {
               setIsIntersecting(false)
            }
         },
         { threshold }
      )

      if (ref.current) {
         observer.observe(ref.current)
      }

      return () => {
         if (ref.current) {
            observer.unobserve(ref.current)
         }
      }
   }, [threshold, once])

   const animationStyles = {
      transitionDuration: `${duration}ms`,
      transitionDelay: `${delay}ms`,
   }

   const getAnimationClass = () => {
      if (isIntersecting) {
         return 'opacity-100 translate-x-0 translate-y-0 scale-100'
      }

      switch (animation) {
         case 'fade-up':
            return 'opacity-0 translate-y-12'
         case 'fade-down':
            return 'opacity-0 -translate-y-12'
         case 'fade-left':
            return 'opacity-0 translate-x-12'
         case 'fade-right':
            return 'opacity-0 -translate-x-12'
         case 'scale-in':
            return 'opacity-0 scale-95'
         case 'fade-in':
         default:
            return 'opacity-0'
      }
   }

   return (
      <div
         ref={ref}
         className={cn('transition-all ease-out', getAnimationClass(), className)}
         style={animationStyles}
      >
         {children}
      </div>
   )
}
