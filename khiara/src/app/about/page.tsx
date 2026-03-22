import type { Metadata } from 'next'
import Link from 'next/link'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'About Us — KHIARA',
  description: 'Khiara is a ladies clothing store bringing modern fashion and traditional elegance together.',
}

const values = [
  {
    icon: '✦',
    title: 'Authentic Craftsmanship',
    body: 'Every piece is sourced with care from skilled artisans who blend tradition with modern aesthetics.',
  },
  {
    icon: '◈',
    title: 'Inclusive Style',
    body: 'Fashion for every woman — diverse sizes, occasions, and tastes celebrated equally.',
  },
  {
    icon: '◉',
    title: 'Sustainable Choices',
    body: 'We work with responsible suppliers who value ethical production and quality materials.',
  },
  {
    icon: '◎',
    title: 'Personal Service',
    body: 'Our team is always one WhatsApp message away to help you find the perfect look.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <div
        className="pt-32 pb-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a1410 0%, #2a1f18 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #c8a97e 1px, transparent 0)',
            backgroundSize: '44px 44px',
          }}
        />
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <AnimateOnScroll>
            <p className="font-inter text-[10px] tracking-[0.35em] uppercase text-[#c8a97e] mb-4">Who We Are</p>
            <h1 className="font-serif text-[clamp(40px,6vw,72px)] font-light text-white leading-tight mb-4">
              About <em className="italic text-[#e2c99a]">Khiara</em>
            </h1>
            <div className="w-12 h-px mx-auto mb-6" style={{ background: 'linear-gradient(to right, transparent, #c8a97e, transparent)' }} />
            <p className="font-serif text-base italic font-light text-white/45 max-w-md mx-auto">
              Where tradition meets the contemporary, and every woman finds her elegance.
            </p>
          </AnimateOnScroll>
        </div>
      </div>

      {/* Main about content */}
      <section className="py-20 bg-[#f8f5f2]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateOnScroll direction="left">
              {/* Image placeholder */}
              <div className="relative aspect-[4/5] bg-[#e8dfd8] overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, #d4c4b8 0%, #b8a090 100%)' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-8">
                    <div className="font-serif text-7xl text-[#a07d52]/30 mb-3">K</div>
                    <p className="font-inter text-xs tracking-[0.25em] uppercase text-[#7a6b5e]/50">Place your store image here</p>
                  </div>
                </div>
                <div className="absolute inset-5 border border-[#c8a97e]/15 pointer-events-none" />
                {/* Corner accents */}
                <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#c8a97e]/40" />
                <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#c8a97e]/40" />
                <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#c8a97e]/40" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#c8a97e]/40" />
              </div>
            </AnimateOnScroll>

            <div>
              <AnimateOnScroll direction="right">
                <p className="section-eyebrow mb-3">Our Story</p>
                <h2 className="section-title mb-5">
                  Tradition &amp; Elegance, <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Together</em>
                </h2>
                <div className="gold-divider" />
              </AnimateOnScroll>

              <AnimateOnScroll direction="right" delay={80}>
                <p className="font-serif text-[17px] font-light text-[#7a6b5e] leading-relaxed mb-4">
                  Khiara is a ladies&apos; clothing store bringing modern fashion and traditional elegance together.
                </p>
                <p className="font-inter text-sm text-[#7a6b5e] leading-[1.85] mb-4">
                  Our collections are stylish, comfortable, and perfect for every occasion. Whether you&apos;re looking for a classic saree that echoes centuries of heritage or a contemporary co-ord set for a modern evening out — Khiara has you covered.
                </p>
                <p className="font-inter text-sm text-[#7a6b5e] leading-[1.85] mb-8">
                  Based in the heart of Vepery, Chennai, we bring our customers a carefully curated selection of women&apos;s clothing that celebrates the beauty of Indian fashion while embracing global trends.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll direction="right" delay={160}>
                <div className="flex gap-10 mb-8 pb-8 border-b border-[#e8dfd8]">
                  {[
                    { num: '7+', label: 'Categories' },
                    { num: '500+', label: 'Designs' },
                    { num: '100%', label: 'Curated' },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="font-serif text-3xl text-[#a07d52] font-light">{s.num}</div>
                      <div className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#7a6b5e] mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/collections" className="btn-gold">Shop Collection</Link>
                  <Link href="/contact" className="btn-outline-dark">Get in Touch</Link>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #f3e8e6 0%, #e8dfd8 100%)' }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <AnimateOnScroll className="text-center mb-14">
            <p className="section-eyebrow mb-3">What We Stand For</p>
            <h2 className="section-title">Our <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Values</em></h2>
            <div className="gold-divider mx-auto" />
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 80}>
                <div className="bg-white p-7 card-hover h-full border border-[#e8dfd8]/60">
                  <div className="text-xl text-[#c8a97e] mb-4">{v.icon}</div>
                  <h3 className="font-serif text-[16px] font-medium text-[#4a3f35] mb-3">{v.title}</h3>
                  <p className="font-inter text-sm text-[#7a6b5e] leading-[1.7]">{v.body}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-16" style={{ background: '#1a1410' }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <AnimateOnScroll className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-[clamp(24px,3vw,36px)] font-light text-white mb-2">
                Ready to find your <em className="italic text-[#e2c99a]">perfect look</em>?
              </h2>
              <p className="font-serif text-sm italic text-white/40">Visit us in Vepery, Chennai or shop via WhatsApp.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://wa.me/918110000284"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Shop on WhatsApp
              </a>
              <Link href="/visit" className="btn-outline-white">Visit Store</Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}
