import type { Metadata } from 'next'
import ContactPage from './ContactPage'

export const metadata: Metadata = {
  title: 'Contact — KHIARA',
  description: 'Get in touch with Khiara. Call, email, or message us on WhatsApp.',
}

export default function Page() {
  return <ContactPage />
}
