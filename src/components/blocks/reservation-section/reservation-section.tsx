import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

type ReservationFormData = {
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: string
  message: string
}

const ReservationsSection = () => {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  })

  const [errors, setErrors] = useState<Partial<ReservationFormData>>({})

  const validateForm = () => {
    const newErrors: Partial<ReservationFormData> = {}

    if (!formData.name.trim()) newErrors.name = 'Nombre requerido'
    if (!formData.email.trim()) newErrors.email = 'Email requerido'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido'
    if (!formData.phone.trim()) newErrors.phone = 'Teléfono requerido'
    if (!formData.date) newErrors.date = 'Fecha requerida'
    if (!formData.time) newErrors.time = 'Hora requerida'
    if (!formData.guests) newErrors.guests = 'Número de comensales requerido'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      console.log('Reserva enviada:', formData)
      alert('¡Reserva enviada con éxito! Te contactaremos pronto.')
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        message: ''
      })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }

  return (
    <section id='reservations' className='py-6 sm:py-16 lg:py-6'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='mx-auto mb-12 flex max-w-2xl flex-col items-center justify-center space-y-4 text-center sm:mb-16 lg:mb-24'>
          <Badge
            variant='outline'
            className='border-red-600 px-4 py-1.5 text-lg font-semibold text-red-600 dark:border-red-500 dark:text-red-400'
          >
            Reservaciones
          </Badge>
          <h2 className='text-2xl font-semibold md:text-3xl lg:text-4xl'>Reserva tu mesa</h2>
          <p className='text-muted-foreground text-xl'>
            Asegura tu lugar y disfruta de una experiencia gastronómica inolvidable.
          </p>
        </div>

        <div className='grid gap-8 lg:grid-cols-2'>
          {/* Formulario */}
          <Card className='hover:border-primary overflow-hidden rounded-none shadow-none transition-colors duration-300'>
            <div className='space-y-6 p-6'>
              <h3 className='text-xl font-semibold'>Información de reserva</h3>
              <Separator />
              <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                  <label htmlFor='name' className='mb-1 block text-sm font-medium'>
                    Nombre completo *
                  </label>
                  <Input
                    id='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='Juan Pérez'
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && <p className='mt-1 text-xs text-red-500'>{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor='email' className='mb-1 block text-sm font-medium'>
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
                  {errors.email && <p className='mt-1 text-xs text-red-500'>{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor='phone' className='mb-1 block text-sm font-medium'>
                    Teléfono *
                  </label>
                  <Input
                    id='phone'
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder='+504 1234-5678'
                    className={errors.phone ? 'border-red-500' : ''}
                  />
                  {errors.phone && <p className='mt-1 text-xs text-red-500'>{errors.phone}</p>}
                </div>

                <div className='grid gap-4 sm:grid-cols-2'>
                  <div>
                    <label htmlFor='date' className='mb-1 block text-sm font-medium'>
                      Fecha *
                    </label>
                    <Input
                      id='date'
                      type='date'
                      value={formData.date}
                      onChange={handleChange}
                      className={errors.date ? 'border-red-500' : ''}
                    />
                    {errors.date && <p className='mt-1 text-xs text-red-500'>{errors.date}</p>}
                  </div>
                  <div>
                    <label htmlFor='time' className='mb-1 block text-sm font-medium'>
                      Hora *
                    </label>
                    <Input
                      id='time'
                      type='time'
                      value={formData.time}
                      onChange={handleChange}
                      className={errors.time ? 'border-red-500' : ''}
                    />
                    {errors.time && <p className='mt-1 text-xs text-red-500'>{errors.time}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor='guests' className='mb-1 block text-sm font-medium'>
                    Número de comensales *
                  </label>
                  <select
                    id='guests'
                    value={formData.guests}
                    onChange={handleChange}
                    className='border-input bg-background ring-offset-background focus-visible:ring-ring w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none'
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'persona' : 'personas'}
                      </option>
                    ))}
                  </select>
                  {errors.guests && <p className='mt-1 text-xs text-red-500'>{errors.guests}</p>}
                </div>

                <div>
                  <label htmlFor='message' className='mb-1 block text-sm font-medium'>
                    Mensaje o requisitos especiales
                  </label>
                  <textarea
                    id='message'
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className='border-input bg-background ring-offset-background focus-visible:ring-ring w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:outline-none'
                    placeholder='¿Alguna petición especial?'
                  />
                </div>

                <Button type='submit' variant='default' className='w-full'>
                  Confirmar reserva
                </Button>
              </form>
            </div>
          </Card>

          {/* Información adicional */}
          <div className='space-y-6'>
            <Card className='hover:border-primary overflow-hidden rounded-none shadow-none transition-colors duration-300'>
              <div className='space-y-4 p-6'>
                <h3 className='text-xl font-semibold'>Horario de atención</h3>
                <Separator />
                <div className='text-muted-foreground space-y-2'>
                  <div className='flex justify-between'>
                    <span>Lunes a Jueves</span>
                    <span>12:00 - 22:00</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Viernes a Sábado</span>
                    <span>12:00 - 23:00</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Domingo</span>
                    <span>12:00 - 21:00</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className='hover:border-primary overflow-hidden rounded-none shadow-none transition-colors duration-300'>
              <div className='space-y-4 p-6'>
                <h3 className='text-xl font-semibold'>Políticas de reserva</h3>
                <Separator />
                <ul className='text-muted-foreground list-disc space-y-2 pl-4 text-sm'>
                  <li>Reserva con al menos 24 horas de anticipación</li>
                  <li>Tiempo de espera máximo: 15 minutos</li>
                  <li>Cancelación sin cargo hasta 2 horas antes</li>
                  <li>Eventos especiales requieren depósito</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ReservationsSection
