import { motion } from 'framer-motion'
import { FaTeeth, FaTooth } from 'react-icons/fa'
import { HiSparkles, HiPhotograph, HiShieldCheck, HiScissors } from 'react-icons/hi'
import { MdHealthAndSafety } from 'react-icons/md'
import { siteConfig } from '../siteConfig'

const iconMap = {
  teeth: FaTeeth,
  tooth: FaTooth,
  filling: HiShieldCheck,
  sparkle: HiSparkles,
  root: MdHealthAndSafety,
  xray: HiPhotograph,
  extract: HiScissors,
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-surface relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Lo que hacemos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-text-dark mt-3">
            Nuestros Servicios
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto text-lg">
            Ofrecemos una amplia gama de servicios odontológicos para toda la familia, con atención personalizada y precios accesibles.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaTooth
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="text-primary group-hover:text-white transition-colors duration-300" size={26} />
                </div>
                <h3 className="font-heading font-bold text-lg text-text-dark mb-2">{service.name}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
