import Image from 'next/image'
import { Product, getWhatsAppLink } from '@/lib/data'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const waLink = getWhatsAppLink(product.name)

  return (
    <div className="product-card card-hover group">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#f3e8e6]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="prod-img object-cover object-top"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading="lazy"
        />
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#c8a97e] text-[#1a1410] text-[9px] font-semibold tracking-[0.2em] uppercase px-3 py-1">
            {product.badge}
          </div>
        )}
        {/* WhatsApp hover overlay */}
        <div className="prod-action absolute bottom-4 inset-x-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white text-[11px] font-semibold tracking-widest uppercase py-2.5 w-full hover:bg-[#128C7E] transition-colors duration-300"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
              <path d="M12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413A11.815 11.815 0 0012.05 0z"/>
            </svg>
            Buy on WhatsApp
          </a>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#a07d52] mb-1">{product.category}</div>
        <h3 className="font-serif text-[15px] font-medium text-[#4a3f35] leading-snug mb-2">{product.name}</h3>
        <div className="flex items-center justify-between">
          <span className="font-serif text-lg text-[#a07d52]">{product.price}</span>
          <div className="flex gap-1">
            {product.sizes.slice(0, 3).map((s) => (
              <span
                key={s}
                className="text-[9px] border border-[#e8dfd8] text-[#7a6b5e] px-2 py-1 tracking-wide"
              >
                {s}
              </span>
            ))}
            {product.sizes.length > 3 && (
              <span className="text-[9px] border border-[#e8dfd8] text-[#7a6b5e] px-2 py-1">+{product.sizes.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
