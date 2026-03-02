'use client'
import { useStore } from '@/lib/store'

const SafeIcon = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="12" width="48" height="40" rx="4" stroke="var(--iron)" strokeWidth="2"/>
    <circle cx="32" cy="32" r="8" stroke="var(--iron)" strokeWidth="2"/>
    <circle cx="32" cy="32" r="3" fill="var(--iron)"/>
    <rect x="40" y="29" width="10" height="6" rx="2" stroke="var(--iron)" strokeWidth="1.5"/>
    <rect x="14" y="52" width="8" height="4" rx="1" fill="var(--iron)"/>
    <rect x="42" y="52" width="8" height="4" rx="1" fill="var(--iron)"/>
  </svg>
)

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, currency, removeFromCart, updateQuantity, cartTotal, formatPrice } = useStore()
  const total = cartTotal()

  return (
    <>
      {/* Overlay */}
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose} />

      {/* Drawer */}
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid var(--border)' }}>
          <h2 className="bebas text-3xl" style={{ letterSpacing: '2px' }}>
            YOUR VAULT ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button onClick={onClose} className="p-2 rounded hover:bg-white/5 transition-colors" style={{ color: 'var(--muted)' }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <SafeIcon />
              <p style={{ color: 'var(--muted)', fontFamily: 'Inter, sans-serif' }}>
                Your vault is empty.<br />Start collecting.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex items-center gap-3 rounded p-3" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <img src={item.product.image} alt={item.product.name} className="w-14 h-14 object-cover rounded" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">{item.product.name}</p>
                  <p className="text-sm font-bold" style={{ color: 'var(--cta)' }}>
                    {formatPrice(item.product.prices[currency])}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="w-6 h-6 rounded text-sm flex items-center justify-center hover:bg-white/10 transition-colors"
                    style={{ color: 'var(--muted)' }}>−</button>
                  <span className="w-5 text-center text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-6 h-6 rounded text-sm flex items-center justify-center hover:bg-white/10 transition-colors"
                    style={{ color: 'var(--muted)' }}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} style={{ color: 'var(--muted)' }} className="hover:text-white transition-colors text-xs">✕</button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6" style={{ borderTop: '2px solid var(--gold)' }}>
            <div className="flex justify-between items-center mb-4">
              <span style={{ color: 'var(--muted)', fontFamily: 'Inter' }}>Total</span>
              <span className="text-2xl font-bold" style={{ color: 'var(--gold)' }}>{formatPrice(total)}</span>
            </div>
            <a href="/checkout"
              className="block w-full text-center py-4 bebas text-lg transition-opacity hover:opacity-80"
              style={{ background: 'var(--cta)', color: 'var(--text)', letterSpacing: '3px', borderRadius: '0' }}>
              SECURE CHECKOUT
            </a>
          </div>
        )}
      </div>
    </>
  )
}
