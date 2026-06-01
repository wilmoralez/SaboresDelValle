import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

type MenuItem = {
  id: number
  name: string
  description: string
  price: string
  rating: number
  image: string
  tags: string[]
}

type MenuCategory = {
  title: string
  icon: string
  items: MenuItem[]
}

type MenuSectionProps = {
  menuData: Record<string, MenuCategory>
}

// Componente de estrellas simple sin colores personalizados
const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className='flex items-center gap-0.5'>
      {[...Array(fullStars)].map((_, i) => (
        <svg
          key={`full-${i}`}
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 24 24'
          fill='currentColor'
          className='h-4 w-4 text-yellow-500'
        >
          <path
            fillRule='evenodd'
            d='M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z'
            clipRule='evenodd'
          />
        </svg>
      ))}
      {hasHalfStar && (
        <svg
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 24 24'
          fill='currentColor'
          className='h-4 w-4 text-yellow-500'
        >
          <defs>
            <linearGradient id='halfGradient'>
              <stop offset='50%' stopColor='currentColor' />
              <stop offset='50%' stopColor='#e5e7eb' />
            </linearGradient>
          </defs>
          <path
            fill='url(#halfGradient)'
            fillRule='evenodd'
            d='M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z'
            clipRule='evenodd'
          />
        </svg>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <svg
          key={`empty-${i}`}
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.5'
          className='text-muted-foreground h-4 w-4'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z'
          />
        </svg>
      ))}
      <span className='text-muted-foreground ml-1 text-xs'>({rating})</span>
    </div>
  )
}

const MenuSection = ({ menuData }: MenuSectionProps) => {
  const categories = Object.entries(menuData)
  const [activeCategory, setActiveCategory] = useState<string>('')

  // Detectar qué categoría está visible en el viewport
  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map(([key]) => document.getElementById(key))
      const scrollPosition = window.scrollY + 200 // offset para el header sticky

      for (const section of sections) {
        if (section) {
          const sectionTop = section.offsetTop
          const sectionBottom = sectionTop + section.offsetHeight
          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveCategory(section.id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Ejecutar al montar
    return () => window.removeEventListener('scroll', handleScroll)
  }, [categories])

  const scrollToCategory = (key: string) => {
    const element = document.getElementById(key)
    if (element) {
      const offset = 100
      const elementPosition = element.offsetTop - offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section id='menu-section' className='py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Encabezado - IGUAL QUE POPULAR DISHES */}
        <div className='mx-auto mb-12 flex max-w-2xl flex-col items-center justify-center space-y-4 text-center sm:mb-16 lg:mb-24'>
          <Badge
            variant='outline'
            className='border-red-600 px-4 py-1.5 text-lg font-semibold text-red-600 dark:border-red-500 dark:text-red-400'
          >
            Nuestro Menú
          </Badge>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>Descubre nuestros platos</h2>
          <p className='text-muted-foreground text-xl'>
            Elaborados con amor, pasión e ingredientes frescos que están esperando por ti.
          </p>
        </div>

        {/* Barra de navegación STICKY */}
        <div className='bg-background/95 sticky top-20 z-10 mb-8 rounded-lg border px-4 py-3 shadow-sm backdrop-blur-sm'>
          <div className='flex flex-wrap justify-center gap-2'>
            {categories.map(([key, category]) => (
              <button
                key={key}
                onClick={() => scrollToCategory(key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeCategory === key
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {category.icon} {category.title}
              </button>
            ))}
          </div>
        </div>

        {/* Renderizado de categorías */}
        {categories.map(([key, category]) => (
          <div id={key} key={key} className='mb-16 scroll-mt-24'>
            <div className='mb-6 flex items-center gap-3'>
              <h3 className='text-2xl font-semibold md:text-3xl'>
                {category.icon} {category.title}
              </h3>
              <Badge variant='secondary'>{category.items.length} platos</Badge>
            </div>
            <Separator className='mb-6' />

            <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
              {category.items.map(item => (
                <Card
                  key={item.id}
                  className='hover:border-primary flex flex-col overflow-hidden rounded-none shadow-none transition-colors duration-300'
                >
                  {/* Contenedor de imagen con tamaño fijo */}
                  <div className='bg-muted relative h-48 w-full overflow-hidden'>
                    <img
                      src={item.image}
                      alt={item.name}
                      className='h-full w-full object-cover transition-transform duration-500 hover:scale-105'
                      loading='lazy'
                    />
                    <Badge className='absolute top-2 right-2' variant='secondary'>
                      {item.tags[0]}
                    </Badge>
                  </div>

                  {/* Contenido de la tarjeta */}
                  <div className='flex flex-grow flex-col space-y-3 px-6 py-5'>
                    <div className='flex items-start justify-between'>
                      <CardTitle className='text-lg'>{item.name}</CardTitle>
                      <span className='text-lg font-bold'>{item.price}</span>
                    </div>
                    <StarRating rating={item.rating} />
                    <Separator />
                    <div className='text-muted-foreground flex-grow'>
                      <p className='text-sm'>{item.description}</p>
                      <div className='mt-3 flex flex-wrap gap-2'>
                        {item.tags.slice(1).map((tag, idx) => (
                          <Badge key={idx} variant='secondary' className='text-xs'>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MenuSection
