import { motion } from 'framer-motion'
import { HiStar, HiClock, HiShieldCheck, HiUserGroup } from 'react-icons/hi'

const stats = [
  { icon: HiStar, value: '4.2★', label: 'Calificación Google' },
  { icon: HiClock, value: '7 días', label: 'A la semana' },
  { icon: HiShieldCheck, value: '7+', label: 'Servicios dentales' },
  { icon: HiUserGroup, value: '2,400+', label: 'Seguidores en redes' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-1 z-20 bg-primary py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-4 justify-center"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <stat.icon className="text-accent" size={24} />
              </div>
              <div>
                <div className="font-heading font-bold text-xl md:text-2xl text-white">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
