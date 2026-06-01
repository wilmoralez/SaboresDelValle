'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { cn } from '@/lib/utils'

const BannerRestaurant = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const [isHover, setIsHover] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)

    setPointer({ x, y })
  }

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 })
    setIsHover(false)
  }

  const handleMouseEnter = () => {
    setIsHover(true)
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'relative w-full overflow-hidden pt-20 pb-12 transition-all duration-300 ease-out',
        'from-primary/10 via-primary/5 bg-gradient-to-br to-transparent',
        'before:from-primary/5 before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-b before:to-transparent'
      )}
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden',
          'before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_var(--x)_var(--y),rgba(255,255,255,0.35),transparent_30%)] before:opacity-0 before:transition-opacity before:duration-500',
          isHover && 'before:opacity-100'
        )}
        style={{ '--x': `${50 + pointer.x * 20}%`, '--y': `${50 + pointer.y * 20}%` } as React.CSSProperties}
      />

      <div
        className={cn(
          'mx-auto flex flex-col items-center justify-center gap-6 px-4 text-center transition-all duration-300',
          'sm:px-6 lg:px-8',
          isScrolled ? 'scale-95 opacity-60' : 'scale-100 opacity-100'
        )}
      >
        <div className='space-y-4'>
          <h1
            className={cn(
              'text-foreground text-4xl leading-tight font-bold tracking-tight transition-transform duration-500 ease-out',
              'sm:text-5xl md:text-6xl lg:text-7xl',
              'from-primary via-primary/80 to-primary/60 bg-gradient-to-r bg-clip-text text-transparent'
            )}
            style={{
              transform: `translate3d(${pointer.x * 12}px, ${pointer.y * 8}px, 0) scale(${isHover ? 1.02 : 1})`
            }}
          >
            Sabores del Valle
          </h1>
          <h2
            className='text-primary text-lg font-medium tracking-wide uppercase transition-transform duration-500 ease-out sm:text-xl'
            style={{ transform: `translate3d(${pointer.x * 6}px, ${pointer.y * 4}px, 0)` }}
          >
            ¡El verdadero sabor de nuestra tierra!
          </h2>

          <p
            className='text-muted-foreground text-lg font-medium transition-transform duration-500 ease-out sm:text-xl'
            style={{ transform: `translate3d(${pointer.x * 4}px, ${pointer.y * 3}px, 0)` }}
          >
            Disfruta de la auténtica cocina hondureña en Sabores del Valle, hecha con el amor y la tradición de nuestro
            hogar.
          </p>
        </div>

        <div
          className='text-primary/60 flex items-center gap-2 transition-transform duration-500 ease-out'
          style={{ transform: `translate3d(${pointer.x * 8}px, ${pointer.y * 5}px, 0)` }}
        >
          <div className='bg-primary/40 h-px w-8' />
          <span className='text-sm font-medium tracking-wider uppercase'>Cocina Auténtica</span>
          <div className='bg-primary/40 h-px w-8' />
        </div>
      </div>
    </section>
  )
}

export default BannerRestaurant
