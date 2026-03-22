import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f8f5f2 0%, #f3e8e6 100%)' }}>
      <div className="text-center px-6">
        <div className="font-serif text-[120px] font-light text-[#c8a97e]/30 leading-none mb-4">404</div>
        <h1 className="font-serif text-3xl font-light text-[#4a3f35] mb-3">Page not found</h1>
        <p className="font-serif text-base italic text-[#7a6b5e] mb-8">The page you&apos;re looking for has wandered away.</p>
        <Link href="/" className="btn-gold">Back to Home</Link>
      </div>
    </div>
  )
}
