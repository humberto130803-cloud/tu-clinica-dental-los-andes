import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { siteConfig } from '../siteConfig'

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Promoción', href: '#promo' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Opiniones', href: '#opiniones' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary-dark/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center gap-3">
            <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-10 md:h-12 w-10 md:w-12 rounded-full object-cover" />
            <div className="hidden sm:block">
              <span className="font-heading font-bold text-lg text-white leading-tight block">{siteConfig.businessName}</span>
              <span className="text-accent text-xs font-medium">Odontología y Ortodoncia</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-white/80 hover:text-accent transition-colors font-medium">
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-secondary-light text-white font-semibold px-5 py-2 rounded-full text-sm transition-colors"
            >
              Agendar Cita
            </a>
          </div>

          <button onClick={() => setOpen(!open)} className="lg:hidden text-white p-2" aria-label="Menú">
            {open ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary-dark/98 border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-white/80 hover:text-accent transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-secondary hover:bg-secondary-light text-white font-semibold px-5 py-3 rounded-full transition-colors mt-3"
              >
                Agendar Cita por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
