import type { Metadata } from 'next'
import Link from 'next/link'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Visit Store — KHIARA',
  description: 'Visit the Khiara store in Vepery, Chennai.',
}

export default function VisitPage() {
  return (
    <>
      {/* Header */}
      <div
        className="pt-32 pb-16 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #f8f5f2 0%, #f3e8e6 100%)' }}
      >
        <AnimateOnScroll>
          <p className="section-eyebrow mb-3">Come See Us</p>
          <h1 className="section-title mb-4">Visit Our <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Store</em></h1>
          <div className="w-12 h-px mx-auto mb-5" style={{ background: 'linear-gradient(to right, transparent, #c8a97e, transparent)' }} />
          <p className="font-serif text-base font-light text-[#7a6b5e] max-w-md mx-auto leading-relaxed">
            Experience the magic of our collection in person. Step into Khiara — your destination for timeless fashion in Chennai.
          </p>
        </AnimateOnScroll>
      </div>

      {/* Map + Info */}
      <section className="py-16 bg-[#f8f5f2]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-[1fr_1.8fr] gap-10 items-start">
            {/* Store details */}
            <AnimateOnScroll direction="left">
              <div className="bg-white border border-[#e8dfd8] p-8 card-hover">
                <div className="w-10 h-10 bg-[#f3e8e6] flex items-center justify-center mb-6">
                  <svg width="20" height="20" fill="none" stroke="#a07d52" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <h2 className="font-serif text-xl font-medium text-[#4a3f35] mb-6">Store Information</h2>

                <div className="space-y-5">
                  {[
                    {
                      label: 'Address',
                      icon: (
                        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                        </svg>
                      ),
                      value: 'Vepery, Chennai, Tamil Nadu, India',
                    },
                    {
                      label: 'Phone',
                      icon: (
                        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                        </svg>
                      ),
                      value: '+91 811 000 0284',
                      href: 'tel:8110000284',
                    },
                    {
                      label: 'Email',
                      icon: (
                        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                        </svg>
                      ),
                      value: 'contact.khiara@gmail.com',
                      href: 'mailto:contact.khiara@gmail.com',
                    },
                    {
                      label: 'Hours',
                      icon: (
                        <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>
                      ),
                      value: 'Monday – Saturday\n10:00 AM – 8:00 PM',
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-4">
                      <div className="w-7 h-7 bg-[#f3e8e6] rounded-full flex items-center justify-center text-[#a07d52] shrink-0 mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <p className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#c8a97e] mb-1">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="font-inter text-sm text-[#4a3f35] hover:text-[#a07d52] transition-colors whitespace-pre-line">
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-inter text-sm text-[#4a3f35] whitespace-pre-line">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-[#e8dfd8] space-y-3">
                  <a
                    href="https://maps.app.goo.gl/rWxHtZTzBizoRvTw5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full"
                  >
                    Get Directions
                  </a>
                  <a
                    href="https://wa.me/918110000284?text=Hi!%20I%20want%20to%20know%20your%20store%20location%20and%20visiting%20hours."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark w-full"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Map */}
            <AnimateOnScroll direction="right">
              <div
                className="overflow-hidden"
                style={{ boxShadow: '0 20px 60px rgba(74,63,53,0.12)' }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7772.3!2d80.267!3d13.095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f5a6b1e7851%3A0x2b08c4a3e6e2e2e2!2sVepery%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="500"
                  style={{ border: 'none', filter: 'grayscale(15%) contrast(1.05)', display: 'block' }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Khiara Store - Vepery Chennai"
                />
              </div>
              <p className="font-inter text-xs text-[#7a6b5e] mt-3 text-center">
                📍 Vepery, Chennai — click the map to open in Google Maps
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* How to reach */}
      <section className="py-16 bg-[#e8dfd8]/40 border-t border-[#e8dfd8]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <AnimateOnScroll className="text-center mb-12">
            <p className="section-eyebrow mb-3">Getting Here</p>
            <h2 className="font-serif text-[28px] font-light text-[#4a3f35]">How to <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Reach Us</em></h2>
          </AnimateOnScroll>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                icon: '🚗',
                title: 'By Car',
                body: 'Ample parking available nearby. Vepery is easily accessible from all major Chennai roads.',
              },
              {
                icon: '🚌',
                title: 'By Bus',
                body: 'Multiple MTC bus routes connect Vepery. Get off at Vepery bus stop — a short walk away.',
              },
              {
                icon: '🚇',
                title: 'By Metro',
                body: 'Chennai Metro — take the Blue Line to the nearest station and auto/cab to Vepery.',
              },
            ].map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 80}>
                <div className="bg-white p-6 border border-[#e8dfd8] card-hover text-center">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-serif text-[15px] font-medium text-[#4a3f35] mb-2">{item.title}</h3>
                  <p className="font-inter text-sm text-[#7a6b5e] leading-relaxed">{item.body}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
