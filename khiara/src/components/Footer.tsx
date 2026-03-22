import Link from 'next/link'

const shopLinks = ['Designer Sarees', 'Salwars', 'Kurtis', 'Co-ord Sets', 'Dress Materials', 'Indo-Western', 'Shirts']
const pageLinks = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'About Us', href: '/about' },
  { label: 'Visit Store', href: '/visit' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer style={{ background: '#0d0a08' }} className="text-white/50">
      {/* Top bar */}
      <div className="border-b border-white/5 py-12">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="font-serif text-3xl font-semibold tracking-[0.22em] uppercase text-white mb-4">
                Khiara
              </div>
              <p className="font-serif text-sm leading-relaxed text-white/40 mb-6 max-w-[220px]">
                Elegant fashion for every woman. Modern style meets timeless tradition.
              </p>
              {/* Socials */}
              <div className="flex gap-3">
                <a
                  href="https://www.instagram.com/khiara_vepery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-[#c8a97e] hover:text-[#c8a97e] transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                </a>
                <a
                  href="https://wa.me/918110000284"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-white/10 flex items-center justify-center hover:border-[#25D366] hover:text-[#25D366] transition-colors duration-300"
                  aria-label="WhatsApp"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                    <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413A11.815 11.815 0 0012.05 0z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Shop */}
            <div>
              <div className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#c8a97e] mb-5">Shop</div>
              <ul className="space-y-2.5">
                {shopLinks.map((item) => (
                  <li key={item}>
                    <Link
                      href="/collections"
                      className="text-sm text-white/45 hover:text-[#c8a97e] transition-colors duration-300 tracking-wide"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pages */}
            <div>
              <div className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#c8a97e] mb-5">Navigate</div>
              <ul className="space-y-2.5">
                {pageLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/45 hover:text-[#c8a97e] transition-colors duration-300 tracking-wide">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#c8a97e] mb-5">Contact</div>
              <ul className="space-y-3">
                <li>
                  <a href="tel:8110000284" className="text-sm text-white/45 hover:text-[#c8a97e] transition-colors flex items-center gap-2.5">
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                    +91 811 000 0284
                  </a>
                </li>
                <li>
                  <a href="mailto:contact.khiara@gmail.com" className="text-sm text-white/45 hover:text-[#c8a97e] transition-colors flex items-center gap-2.5">
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    contact.khiara@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/khiara_vepery" target="_blank" rel="noopener noreferrer" className="text-sm text-white/45 hover:text-[#c8a97e] transition-colors flex items-center gap-2.5">
                    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>
                    </svg>
                    @khiara_vepery
                  </a>
                </li>
                <li className="text-sm text-white/35 flex items-start gap-2.5 pt-1">
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="mt-0.5 shrink-0">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  Vepery, Chennai, Tamil Nadu
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="py-5 border-t border-white/[0.04]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/20 tracking-wider">© 2025 Khiara. All rights reserved.</p>
          <p className="font-serif text-xs italic text-white/15 tracking-widest">Elegance is a choice</p>
        </div>
      </div>
    </footer>
  )
}
