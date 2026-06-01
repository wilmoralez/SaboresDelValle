'use client'

import { useState, type ComponentType } from 'react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

type Stat = {
  icon: ComponentType
  value: string
  description: string[]
}

type TeamMember = {
  name: string
  role: string
  image: string
  bio: string
}

type GalleryPhoto = {
  id: number
  src: string
  alt: string
  caption: string
}

const AboutUs = ({ stats }: { stats: Stat[] }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null)

  const teamMembers: TeamMember[] = [
    {
      name: 'María López',
      role: 'Chef Principal',
      image: 'https://img.freepik.com/foto-gratis/chef-mujer-vertiendo-comida-placa_23-2148763152.jpg',
      bio: 'Combina recetas tradicionales con técnicas modernas.'
    },
    {
      name: 'Carlos Mendoza',
      role: 'Gerente de Sala',
      image:
        'https://thumbs.dreamstime.com/b/african-american-marketing-specialist-seated-laptop-clipboard-reviewing-startup-company-analysis-black-male-manager-446761031.jpg',
      bio: 'Atención y cuidado en cada servicio.'
    },
    {
      name: 'Ana Torres',
      role: 'Pastelera',
      image: 'https://thumbs.dreamstime.com/b/chef-de-reposter%C3%ADa-de-la-mujer-que-prepara-el-desierto-65338238.jpg',
      bio: 'Postres con toque casero y creativo.'
    },
    {
      name: 'Luis Gómez',
      role: 'Encargado de Cocina',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoEbkaEXLJ1zmSUJSaPC7SrEQw70RoaXONwg&s',
      bio: 'Controla calidad y procesos en cocina.'
    }
  ]

  const galleryPhotos: GalleryPhoto[] = [
    {
      id: 1,
      src: 'https://cdn.shopify.com/s/files/1/0791/0916/1144/files/mesa-perfecta-para-restaurantes-familiares-casa-ferro-4-1024x683.jpg',
      alt: 'Hecha para compartir juntos',
      caption: 'Nuestra Mesa Familiar'
    },
    {
      id: 2,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI2zzzSztRiLq8JKHIwi9XfpXeDysFMi-vZg&s',
      alt: 'Vistas perfectas y aire puro',
      caption: 'El Balcón del Valle'
    },
    {
      id: 3,
      src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/7d/bc/af/nuestro-patio-por-la.jpg?w=500&h=-1&s=1',
      alt: 'Detalles llenos de nuestra historia',
      caption: 'Rincón Artesanal'
    },
    {
      id: 4,
      src: 'https://media-cdn.tripadvisor.com/media/photo-s/0f/60/7a/dc/cocina-abierta-al-restaurante.jpg',
      alt: 'Donde ocurre la magia',
      caption: 'La Cocina Abierta'
    }
  ]

  return (
    <section
      id='about-us'
      className='before:bg-muted relative py-8 before:absolute before:inset-0 before:-z-10 before:skew-y-3 sm:py-16 lg:py-24'
    >
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        {/* Header */}
        <div className='mx-auto mb-12 flex max-w-3xl flex-col items-center justify-center space-y-4 text-center md:mb-16 lg:mb-24'>
          <Badge
            variant='outline'
            className='border-red-600 px-4 py-1.5 text-lg font-semibold text-red-600 dark:border-red-500 dark:text-red-400'
          >
            Nosotros
          </Badge>
          <h2 className='text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl'>Nuestra historia y logros</h2>
          <p className='text-muted-foreground text-xl'>
            En Sabores del Valle, cada plato cuenta una historia. Con años de dedicacion y una pasión por buena comida
            hemos transformado el arte de cocinar en una experiencia inolvidable.
          </p>

          <div className='mt-8 max-w-2xl space-y-4'>
            <p className='text-muted-foreground text-justify text-lg leading-relaxed'>
              Todo comenzó con el sueño de llevar el auténtico sabor de Honduras a cada mesa. En una pequeña cocina
              familiar, entre recetas heredadas de generaciones y el aroma del maíz, nacieron los primeros platillos que
              hoy nos representan. Con dedicación, cariño y orgullo por nuestras raíces, fuimos creciendo hasta
              convertirnos en un espacio donde cada persona puede sentirse como en casa.
            </p>
            <p className='text-muted-foreground text-justify text-lg leading-relaxed'>
              Hoy, seguimos cocinando con el mismo corazón de siempre, sirviendo comida hondureña hecha con tradición,
              sabor y amor en cada plato.
            </p>
          </div>
        </div>

        {/* Video player and stats */}
        <div className='relative mb-8 h-full w-full sm:mb-16 lg:mb-24'>
          <img
            src='https://honduras.un.org/sites/default/files/styles/large/public/2021-11/IMG-20211119-WA0020.jpg?h=c1a03089&itok=hKbFPKN_'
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

        {/* Equipo: colocado debajo de la imagen y stats */}
        <div className='border-border bg-background mt-35 rounded-[1.5rem] border p-8 shadow-sm'>
          <div className='mb-6 flex items-center gap-3'>
            <Badge
              variant='outline'
              className='border-red-600 px-4 py-1.5 text-lg font-semibold text-red-600 dark:border-red-500 dark:text-red-400'
            >
              Equipo
            </Badge>
          </div>

          <h3 className='mb-4 text-2xl font-semibold'>El equipo que da vida a SABORES DEL VALLE</h3>
          <p className='text-muted-foreground mb-6'>
            Nuestro equipo combina experiencia, creatividad y calidez para brindarte una experiencia única.
          </p>

          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {teamMembers.map(member => (
              <Card
                key={member.name}
                className='group border-border bg-muted cursor-pointer overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg'
              >
                <CardContent className='p-4'>
                  <div className='overflow-hidden rounded-xl'>
                    <img
                      src={member.image}
                      alt={member.name}
                      className='h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105'
                      loading='lazy'
                    />
                  </div>
                  <div className='mt-3'>
                    <h4 className='text-lg font-semibold'>{member.name}</h4>
                    <p className='text-primary text-sm'>{member.role}</p>
                    <p className='text-muted-foreground mt-2 text-sm'>{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Fotos del local: galería interactiva */}
        <div className='border-border bg-background mt-12 rounded-[1.5rem] border p-8 shadow-sm'>
          <div className='mb-6 flex items-center justify-between'>
            <div>
              <Badge
                variant='outline'
                className='border-red-600 px-4 py-1.5 text-lg font-semibold text-red-600 dark:border-red-500 dark:text-red-400'
              >
                Local
              </Badge>
              <h3 className='mt-3 text-2xl font-semibold'>Explorá nuestro rincón</h3>
            </div>
            <span className='bg-primary/10 text-primary inline-flex rounded-full px-4 py-2 text-sm font-medium'>
              Sentite como en casa
            </span>
          </div>

          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {galleryPhotos.map(photo => (
              <Card
                key={photo.id}
                className='group border-border bg-muted cursor-pointer overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg'
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className='relative overflow-hidden'>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className='h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110'
                    loading='lazy'
                  />
                  <div className='absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
                    <span className='text-sm font-medium text-white'>:)</span>
                  </div>
                </div>
                <CardContent className='p-4'>
                  <p className='font-semibold'>{photo.caption}</p>
                  <Separator />
                  <p className='text-muted-foreground mt-2 text-sm'>{photo.alt}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedPhoto && (
            <div
              className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4'
              onClick={() => setSelectedPhoto(null)}
            >
              <div className='bg-background relative w-full max-w-4xl overflow-hidden rounded-2xl'>
                <img src={selectedPhoto.src} alt={selectedPhoto.alt} className='h-auto w-full object-cover' />
                <button
                  type='button'
                  onClick={e => {
                    e.stopPropagation()
                    setSelectedPhoto(null)
                  }}
                  className='absolute top-4 right-4 rounded-full bg-black/70 px-3 py-2 text-xl text-white'
                >
                  ✕
                </button>
                <div className='p-6'>
                  <h4 className='text-xl font-semibold'>{selectedPhoto.caption}</h4>
                  <p className='text-muted-foreground mt-2 text-sm'>{selectedPhoto.alt}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default AboutUs
