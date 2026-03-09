import { FaWhatsapp, FaInstagram, FaTiktok } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#081828] py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={siteConfig.logo} alt={siteConfig.businessName} className="h-12 w-12 rounded-full object-cover" />
              <div>
                <span className="font-heading font-bold text-white text-lg block">{siteConfig.businessName}</span>
                <span className="text-white/50 text-sm">{siteConfig.fullName}</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              {siteConfig.slogan}. Odontología y ortodoncia de calidad para toda la familia en San Miguelito, Panamá.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Enlaces</h4>
            <div className="space-y-2">
              {[
                ['Inicio', '#inicio'],
                ['Servicios', '#servicios'],
                ['Promociones', '#promo'],
                ['Sobre Nosotros', '#nosotros'],
                ['Opiniones', '#opiniones'],
                ['Ubicación', '#ubicacion'],
              ].map(([label, href]) => (
                <a key={href} href={href} className="block text-white/50 hover:text-accent transition-colors text-sm">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-white/50">
              <p>{siteConfig.address}</p>
              <p>{siteConfig.hours.days}: {siteConfig.hours.regular}</p>
              <div className="space-y-1">
                {siteConfig.phones.map((phone) => (
                  <a key={phone} href={`tel:+507${phone.replace('-', '')}`} className="block hover:text-accent transition-colors">
                    Tel: {phone}
                  </a>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-green-500/20 hover:text-green-400 transition-colors">
                  <FaWhatsapp size={18} />
                </a>
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-pink-500/20 hover:text-pink-400 transition-colors">
                  <FaInstagram size={18} />
                </a>
                <a href={siteConfig.tiktok} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors">
                  <FaTiktok size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-sm">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent/60 hover:text-accent transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
