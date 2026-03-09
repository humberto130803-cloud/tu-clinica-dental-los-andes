import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'
import { FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section id="opiniones" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Testimonios</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-text-dark mt-3">
            Lo Que Dicen Nuestros Pacientes
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <FaGoogle className="text-primary" size={20} />
            <div className="flex text-yellow-500">
              {[...Array(4)].map((_, i) => <HiStar key={i} size={20} />)}
              <HiStar size={20} className="text-yellow-300" />
            </div>
            <span className="text-text-muted font-medium">{siteConfig.googleRating}/5 ({siteConfig.googleReviewCount} reseñas)</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative"
            >
              <div className="absolute -top-4 left-8 bg-primary text-white text-3xl font-serif w-10 h-10 rounded-full flex items-center justify-center">
                "
              </div>
              <div className="flex text-yellow-500 mb-4 mt-2">
                {[...Array(review.rating)].map((_, j) => <HiStar key={j} size={18} />)}
              </div>
              <p className="text-text-muted leading-relaxed mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-text-dark">{review.name}</div>
                  <div className="text-text-muted text-sm">Paciente verificado</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
