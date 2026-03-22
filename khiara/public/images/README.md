# KHIARA — Image Assets

Place your product and category images in this folder.

## Expected image files:

### Category images (used in home + collections pages):
- `cat-saree.jpg`     — Designer Sarees
- `cat-salwar.jpg`    — Salwars
- `cat-kurti.jpg`     — Kurtis
- `cat-coord.jpg`     — Co-ord Sets
- `cat-dress.jpg`     — Dress Materials
- `cat-indo.jpg`      — Indo-Western
- `cat-shirt.jpg`     — Shirts

### Recommended size:
- Category images: 800×1000px (portrait)
- Product images: 600×800px (portrait)
- Hero image: 1920×1080px (landscape)

### Format:
- JPG or WebP for photos
- Keep file size under 200KB each (Next.js Image will optimize further)

## Adding products:
Edit `src/lib/data.ts` and add entries to the `products` array.

Example:
```ts
{
  id: 'prod-001',
  name: 'Gold Embroidered Saree',
  price: '₹8,500',
  category: 'Designer Sarees',
  sizes: ['Free Size'],
  image: '/images/products/gold-saree.jpg',
  badge: 'Bestseller',
}
```
