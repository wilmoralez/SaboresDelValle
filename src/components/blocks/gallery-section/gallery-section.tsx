import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useState } from 'react'

type GalleryImage = {
  id: number
  src: string
  alt: string
  category: string
  title: string
}

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('todos')
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const categories = [
    { id: 'todos', name: 'Todos', icon: '📷' },
    { id: 'restaurante', name: 'Restaurante', icon: '🏛️' },
    { id: 'platillos', name: 'Platillos', icon: '🍽️' },
    { id: 'eventos', name: 'Eventos', icon: '🎉' }
  ]

  const galleryImages: GalleryImage[] = [
    // Restaurante
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
      alt: 'Interior del restaurante',
      category: 'restaurante',
      title: 'Ambiente acogedor'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
      alt: 'Comedor principal',
      category: 'restaurante',
      title: 'Comedor principal'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop',
      alt: 'Terraza al aire libre',
      category: 'restaurante',
      title: 'Terraza al aire libre'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop',
      alt: 'Barra de cócteles',
      category: 'restaurante',
      title: 'Barra de cócteles'
    },

    // Platillos
    {
      id: 5,
      src: 'https://www.recetashonduras.com/base/stock/Recipe/pastelitos-de-harina-de-maiz/pastelitos-de-harina-de-maiz_web.jpg',
      alt: 'Pastelitos de Carne',
      category: 'platillos',
      title: 'Pastelitos de Carne'
    },
    {
      id: 6,
      src: 'https://www.elheraldo.hn/binrepository/1200x900/0c0/0d0/none/45933/THVM/foto-andro-rodriguez-4_7432768_20240507135934.png',
      alt: 'Yuca con Chicharrón',
      category: 'platillos',
      title: 'Yuca con Chicharrón'
    },
    {
      id: 7,
      src: 'https://www.buenprovecho.hn/wp-content/uploads/2019/07/4.jpg',
      alt: 'Enchiladas Hondureñas',
      category: 'platillos',
      title: 'Enchiladas Hondureñas'
    },
    {
      id: 8,
      src: 'https://www.laprensa.hn/binrepository/1200x800/0c0/0d0/none/11004/LRNW/pollo-con-tajadas_3496800_20230119065100.jpg',
      alt: 'Pollo con Tajadas',
      category: 'platillos',
      title: 'Pollo con Tajadas'
    },
    {
      id: 9,
      src: 'https://buenprovecho.hn/wp-content/uploads/2022/06/baleadas-kennedy.png',
      alt: 'Baleadas Especial',
      category: 'platillos',
      title: 'Baleadas Especial'
    },
    {
      id: 10,
      src: 'https://www.laprensa.hn/binrepository/1200x900/0c0/0d0/none/11004/TLPM/sopa-de-caracol-plato_10443598_20250410131631.jpg',
      alt: 'Sopa de Caracol',
      category: 'platillos',
      title: 'Sopa de Caracol'
    },

    // Eventos
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop',
      alt: 'Evento corporativo',
      category: 'eventos',
      title: 'Evento corporativo'
    },
    {
      id: 12,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2YV9zkQIc1e1toczJMhBs0xjIh1DCrT2z0w&s',
      alt: 'Celebración especial',
      category: 'eventos',
      title: 'Celebración especial'
    },
    {
      id: 13,
      src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzgPotUU2_Qw6Xn4oGIT25bJ_Wc78sIuUiUw&s',
      alt: 'Cena romántica',
      category: 'eventos',
      title: 'Cena romántica'
    }
  ]

  const filteredImages =
    activeCategory === 'todos' ? galleryImages : galleryImages.filter(img => img.category === activeCategory)

  return (
    <section id='gallery' className='py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto mb-12 flex max-w-2xl flex-col items-center justify-center space-y-4 text-center sm:mb-16 lg:mb-24'>
          <Badge
            variant='outline'
            className='border-red-600 px-4 py-1.5 text-lg font-semibold text-red-600 dark:border-red-500 dark:text-red-400'
          >
            Galería
          </Badge>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>Nuestros momentos</h2>
          <p className='text-muted-foreground text-xl'>
            Descubre la esencia de nuestro restaurante a través de imágenes.
          </p>
        </div>

        {/* Filtros de categoría */}
        <div className='mb-12 flex flex-wrap justify-center gap-3'>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Grid de galería */}
        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {filteredImages.map(image => (
            <Card
              key={image.id}
              className='hover:border-primary group cursor-pointer overflow-hidden rounded-none shadow-none transition-all duration-300'
              onClick={() => setSelectedImage(image)}
            >
              <div className='bg-muted relative overflow-hidden'>
                <img
                  src={image.src}
                  alt={image.alt}
                  className='h-64 w-full object-cover transition-transform duration-300 group-hover:scale-110'
                  loading='lazy'
                />
                <div className='absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
                  <span className='text-sm font-medium text-white'>Ver más</span>
                </div>
              </div>
              <div className='p-4'>
                <p className='text-sm font-medium'>{image.title}</p>
                <p className='text-muted-foreground mt-1 text-xs'>
                  {categories.find(c => c.id === image.category)?.name}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal para ver imagen ampliada */}
        {selectedImage && (
          <div
            className='fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4'
            onClick={() => setSelectedImage(null)}
          >
            <div className='relative w-full max-w-4xl'>
              <img src={selectedImage.src} alt={selectedImage.alt} className='h-auto w-full rounded-lg' />
              <button
                onClick={() => setSelectedImage(null)}
                className='absolute top-4 right-4 text-2xl text-white hover:opacity-70'
              >
                ✕
              </button>
              <div className='absolute right-0 bottom-4 left-0 bg-black/50 p-2 text-center text-white'>
                <p className='font-medium'>{selectedImage.title}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default GallerySection
