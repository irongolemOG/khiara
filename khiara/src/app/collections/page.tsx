import type { Metadata } from 'next'
import Link from 'next/link'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import ProductCard from '@/components/ProductCard'
import { products, categories } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Collections — KHIARA',
  description: 'Explore our curated fashion collections.',
}

export default function CollectionsPage() {
  return (
    <>
      {/* Page header */}
      <div className="pt-32 pb-16 text-center" style={{ background: 'linear-gradient(135deg, #f8f5f2 0%, #f3e8e6 100%)' }}>
        <AnimateOnScroll>
          <p className="section-eyebrow mb-3">Curated For You</p>
          <h1 className="section-title mb-4">Our <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Collections</em></h1>
          <div className="w-12 h-px mx-auto mb-5" style={{ background: 'linear-gradient(to right, transparent, #c8a97e, transparent)' }} />
          <p className="font-serif text-base font-light text-[#7a6b5e] max-w-md mx-auto leading-relaxed">
            Explore our curated fashion collections — each piece handpicked to blend timeless elegance with modern style.
          </p>
        </AnimateOnScroll>
      </div>

      {/* Category filter tabs */}
      <div className="sticky top-[64px] z-40 bg-[#f8f5f2]/95 backdrop-blur-sm border-b border-[#e8dfd8] py-3">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
            <button className="shrink-0 font-inter text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#c8a97e] text-[#1a1410] px-4 py-2">
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                className="shrink-0 font-inter text-[11px] font-medium tracking-[0.15em] uppercase text-[#7a6b5e] px-4 py-2 border border-[#e8dfd8] hover:border-[#c8a97e] hover:text-[#a07d52] transition-colors duration-300"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products grid */}
      <section className="py-16 bg-[#f8f5f2]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {products.map((product) => (
                <AnimateOnScroll key={product.id}>
                  <ProductCard product={product} />
                </AnimateOnScroll>
              ))}
            </div>
          ) : (
            /* Empty state — coming soon */
            <AnimateOnScroll>
              <div className="text-center py-24 max-w-lg mx-auto">
                <div className="w-16 h-16 rounded-full bg-[#f3e8e6] flex items-center justify-center mx-auto mb-6">
                  <svg width="28" height="28" fill="none" stroke="#c8a97e" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                  </svg>
                </div>
                <h2 className="font-serif text-2xl font-light text-[#4a3f35] mb-3">
                  New Arrivals Coming Soon
                </h2>
                <p className="font-serif text-base italic text-[#7a6b5e] leading-relaxed mb-8">
                  Our team is carefully curating beautiful new pieces for you. Connect with us on WhatsApp to be the first to know!
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href="https://wa.me/918110000284?text=Hi!%20Please%20notify%20me%20when%20new%20collections%20are%20available."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    Get Notified on WhatsApp
                  </a>
                  <Link href="/" className="btn-outline-dark">Back to Home</Link>
                </div>
              </div>
            </AnimateOnScroll>
          )}
        </div>
      </section>

      {/* Category cards */}
      <section className="py-16 bg-[#e8dfd8]/40 border-t border-[#e8dfd8]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <AnimateOnScroll className="text-center mb-10">
            <p className="section-eyebrow mb-3">Browse By Style</p>
            <h2 className="font-serif text-[28px] font-light text-[#4a3f35]">Shop By <em style={{ fontStyle: 'italic', color: '#a07d52' }}>Category</em></h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {categories.map((cat, i) => (
              <AnimateOnScroll key={cat.slug} delay={i * 50}>
                <a
                  href={`https://wa.me/918110000284?text=Hi%20I%20want%20to%20know%20about%20your%20${encodeURIComponent(cat.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 bg-white hover:bg-[#f8f5f2] border border-[#e8dfd8] hover:border-[#c8a97e] card-hover group transition-colors duration-300"
                >
                  <div className="font-inter text-[10px] tracking-[0.22em] uppercase text-[#c8a97e] mb-1">{cat.subtitle}</div>
                  <h3 className="font-serif text-[15px] font-medium text-[#4a3f35] group-hover:text-[#a07d52] transition-colors">{cat.name}</h3>
                  <span className="inline-flex items-center gap-1.5 mt-3 font-inter text-[10px] tracking-[0.15em] uppercase text-[#7a6b5e] group-hover:text-[#c8a97e] transition-colors">
                    Enquire <span>→</span>
                  </span>
                </a>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
