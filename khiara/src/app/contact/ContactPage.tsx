'use client'

import { useState } from 'react'
import AnimateOnScroll from '@/components/AnimateOnScroll'

const contactCards = [
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
      </svg>
    ),
    label: 'Call Us',
    value: '+91 811 000 0284',
    href: 'tel:8110000284',
    sub: 'Mon – Sat, 10am – 8pm',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    ),
    label: 'Email Us',
    value: 'contact.khiara@gmail.com',
    href: 'mailto:contact.khiara@gmail.com',
    sub: 'We reply within 24 hours',
  },
  {
    icon: (
      <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
    label: 'Instagram',
    value: '@khiara_vepery',
    href: 'https://www.instagram.com/khiara_vepery',
    sub: 'Follow for new arrivals',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
        <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413A11.815 11.815 0 0012.05 0z"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: '+91 811 000 0284',
    href: 'https://wa.me/918110000284',
    sub: 'Fastest response guaranteed',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' })

  const handleSubmit = () => {
    const text = `Hi Khiara!%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0ASubject: ${encodeURIComponent(form.subject)}%0AMessage: ${encodeURIComponent(form.message)}`
    window.open(`https://wa.me/918110000284?text=${text}`, '_blank')
  }

  return (
    <>
      {/* Header */}
      <div
        className="pt-32 pb-16 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1410 0%, #2a1f18 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #c8a97e 1px, transparent 0)',
            backgroundSize: '44px 44px',
          }}
        />
        <AnimateOnScroll className="relative z-10">
          <p className="font-inter text-[10px] tracking-[0.35em] uppercase text-[#c8a97e] mb-4">We&apos;d Love to Hear From You</p>
          <h1 className="font-serif text-[clamp(40px,6vw,72px)] font-light text-white leading-tight mb-4">
            Get in <em className="italic text-[#e2c99a]">Touch</em>
          </h1>
          <div className="w-12 h-px mx-auto mb-5" style={{ background: 'linear-gradient(to right, transparent, #c8a97e, transparent)' }} />
          <p className="font-serif text-base italic font-light text-white/40 max-w-sm mx-auto">
            Questions, styling advice, or a custom order — we&apos;re always here.
          </p>
        </AnimateOnScroll>
      </div>

      {/* Contact cards */}
      <section className="py-16 bg-[#f8f5f2]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-16">
            {contactCards.map((card, i) => (
              <AnimateOnScroll key={card.label} delay={i * 70}>
                <a
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block bg-white border border-[#e8dfd8] p-6 card-hover group h-full"
                  style={{ borderBottom: '2px solid transparent', transition: 'border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderBottomColor = '#c8a97e')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderBottomColor = 'transparent')}
                >
                  <div className="w-11 h-11 bg-[#f3e8e6] rounded-full flex items-center justify-center text-[#a07d52] mb-4 group-hover:bg-[#c8a97e] group-hover:text-white transition-colors duration-300">
                    {card.icon}
                  </div>
                  <div className="font-inter text-[10px] tracking-[0.22em] uppercase text-[#c8a97e] mb-1.5">{card.label}</div>
                  <div className="font-serif text-[15px] font-medium text-[#4a3f35] leading-snug mb-1 group-hover:text-[#a07d52] transition-colors">{card.value}</div>
                  <div className="font-inter text-xs text-[#7a6b5e]">{card.sub}</div>
                </a>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Form + info */}
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10">
            {/* Left info */}
            <AnimateOnScroll direction="left">
              <div className="bg-[#1a1410] p-8 h-full relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, #c8a97e 1px, transparent 0)',
                    backgroundSize: '36px 36px',
                  }}
                />
                <div className="relative z-10">
                  <p className="font-inter text-[10px] tracking-[0.3em] uppercase text-[#c8a97e] mb-4">Reach Out</p>
                  <h2 className="font-serif text-2xl font-light text-white mb-4 leading-snug">
                    We&apos;re a WhatsApp message away
                  </h2>
                  <div className="w-10 h-px mb-6" style={{ background: 'linear-gradient(to right, #c8a97e, transparent)' }} />
                  <p className="font-inter text-sm text-white/40 leading-relaxed mb-8">
                    Whether you&apos;re looking for a specific design, want to know about sizing, or need styling guidance — just reach out. We&apos;re always happy to help you look your best.
                  </p>
                  <div className="space-y-4">
                    {[
                      { label: 'Phone', value: '+91 811 000 0284', href: 'tel:8110000284' },
                      { label: 'Email', value: 'contact.khiara@gmail.com', href: 'mailto:contact.khiara@gmail.com' },
                      { label: 'Instagram', value: '@khiara_vepery', href: 'https://www.instagram.com/khiara_vepery' },
                      { label: 'Location', value: 'Vepery, Chennai', href: '#' },
                    ].map((item) => (
                      <div key={item.label} className="flex gap-4 items-start">
                        <span className="font-inter text-[9px] tracking-[0.2em] uppercase text-[#c8a97e] mt-0.5 w-16 shrink-0">{item.label}</span>
                        <a href={item.href} className="font-inter text-sm text-white/50 hover:text-[#c8a97e] transition-colors">
                          {item.value}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Form */}
            <AnimateOnScroll direction="right">
              <div className="bg-[#1a1410] p-8">
                <h3 className="font-serif text-xl font-light text-white mb-6">
                  Send a <em className="italic text-[#e2c99a]">Message</em>
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#c8a97e] block mb-1.5">Name</label>
                      <input
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#c8a97e] block mb-1.5">Phone</label>
                      <input
                        type="tel"
                        placeholder="+91 ..."
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#c8a97e] block mb-1.5">Subject</label>
                    <input
                      type="text"
                      placeholder="Product enquiry, custom order..."
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#c8a97e] block mb-1.5">Message</label>
                    <textarea
                      placeholder="Tell us what you&apos;re looking for..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="form-input resize-none"
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="btn-gold w-full flex items-center justify-center gap-2.5 mt-2"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                      <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413A11.815 11.815 0 0012.05 0z"/>
                    </svg>
                    Send via WhatsApp
                  </button>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  )
}
