'use client'
import Link from 'next/link'
import { useState } from 'react'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'
import { useStore } from '@/lib/store'

export default function CartPage() {
  const [cartOpen, setCartOpen] = useState(false)
  const { cart, currency, removeFromCart, updateQuantity, cartTotal, formatPrice } = useStore()
  const total = cartTotal()

  if (cart.length === 0) {
    return (
      <>
        <Header onCartOpen={() => setCartOpen(true)} />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <p className="text-4xl mb-4 bebas tracking-widest" style={{ color: 'var(--muted)' }}>VAULT EMPTY</p>
          <p className="mb-8" style={{ color: 'var(--muted)', fontFamily: 'Inter' }}>Your vault is empty. Start collecting.</p>
          <Link href="/" className="inline-block bebas text-lg py-4 px-10 hover:opacity-80 transition-opacity"
            style={{ background: 'var(--cta)', color: 'var(--text)', letterSpacing: '3px', borderRadius: 0 }}>
            ENTER THE VAULT
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Header onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="bebas text-5xl mb-8 tracking-widest">YOUR VAULT</h1>

        <div className="space-y-3 mb-8">
          {cart.map((item) => (
            <div key={item.product.id} className="flex items-center gap-4 p-4 rounded"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{item.product.name}</p>
                <p className="text-sm font-bold" style={{ color: 'var(--cta)' }}>
                  {formatPrice(item.product.prices[currency])}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10 transition-colors"
                  style={{ color: 'var(--muted)' }}>−</button>
                <span className="w-5 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10 transition-colors"
                  style={{ color: 'var(--muted)' }}>+</button>
              </div>
              <div className="text-right">
                <p className="font-bold">{formatPrice(item.product.prices[currency] * item.quantity)}</p>
                <button onClick={() => removeFromCart(item.product.id)} className="text-xs hover:text-white transition-colors"
                  style={{ color: 'var(--muted)' }}>remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded" style={{ background: 'var(--card)', borderTop: '2px solid var(--gold)' }}>
          <div className="flex justify-between items-center mb-6">
            <span style={{ color: 'var(--muted)' }}>Total</span>
            <span className="text-3xl font-bold" style={{ color: 'var(--gold)' }}>{formatPrice(total)}</span>
          </div>
          <Link href="/checkout" className="block w-full text-center bebas text-lg py-4 hover:opacity-80 transition-opacity"
            style={{ background: 'var(--cta)', color: 'var(--text)', letterSpacing: '3px', borderRadius: 0 }}>
            SECURE CHECKOUT
          </Link>
          <Link href="/" className="block w-full text-center mt-3 text-sm hover:text-white transition-colors"
            style={{ color: 'var(--muted)' }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </>
  )
}
