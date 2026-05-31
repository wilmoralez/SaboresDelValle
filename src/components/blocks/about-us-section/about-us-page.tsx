import type { ComponentType } from 'react'

import { Badge } from '@/components/ui/badge'

type Stat = {
  icon: ComponentType
  value: string
  description: string[]
}

const AboutUs = ({ stats }: { stats: Stat[] }) => {
  return (
    <section
      id='about-us'
      className='before:bg-muted relative py-8 before:absolute before:inset-0 before:-z-10 before:skew-y-3 sm:py-16 lg:py-24'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mx-auto mb-12 flex max-w-3xl flex-col items-center justify-center space-y-4 text-center md:mb-16 lg:mb-24'>
          <Badge variant='outline' className='text-sm font-normal'>
            Nosotros
          </Badge>
          <h2 className='text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl'>Nuestra historia y logros</h2>
          <p className='text-muted-foreground text-xl'>
            En Sabores del Valle, cada plato cuenta una historia. Con años de dedicacion y una pasión por buena comida hemos transformado
            el arte de cocinar en una experiencia inolvidable.
          </p>

          <div className='mt-8 max-w-2xl space-y-4 text-left'>
            <p className='leading-relaxed text-lg text-muted-foreground'>
              Todo comenzó con el sueño de llevar el auténtico sabor de Honduras a cada mesa. En una pequeña cocina familiar, entre recetas heredadas de generaciones y el aroma del maíz, nacieron los primeros platillos que hoy nos representan. Con dedicación, cariño y orgullo por nuestras raíces, fuimos creciendo hasta convertirnos en un espacio donde cada persona puede sentirse como en casa.
            </p>
            <p className='leading-relaxed text-lg text-muted-foreground'>
              Hoy, seguimos cocinando con el mismo corazón de siempre, sirviendo comida hondureña hecha con tradición, sabor y amor en cada plato.
            </p>
          </div>
        </div>

        {/* Video player and stats */}
        <div className='relative mb-8 h-full w-full sm:mb-16 lg:mb-24'>
          <img
            src='/images/about-us.webp'
            alt='About us illustration'
            className='h-full w-full object-cover'
            loading='lazy'
          />

          {/* Stats card overlapping the video section */}
          <div className='bg-background grid gap-10 border p-8 sm:max-lg:grid-cols-2 lg:absolute lg:-bottom-25 lg:left-1/2 lg:w-3/4 lg:-translate-x-1/2 lg:grid-cols-4 lg:px-10'>
            {stats.map((stat, index) => (
              <div key={index} className='flex flex-col items-center justify-center gap-2.5 text-center'>
                <div className='flex size-7 items-center justify-center [&>svg]:size-7'>
                  <stat.icon />
                </div>
                <span className='text-2xl font-semibold'>{stat.value}</span>
                <p className='text-muted-foreground text-lg'>
                  {stat.description[0]} <br /> {stat.description[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
