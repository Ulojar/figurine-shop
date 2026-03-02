'use client'
import { Product } from '@/lib/products'
import { useStore } from '@/lib/store'

const BADGE_COLORS: Record<string, string> = {
  'LIMITED': '#D4A847',
  'NEW': '#3B7FFF',
  'IN STOCK': '#2A9D5C',
  'SOLD OUT': '#7A7A8C',
}

export default function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const { addToCart, currency, formatPrice } = useStore()

  const badge = product.badge?.toUpperCase() || 'IN STOCK'
  const badgeColor = BADGE_COLORS[badge] || BADGE_COLORS['IN STOCK']

  return (
    <div className="product-card" style={{ minHeight: featured ? '480px' : '360px' }}>
      {/* Image */}
      <div className="relative w-full" style={{ height: featured ? '320px' : '220px', overflow: 'hidden', background: 'var(--bg)' }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          style={{ filter: featured ? 'drop-shadow(0 0 40px #3B7FFF88)' : undefined }}
        />
        {/* Badge */}
        <span className="absolute top-3 left-3 bebas px-2 py-1 text-sm"
          style={{ background: badgeColor, color: '#fff', letterSpacing: '2px', borderRadius: '2px' }}>
          {badge}
        </span>
        {/* Category */}
        <span className="absolute top-3 right-3 text-xs font-semibold px-2 py-1"
          style={{
            background: product.category === 'Marvel' ? '#E63030' : '#1a3a8f',
            color: '#fff', borderRadius: '2px'
          }}>
          {product.category}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="bebas mb-1" style={{ fontSize: featured ? '28px' : '22px', letterSpacing: '1px' }}>
          {product.name}
        </h3>
        <p className="text-sm mb-3" style={{ color: 'var(--muted)', lineHeight: '1.5' }}>
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold" style={{ color: 'var(--cta)' }}>
            {formatPrice(product.prices[currency])}
          </span>
        </div>
      </div>

      {/* Slide-up Add Button */}
      <button className="add-btn" onClick={() => addToCart(product)}>
        ADD TO VAULT
      </button>
    </div>
  )
}
