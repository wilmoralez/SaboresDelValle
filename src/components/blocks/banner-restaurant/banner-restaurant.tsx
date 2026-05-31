'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const BannerRestaurant = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      className={cn(
        'relative w-full pt-20 pb-12 transition-all duration-300 ease-out',
        'bg-gradient-to-br from-primary/10 via-primary/5 to-transparent',
        'before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:from-primary/5 before:to-transparent'
      )}
    >
      <div
        className={cn(
          'mx-auto flex flex-col items-center justify-center gap-6 px-4 text-center transition-all duration-300',
          'sm:px-6 lg:px-8',
          isScrolled ? 'opacity-60 scale-95' : 'opacity-100 scale-100'
        )}
      >
        <div className='space-y-4'>
          <h1
            className={cn(
              'text-4xl font-bold leading-tight tracking-tight text-foreground',
              'sm:text-5xl md:text-6xl lg:text-7xl',
              'bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-primary/60'
            )}
          >
            Sabores del Valle
          </h1>

          <p className='text-lg sm:text-xl text-muted-foreground font-medium'>
            Disfruta de la mejor experiencia culinaria hondureña 
          </p>
        </div>

        <div className='flex items-center gap-2 text-primary/60'>
          <div className='h-px w-8 bg-primary/40' />
          <span className='text-sm font-medium uppercase tracking-wider'>Cocina Auténtica</span>
          <div className='h-px w-8 bg-primary/40' />
        </div>
      </div>
    </section>
  )
}

export default BannerRestaurant
