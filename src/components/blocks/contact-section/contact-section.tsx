import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

type ContactFormData = {
  name: string
  email: string
  subject: string
  message: string
}

const ContactSection = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [errors, setErrors] = useState<Partial<ContactFormData>>({})

  const validateForm = () => {
    const newErrors: Partial<ContactFormData> = {}

    if (!formData.name.trim()) newErrors.name = 'Nombre requerido'
    if (!formData.email.trim()) newErrors.email = 'Email requerido'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido'
    if (!formData.message.trim()) newErrors.message = 'Mensaje requerido'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      console.log('Mensaje enviado:', formData)
      alert('¡Mensaje enviado con éxito! Te responderemos pronto.')
      setFormData({ name: '', email: '', subject: '', message: '' })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }

  const contactInfo = [
    { icon: '📍', title: 'Dirección', detail: '802 Perston Rd, Maine, 96812, USA' },
    { icon: '📞', title: 'Teléfono', detail: '+1 (123) 456-7890' },
    { icon: '✉️', title: 'Email', detail: 'info@seliziakitchen.com' },
    { icon: '⏰', title: 'Horario', detail: 'Lun-Dom: 12:00 - 22:00' }
  ]

  const socialNetworks = [
    { name: 'Instagram', icon: '📸', url: '#' },
    { name: 'Facebook', icon: '👍', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'TikTok', icon: '🎵', url: '#' }
  ]

  return (
    <section id='contact' className='py-8 sm:py-16 lg:py-24'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto mb-12 flex max-w-2xl flex-col items-center justify-center space-y-4 text-center sm:mb-16 lg:mb-24'>
          <Badge variant='outline' className='text-sm font-normal'>
            Contacto
          </Badge>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>Contáctanos</h2>
          <p className='text-muted-foreground text-xl'>
            Estamos aquí para ayudarte. Escríbenos o visítanos en nuestro restaurante.
          </p>
        </div>

        <div className='grid gap-8 lg:grid-cols-2'>
          {/* Formulario de contacto */}
          <Card className='overflow-hidden rounded-none shadow-none hover:border-primary transition-colors duration-300'>
            <div className='space-y-6 p-6'>
              <h3 className='text-xl font-semibold'>Envíanos un mensaje</h3>
              <Separator />
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                  <label htmlFor='name' className='block text-sm font-medium mb-1'>
                    Nombre *
                  </label>
                  <Input
                    id='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Juan Pérez'
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor='email' className='block text-sm font-medium mb-1'>
                    Email *
                  </label>
                  <Input
                    id='email'
                    type='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='juan@ejemplo.com'
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor='subject' className='block text-sm font-medium mb-1'>
                    Asunto
                  </label>
                  <Input
                    id='subject'
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder='¿En qué podemos ayudarte?'
                  />
                </div>

                <div>
                  <label htmlFor='message' className='block text-sm font-medium mb-1'>
                    Mensaje *
                  </label>
                  <textarea
                    id='message'
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className='w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                    placeholder='Escribe tu mensaje aquí...'
                  />
                  {errors.message && <p className='text-red-500 text-xs mt-1'>{errors.message}</p>}
                </div>

                <Button type='submit' variant='default' className='w-full'>
                  Enviar mensaje
                </Button>
              </form>
            </div>
          </Card>

          {/* Información de contacto */}
          <div className='space-y-6'>
            <Card className='overflow-hidden rounded-none shadow-none hover:border-primary transition-colors duration-300'>
              <div className='space-y-4 p-6'>
                <h3 className='text-xl font-semibold'>Información de contacto</h3>
                <Separator />
                <div className='space-y-4'>
                  {contactInfo.map((info, idx) => (
                    <div key={idx} className='flex gap-3 items-start'>
                      <span className='text-2xl'>{info.icon}</span>
                      <div>
                        <p className='font-medium'>{info.title}</p>
                        <p className='text-sm text-muted-foreground'>{info.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className='overflow-hidden rounded-none shadow-none hover:border-primary transition-colors duration-300'>
              <div className='space-y-4 p-6'>
                <h3 className='text-xl font-semibold'>Síguenos en redes</h3>
                <Separator />
                <div className='flex gap-4'>
                  {socialNetworks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      className='flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors'
                    >
                      <span className='text-2xl'>{social.icon}</span>
                      <span className='text-xs text-muted-foreground'>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </Card>

            {/* Mapa */}
            <Card className='overflow-hidden rounded-none shadow-none hover:border-primary transition-colors duration-300'>
              <div className='space-y-4 p-6'>
                <h3 className='text-xl font-semibold'>Ubicación</h3>
                <Separator />
                <div className='aspect-video w-full bg-muted rounded-lg overflow-hidden'>
                  <iframe
                    src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bbd9b0b%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1644262071846!5m2!1sen!2sus'
                    width='100%'
                    height='100%'
                    style={{ border: 0 }}
                    allowFullScreen
                    loading='lazy'
                    title='Ubicación del restaurante'
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
