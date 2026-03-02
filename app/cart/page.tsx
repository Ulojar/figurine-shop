'use client'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import { useStore } from '@/lib/store'

export default function CartPage() {
  const { cart, currency, removeFromCart, updateQuantity, cartTotal, formatPrice } = useStore()
  const total = cartTotal()

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Add some legendary figurines!</p>
          <Link href="/" className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-6 py-3 rounded-xl transition-colors">
            Browse Figurines
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>

        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div key={item.product.id} className="bg-gray-900 rounded-2xl p-4 flex items-center gap-4 border border-gray-800">
              <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white">{item.product.name}</h3>
                <p className="text-yellow-400 font-bold">{formatPrice(item.product.prices[currency])}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-bold flex items-center justify-center transition-colors"
                >
                  −
                </button>
                <span className="w-6 text-center text-white font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 text-white font-bold flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-bold text-white">{formatPrice(item.product.prices[currency] * item.quantity)}</p>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-red-400 hover:text-red-300 text-sm transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-400 text-lg">Total</span>
            <span className="text-3xl font-bold text-yellow-400">{formatPrice(total)}</span>
          </div>
          <Link
            href="/checkout"
            className="block w-full bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-4 rounded-xl text-center text-lg transition-colors"
          >
            Proceed to Checkout
          </Link>
          <Link href="/" className="block w-full text-center text-gray-400 hover:text-white mt-3 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </>
  )
}
