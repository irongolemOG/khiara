# KHIARA — Next.js Website

A luxury fashion website for **Khiara**, built with **Next.js 14 (App Router)** + **Tailwind CSS**.
Designed for free deployment on **Vercel**.

---

## 🚀 Quick Deploy to Vercel

1. **Upload this project to GitHub** (create a new repo, push all files)
2. Go to [vercel.com](https://vercel.com) → New Project → Import your GitHub repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Done! Your site is live.

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:3000
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (navbar, footer, fonts)
│   ├── globals.css         ← Global styles + Tailwind
│   ├── page.tsx            ← Home page
│   ├── collections/
│   │   └── page.tsx        ← Collections page
│   ├── about/
│   │   └── page.tsx        ← About Us page
│   ├── visit/
│   │   └── page.tsx        ← Visit Store page
│   └── contact/
│       ├── page.tsx        ← Server wrapper (metadata)
│       └── ContactPage.tsx ← Client component (form)
├── components/
│   ├── Navbar.tsx          ← Sticky responsive navbar
│   ├── Footer.tsx          ← Dark luxury footer
│   ├── WhatsAppFloat.tsx   ← Floating WhatsApp button
│   ├── AnimateOnScroll.tsx ← Scroll reveal component
│   └── ProductCard.tsx     ← Product card with WhatsApp CTA
└── lib/
    └── data.ts             ← Products, categories, WhatsApp config
public/
└── images/                 ← Add your product photos here
    └── README.md           ← Image naming guide
```

---

## 🛍️ Adding Products

Edit `src/lib/data.ts` and add to the `products` array:

```ts
export const products: Product[] = [
  {
    id: 'prod-001',
    name: 'Gold Embroidered Saree',
    price: '₹8,500',
    category: 'Designer Sarees',
    sizes: ['Free Size'],
    image: '/images/products/gold-saree.jpg',
    badge: 'Bestseller', // optional
  },
  // add more...
]
```

Place photos in `public/images/products/`.

**WhatsApp links are automatic** — each product card generates a WhatsApp link with the product name.

---

## 🖼️ Adding Images

Drop images into `public/images/` and reference as `/images/your-file.jpg`.

For best performance:
- Use JPG or WebP
- Resize to ~800×1000px
- Keep under 200KB (Next.js Image component optimizes further)

---

## 🎨 Customization

### Colors (`src/app/globals.css` + `tailwind.config.ts`)
```css
--cream: #f8f5f2
--beige: #e8dfd8
--blush: #f3e8e6
--gold: #c8a97e
--gold-dark: #a07d52
--brown: #4a3f35
```

### Contact Info (`src/lib/data.ts`)
```ts
export const WA_NUMBER = '918110000284'
```

### Store Map (`src/app/visit/page.tsx` + `src/app/page.tsx`)
Replace the Google Maps embed src with your exact store pin.

---

## 📞 Contact & Store Details

Update these in the relevant pages if they change:
- **Phone:** 8110000284
- **Email:** contact.khiara@gmail.com
- **Instagram:** [@khiara_vepery](https://www.instagram.com/khiara_vepery)
- **Location:** Vepery, Chennai, Tamil Nadu

---

## ⚡ Performance Features

- Next.js `Image` component for all images (auto-optimize, lazy load)
- Google Fonts with `display: swap`
- CSS-only animations (no heavy JS)
- IntersectionObserver for scroll reveals
- Server Components by default (only form = client component)
- Minimal JavaScript bundle

---

## 🔧 Tech Stack

| Tool | Version |
|------|---------|
| Next.js | 14.2.5 (App Router) |
| React | 18 |
| Tailwind CSS | 3.4 |
| TypeScript | 5 |

---

Built with ❤️ for Khiara, Chennai.
