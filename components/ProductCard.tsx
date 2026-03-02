'use client'
import Image from 'next/image'
import { Product } from '@/lib/products'
import { useStore } from '@/lib/store'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, currency, formatPrice } = useStore()

  return (
    <div className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-yellow-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-yellow-400/10">
      <div className="relative aspect-square overflow-hidden bg-gray-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full ${
            product.category === 'Marvel'
              ? 'bg-red-600 text-white'
              : 'bg-blue-700 text-white'
          }`}
        >
          {product.category}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-white text-lg mb-1">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-yellow-400">
            {formatPrice(product.prices[currency])}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-semibold px-4 py-2 rounded-xl transition-colors text-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
