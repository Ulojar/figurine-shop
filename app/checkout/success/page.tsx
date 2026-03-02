import Link from 'next/link'
import Header from '@/components/Header'

export default function SuccessPage() {
  return (
    <>
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-7xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold text-white mb-3">Order Confirmed!</h1>
        <p className="text-gray-400 text-lg mb-8">
          Thank you for your purchase. You'll receive a confirmation email shortly.
          Your figurines will ship within 3-5 business days.
        </p>
        <Link href="/" className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-4 rounded-xl text-lg transition-colors">
          Shop More Figurines
        </Link>
      </div>
    </>
  )
}
