'use client'
import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import CartDrawer from '@/components/CartDrawer'
import { products } from '@/lib/products'

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)
  const [viewers, setViewers] = useState(47)

  // Simulate live viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers((v) => v + Math.floor(Math.random() * 3) - 1)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Comic grid pattern: featured (0), normal (1,2,3,4), then normal (5,6), featured (reuse 0 slot differently)
  // Products: 0=featured, 1-4=normal around it, 5=normal row
  const featured = products[0]
  const side = products.slice(1, 5)
  const bottom = products.slice(5)

  return (
    <>
      <Header onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-4"
        style={{ minHeight: '100vh', background: 'var(--bg)' }}>
        {/* Arc glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,127,255,0.12) 0%, transparent 70%)'
        }} />

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Featured hero image */}
          <div className="mb-8 flex justify-center">
            <img
              src={featured.image}
              alt={featured.name}
              className="w-48 h-48 sm:w-64 sm:h-64 object-cover rounded"
              style={{ filter: 'drop-shadow(0 0 40px #3B7FFF88)' }}
            />
          </div>

          <h1 className="bebas mb-3" style={{ fontSize: 'clamp(52px, 10vw, 72px)', color: 'var(--text)', letterSpacing: '4px' }}>
            THE VAULT
          </h1>
          <p className="mb-8 text-base sm:text-lg" style={{ color: 'var(--muted)', fontFamily: 'Inter, sans-serif' }}>
            Premium Collectibles. Marvel · DC · Limited Editions
          </p>

          <a href="#products"
            className="inline-block bebas text-lg transition-opacity hover:opacity-80"
            style={{
              background: 'var(--cta)',
              color: 'var(--text)',
              padding: '16px 40px',
              borderRadius: '0',
              letterSpacing: '3px',
            }}>
            ENTER THE VAULT
          </a>
        </div>

        {/* Live counter — bottom right */}
        <div className="absolute bottom-6 right-6 flex items-center gap-2"
          style={{ color: 'var(--muted)', fontFamily: 'Inter, sans-serif', fontSize: '13px' }}>
          <span className="pulse-dot w-2 h-2 rounded-full" style={{ background: '#2A9D5C', display: 'inline-block' }} />
          <span>{viewers} collectors online</span>
        </div>
      </section>

      {/* COMIC PANEL GRID */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="bebas mb-10" style={{ fontSize: '48px', letterSpacing: '2px', color: 'var(--text)' }}>
          COLLECTION
        </h2>

        {/* Row 1: featured (span 2) + 4 small */}
        <div className="comic-grid mb-4">
          <div className="featured">
            <ProductCard product={featured} featured />
          </div>
          {side.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* Row 2: 3 in a row */}
        {bottom.length > 0 && (
          <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {bottom.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="py-10 text-center" style={{ borderTop: '1px solid var(--border)', color: 'var(--muted)', fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>
        © 2025 The Vault. Secure payments via Stripe.
        &nbsp;Ships to USA 🇺🇸 &nbsp;Germany 🇩🇪 &nbsp;UK 🇬🇧
      </footer>
    </>
  )
}
