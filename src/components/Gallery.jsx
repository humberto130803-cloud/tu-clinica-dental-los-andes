import { motion } from 'framer-motion'

const photos = [
  { src: '/google_photo_1.jpg', alt: 'Fachada de la clínica' },
  { src: '/google_photo_2.jpg', alt: 'Interior del consultorio' },
  { src: '/google_photo_3.jpg', alt: 'Área de atención' },
  { src: '/google_photo_4.jpg', alt: 'Equipo dental' },
  { src: '/google_photo_5.jpg', alt: 'Clínica Los Andes' },
  { src: '/google_photo_6.jpg', alt: 'Instalaciones' },
]

export default function Gallery() {
  return (
    <section className="py-20 md:py-28 bg-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Galería</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-3">
            Conoce Nuestras Instalaciones
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary-dark/0 group-hover:bg-primary-dark/40 transition-colors duration-300 flex items-end">
                <span className="text-white font-medium text-sm p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {photo.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
