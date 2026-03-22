export interface Product {
  id: string
  name: string
  price: string
  category: string
  sizes: string[]
  image: string
  badge?: string
}

export interface Category {
  name: string
  slug: string
  image: string
  subtitle: string
}

export const categories: Category[] = [
  { name: 'Designer Sarees', slug: 'designer-sarees', image: '/images/cat-saree.jpg', subtitle: 'Handcrafted Elegance' },
  { name: 'Salwars', slug: 'salwars', image: '/images/cat-salwar.jpg', subtitle: 'Graceful Comfort' },
  { name: 'Kurtis', slug: 'kurtis', image: '/images/cat-kurti.jpg', subtitle: 'Modern Tradition' },
  { name: 'Co-ord Sets', slug: 'coord-sets', image: '/images/cat-coord.jpg', subtitle: 'Effortless Chic' },
  { name: 'Dress Materials', slug: 'dress-materials', image: '/images/cat-dress.jpg', subtitle: 'Create Your Look' },
  { name: 'Indo-Western', slug: 'indo-western', image: '/images/cat-indo.jpg', subtitle: 'East Meets West' },
  { name: 'Shirts', slug: 'shirts', image: '/images/cat-shirt.jpg', subtitle: 'Everyday Elegance' },
]

export const products: Product[] = [
  // Products will be added here when ready
  // Example structure:
  // {
  //   id: 'prod-001',
  //   name: 'Gold Embroidered Saree',
  //   price: '₹8,500',
  //   category: 'Designer Sarees',
  //   sizes: ['Free Size'],
  //   image: '/images/products/gold-saree.jpg',
  //   badge: 'Bestseller',
  // },
]

export const WA_NUMBER = '918110000284'
export const WA_BASE = `https://wa.me/${WA_NUMBER}`

export function getWhatsAppLink(productName: string): string {
  const text = encodeURIComponent(`Hi, I want to buy this product: ${productName}`)
  return `${WA_BASE}?text=${text}`
}
