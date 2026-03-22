import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import { categories } from '@/lib/data'

export const metadata: Metadata = {
  title: 'KHIARA — Elegant Fashion for Every Woman',
}

const ticker = Array(6).fill(['Designer Sarees', 'Salwars', 'Kurtis', 'Co-ord Sets', 'Dress Materials', 'Indo-Western', 'Shirts']).flat()

export default function HomePage() {
  return (
    <>
      {/* ── HERO ────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden" style={{ background: '#1a1410' }}>
        {/* Gradient bg – replace with <Image fill> once hero photo available */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #2a1f18 0%, #1a1410 45%, #0d0a08 100%)',
          }}
        />
        {/* Decorative orbs */}
        <div
          className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(200,169,126,0.18) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute -bottom-12 -left-16 w-[360px] h-[360px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(200,169,126,0.1) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        {/* Subtle pattern */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #c8a97e 1px, transparent 0)',
            backgroundSize: '44px 44px',
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p
            className="text-[10px] font-inter font-medium tracking-[0.4em] uppercase text-[#c8a97e] mb-7 animate-fade-up"
            style={{ animationDelay: '0.2s', opacity: 0, animation: 'fadeUp 0.6s ease-out 0.3s forwards' }}
          >
            Est. Chennai &nbsp;·&nbsp; Ladies Fashion Boutique
          </p>
          <h1
            className="font-serif font-normal leading-[0.95] text-white mb-6"
            style={{
              fontSize: 'clamp(52px, 10vw, 120px)',
              letterSpacing: '-0.02em',
              opacity: 0,
              animation: 'fadeUp 0.7s ease-out 0.55s forwards',
            }}
          >
            KHIARA
          </h1>
          <p
            className="font-serif text-[clamp(14px,2vw,20px)] font-light italic text-white/50 mb-3"
            style={{ letterSpacing: '0.08em', opacity: 0, animation: 'fadeUp 0.6s ease-out 0.75s forwards' }}
          >
            Elegant Fashion for Every Woman
          </p>
          <div
            className="w-12 h-px mx-auto mb-8"
            style={{ background: 'linear-gradient(to right, transparent, #c8a97e, transparent)', opacity: 0, animation: 'fadeIn 0.6s ease-out 0.9s forwards' }}
          />
          <p
            className="font-inter text-[clamp(13px,1.5vw,16px)] text-white/40 max-w-md mx-auto mb-10 leading-relaxed"
            style={{ opacity: 0, animation: 'fadeUp 0.6s ease-out 1s forwards' }}
          >
            Discover a beautiful blend of modern fashion and traditional elegance.
          </p>
          <div
            className="flex flex-wrap items-center justify-center gap-3"
            style={{ opacity: 0, animation: 'fadeUp 0.6s ease-out 1.15s forwards' }}
          >
            <Link href="/collections" className="btn-gold">View Collection</Link>
            <Link href="/visit" className="btn-outline-white">Visit Our Store</Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: 0, animation: 'fadeIn 0.6s ease-out 1.6s forwards' }}
        >
          <span className="text-[9px] font-inter tracking-[0.3em] uppercase text-white/25">Scroll</span>
          <div
            className="w-px h-10"
            style={{
              background: 'linear-gradient(to bottom, rgba(200,169,126,0.5), transparent)',
              animation: 'tickDown 1.4s ease-in-out infinite',
            }}
          />
        </div>

        <style>{`
          @keyframes tickDown {
            0%,100% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
          }
        `}</style>
      </section>

      {/* ── TICKER ──────────────────────────────── */}
      <div className="bg-[#c8a97e] py-3 overflow-hidden">
        <div className="ticker-inner font-inter text-[11px] font-semibold tracking-[0.22em] uppercase text-[#1a1410] whitespace-nowrap">
          {ticker.map((item, i) => (
            <span key={i} className="mx-6">
              {item} <span className="opacity-40 mx-2">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED CATEGORIES ─────────────────── */}
      <section id="categories" className="py-20 bg-[#f8f5f2]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <AnimateOnScroll className="text-center mb-12">
            <p className="section-eyebrow mb-3">Explore</p>
            <h2 className="section-title">Shop by <em className="not-italic" style={{ color: '#a07d52' }}>Category</em></h2>
            <div className="gold-divider mx-auto" />
          </AnimateOnScroll>

          {/* Grid: 2 large + 5 small */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {/* Featured large card */}
            <AnimateOnScroll className="col-span-2 row-span-2" delay={0}>
              <Link href="/collections" className="cat-card block h-full min-h-[480px]">
                <div className="relative w-full h-full min-h-[480px] bg-[#2a1f18]">
                  <div className="cat-img absolute inset-0 bg-gradient-to-br from-[#3d2e24] to-[#1a1410]" />
                  <div className="cat-overlay" />
                  <div className="cat-text">
                    <p className="text-[10px] font-inter font-medium tracking-[0.25em] uppercase text-[#e2c99a] mb-1.5">
                      {categories[0].subtitle}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-white">{categories[0].name}</h3>
                    <span className="inline-flex items-center gap-2 mt-3 text-[10px] font-inter tracking-[0.2em] uppercase text-[#c8a97e]">
                      Explore <span>→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>

            {/* Remaining 5 cards */}
            {categories.slice(1).map((cat, i) => (
              <AnimateOnScroll key={cat.slug} delay={(i + 1) * 60}>
                <Link href="/collections" className="cat-card block aspect-square">
                  <div className="relative w-full h-full bg-[#2a1f18]">
                    <div
                      className="cat-img absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, hsl(${20 + i * 18}, 25%, ${18 + i * 3}%) 0%, hsl(${30 + i * 12}, 20%, 12%) 100%)`,
                      }}
                    />
                    <div className="cat-overlay" />
                    <div className="cat-text">
                      <p className="text-[9px] font-inter tracking-[0.22em] uppercase text-[#e2c99a] mb-1">{cat.subtitle}</p>
                      <h3 className="font-serif text-base font-medium text-white leading-tight">{cat.name}</h3>
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mt-10">
            <Link href="/collections" className="btn-outline-dark">View All Collections</Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── VALUE PROPS ─────────────────────────── */}
      <section className="py-14 bg-[#e8dfd8]/40 border-y border-[#e8dfd8]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '✦', title: 'Premium Quality', body: 'Handpicked fabrics and craftsmanship' },
              { icon: '◈', title: 'Unique Designs', body: 'Contemporary + traditional fusion' },
              { icon: '◉', title: 'Every Occasion', body: 'Casual to celebratory attire' },
              { icon: '◎', title: 'Easy Shopping', body: 'Order instantly via WhatsApp' },
            ].map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 80} className="text-center">
                <div className="text-2xl text-[#c8a97e] mb-3">{v.icon}</div>
                <h4 className="font-serif text-[15px] font-medium text-[#4a3f35] mb-1.5">{v.title}</h4>
                <p className="font-inter text-xs text-[#7a6b5e] leading-relaxed">{v.body}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ────────────────────────── */}
      <section className="py-20 bg-[#f8f5f2]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateOnScroll direction="left">
              {/* Image placeholder — replace with your photo */}
              <div className="relative aspect-[4/5] bg-[#e8dfd8] overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, #d4c4b8 0%, #c2b0a0 100%)' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-serif text-5xl text-[#a07d52]/40 mb-2">K</div>
                    <p className="font-inter text-xs tracking-[0.25em] uppercase text-[#7a6b5e]/60">Add your image here</p>
                  </div>
                </div>
                {/* Decorative border frame */}
                <div className="absolute inset-4 border border-[#c8a97e]/20 pointer-events-none" />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <p className="section-eyebrow mb-3">Our Story</p>
              <h2 className="section-title mb-5">
                Rooted in <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Tradition</em>,<br />Dressed for Today
              </h2>
              <div className="gold-divider" />
              <p className="font-serif text-[17px] font-light text-[#7a6b5e] leading-relaxed mb-4">
                Khiara is a ladies&apos; clothing store bringing modern fashion and traditional elegance together.
              </p>
              <p className="font-inter text-sm text-[#7a6b5e] leading-[1.8] mb-8">
                Our collections are stylish, comfortable, and perfect for every occasion — from everyday grace to wedding-worthy grandeur. Every piece at Khiara is curated with care, celebrating the beauty of Indian femininity.
              </p>
              <div className="flex gap-10 mb-8">
                {[
                  { num: '7', label: 'Categories' },
                  { num: '500+', label: 'Designs' },
                  { num: '∞', label: 'Style' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-serif text-3xl text-[#a07d52] font-light">{s.num}</div>
                    <div className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#7a6b5e] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-gold">Our Story</Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM CTA BAND ──────────────────── */}
      <section className="py-16" style={{ background: '#1a1410' }}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10 text-center">
          <AnimateOnScroll>
            <p className="font-inter text-[10px] tracking-[0.35em] uppercase text-[#c8a97e] mb-4">Follow Along</p>
            <h2 className="font-serif text-[clamp(28px,4vw,48px)] font-light text-white mb-4">
              @<span style={{ color: '#c8a97e' }}>khiara_vepery</span>
            </h2>
            <p className="font-serif text-base italic text-white/35 mb-8 max-w-md mx-auto leading-relaxed">
              Stay inspired — follow us on Instagram for new arrivals, styling ideas, and exclusive previews.
            </p>
            <a
              href="https://www.instagram.com/khiara_vepery"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white"
            >
              Follow on Instagram
            </a>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── VISIT STORE TEASER ──────────────────── */}
      <section className="py-20 bg-[#f3e8e6]/60">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll direction="left">
              <p className="section-eyebrow mb-3">Find Us</p>
              <h2 className="section-title mb-5">Visit Our <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Store</em></h2>
              <div className="gold-divider" />
              <p className="font-serif text-base font-light text-[#7a6b5e] leading-relaxed mb-6">
                Step into Khiara and experience the magic of our collection in person. Our store in Vepery, Chennai is designed to make you feel at home.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  { label: 'Location', value: 'Vepery, Chennai, Tamil Nadu' },
                  { label: 'Phone', value: '+91 811 000 0284' },
                  { label: 'Hours', value: 'Mon – Sat · 10am – 8pm' },
                ].map((item) => (
                  <li key={item.label} className="flex gap-4">
                    <span className="font-inter text-[10px] tracking-[0.2em] uppercase text-[#c8a97e] mt-0.5 w-16 shrink-0">{item.label}</span>
                    <span className="font-inter text-sm text-[#4a3f35]">{item.value}</span>
                  </li>
                ))}
              </ul>
              <Link href="/visit" className="btn-gold">Get Directions</Link>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div className="shadow-2xl overflow-hidden" style={{ boxShadow: '0 24px 64px rgba(74,63,53,0.15)' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d7772.3!2d80.267!3d13.095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f5a6b1e7851%3A0x2b08c4a3e6e2e2e2!2sVepery%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="320"
                  style={{ border: 'none', filter: 'grayscale(15%) contrast(1.05)', display: 'block' }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Khiara Store Location"
                />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  )
}
