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
    { id: 1, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop', alt: 'Interior del restaurante', category: 'restaurante', title: 'Ambiente acogedor' },
    { id: 2, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop', alt: 'Comedor principal', category: 'restaurante', title: 'Comedor principal' },
    { id: 3, src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop', alt: 'Terraza al aire libre', category: 'restaurante', title: 'Terraza al aire libre' },
    { id: 4, src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop', alt: 'Barra de cócteles', category: 'restaurante', title: 'Barra de cócteles' },

    // Platillos
    { id: 5, src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop', alt: 'Plato gourmet', category: 'platillos', title: 'Especialidad de la casa' },
    { id: 6, src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop', alt: 'Pizza artesanal', category: 'platillos', title: 'Pizza artesanal' },
    { id: 7, src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=400&fit=crop', alt: 'Postre delicioso', category: 'platillos', title: 'Postre delicioso' },
    { id: 8, src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop', alt: 'Ensalada fresca', category: 'platillos', title: 'Ensalada fresca' },
    { id: 9, src: 'https://images.unsplash.com/photo-1563379091339-03b21a4a5f3b?w=600&h=400&fit=crop', alt: 'Cóctel exclusivo', category: 'platillos', title: 'Cóctel exclusivo' },
    { id: 10, src: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop', alt: 'Mariscos frescos', category: 'platillos', title: 'Mariscos frescos' },

    // Eventos
    { id: 11, src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&h=400&fit=crop', alt: 'Evento corporativo', category: 'eventos', title: 'Evento corporativo' },
    { id: 12, src: 'https://images.unsplash.com/photo-1464366400600-7168b7af5103?w=600&h=400&fit=crop', alt: 'Celebración especial', category: 'eventos', title: 'Celebración especial' },
    { id: 13, src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop', alt: 'Cena romántica', category: 'eventos', title: 'Cena romántica' }
  ]

  const filteredImages = activeCategory === 'todos'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory)

  return (
    <section id='gallery' className='py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto mb-12 flex max-w-2xl flex-col items-center justify-center space-y-4 text-center sm:mb-16 lg:mb-24'>
          <Badge variant='outline' className='text-sm font-normal'>
            Galería
          </Badge>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>Nuestros momentos</h2>
          <p className='text-muted-foreground text-xl'>
            Descubre la esencia de nuestro restaurante a través de imágenes.
          </p>
        </div>

        {/* Filtros de categoría */}
        <div className='flex flex-wrap justify-center gap-3 mb-12'>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full transition-all duration-200 text-sm font-medium ${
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
          {filteredImages.map((image) => (
            <Card
              key={image.id}
              className='overflow-hidden rounded-none shadow-none hover:border-primary transition-all duration-300 cursor-pointer group'
              onClick={() => setSelectedImage(image)}
            >
              <div className='relative bg-muted overflow-hidden'>
                <img
                  src={image.src}
                  alt={image.alt}
                  className='h-64 w-full object-cover group-hover:scale-110 transition-transform duration-300'
                  loading='lazy'
                />
                <div className='absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center'>
                  <span className='text-white text-sm font-medium'>Ver más</span>
                </div>
              </div>
              <div className='p-4'>
                <p className='text-sm font-medium'>{image.title}</p>
                <p className='text-xs text-muted-foreground mt-1'>
                  {categories.find(c => c.id === image.category)?.name}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal para ver imagen ampliada */}
        {selectedImage && (
          <div
            className='fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4'
            onClick={() => setSelectedImage(null)}
          >
            <div className='relative max-w-4xl w-full'>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className='w-full h-auto rounded-lg'
              />
              <button
                onClick={() => setSelectedImage(null)}
                className='absolute top-4 right-4 text-white text-2xl hover:opacity-70'
              >
                ✕
              </button>
              <div className='absolute bottom-4 left-0 right-0 text-center text-white bg-black/50 p-2'>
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
