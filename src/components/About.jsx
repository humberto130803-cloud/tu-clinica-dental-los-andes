import { motion } from 'framer-motion'
import { HiCheckCircle } from 'react-icons/hi'
import { siteConfig } from '../siteConfig'

const features = [
  'Atención personalizada para toda la familia',
  'Precios accesibles y transparentes',
  'Abiertos los 7 días de la semana',
  'Ubicación conveniente en Los Andes Mall',
  'Equipo profesional y capacitado',
  'Tecnología dental moderna',
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img
                src="/google_photo_2.jpg"
                alt="Interior de la clínica"
                className="rounded-2xl w-full h-48 object-cover shadow-lg"
              />
              <img
                src="/google_photo_4.jpg"
                alt="Clínica Los Andes"
                className="rounded-2xl w-full h-64 object-cover shadow-lg"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="/google_photo_3.jpg"
                alt="Consultorio dental"
                className="rounded-2xl w-full h-64 object-cover shadow-lg"
              />
              <img
                src="/google_photo_5.jpg"
                alt="Equipo dental"
                className="rounded-2xl w-full h-48 object-cover shadow-lg"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Sobre nosotros</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-text-dark mt-3 mb-6">
              Tu clínica dental de confianza en San Miguelito
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-6">
              En <strong className="text-text-dark">{siteConfig.businessName}</strong> nos dedicamos a brindar
              atención odontológica de calidad a precios accesibles. Ubicados en Los Andes Mall,
              somos la opción ideal para familias que buscan un servicio dental confiable y cercano.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              Nuestro compromiso es hacer que cada visita sea cómoda y efectiva, con un equipo
              profesional que se preocupa por tu bienestar. Desde ortodoncia hasta limpiezas dentales,
              estamos aquí para cuidar de tu sonrisa.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-2"
                >
                  <HiCheckCircle className="text-secondary shrink-0 mt-0.5" size={20} />
                  <span className="text-text-dark text-sm font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
