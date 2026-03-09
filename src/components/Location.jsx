import { motion } from 'framer-motion'
import { HiLocationMarker, HiClock, HiPhone } from 'react-icons/hi'
import { FaWhatsapp, FaInstagram, FaTiktok } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 md:py-28 bg-primary-dark relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Encuéntranos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mt-3">
            ¿Cómo Llegar?
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden h-80 lg:h-full min-h-[320px] bg-white/10"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.8!2d-79.505!3d9.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8f1070c2003%3A0x2d0e7c3c7b8e8d2a!2sCentro%20Comercial%20Los%20Andes!5e0!3m2!1ses!2spa!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Tú Clínica Dental en Los Andes Mall"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center shrink-0">
                <HiLocationMarker className="text-accent" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white mb-1">Dirección</h3>
                <p className="text-white/70">{siteConfig.address}</p>
                <p className="text-white/50 text-sm mt-1">{siteConfig.addressDetail}</p>
                <a
                  href={siteConfig.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 text-sm font-medium mt-2 inline-block"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center shrink-0">
                <HiClock className="text-accent" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white mb-1">Horario</h3>
                <p className="text-white/70">{siteConfig.hours.days}</p>
                <p className="text-accent font-semibold">{siteConfig.hours.regular}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center shrink-0">
                <HiPhone className="text-accent" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white mb-1">Teléfonos</h3>
                <div className="space-y-1">
                  {siteConfig.phones.map((phone) => (
                    <a key={phone} href={`tel:+507${phone.replace('-', '')}`} className="block text-white/70 hover:text-accent transition-colors">
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/30 flex items-center justify-center shrink-0">
                <FaWhatsapp className="text-accent" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white mb-1">Redes Sociales</h3>
                <div className="flex gap-4 mt-2">
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/30 transition-colors">
                    <FaWhatsapp size={20} />
                  </a>
                  <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 hover:bg-pink-500/30 transition-colors">
                    <FaInstagram size={20} />
                  </a>
                  <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 transition-colors">
                    <FaTiktok size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
