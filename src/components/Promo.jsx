import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { HiGift } from 'react-icons/hi'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section id="promo" className="py-20 md:py-28 relative overflow-hidden isolate bg-primary-dark" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80"
          alt="Tratamiento dental"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary-dark/95 to-primary/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="inline-flex items-center gap-2 bg-accent/20 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-accent/30">
              <HiGift size={16} />
              Oferta Especial
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white">
              {siteConfig.promo.title}
            </h2>
            <p className="text-accent mt-3 font-medium text-lg">{siteConfig.promo.subtitle}</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            {siteConfig.promo.items.map((item, i) => (
              <motion.div
                key={item.service}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 text-center hover:bg-white/15 transition-colors"
              >
                <div className="font-heading font-extrabold text-3xl md:text-4xl text-accent mb-2">{item.price}</div>
                <div className="text-white font-semibold text-lg">{item.service}</div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-light text-white font-bold px-10 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-secondary/30"
            >
              <FaWhatsapp size={22} />
              ¡Reserva Tu Pack Ahora!
            </a>
            <p className="text-white/50 text-sm mt-4">{siteConfig.promo.disclaimer}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
