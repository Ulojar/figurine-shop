'use client'
import { useStore } from '@/lib/store'
import { Currency } from '@/lib/products'

const CURRENCIES: Currency[] = ['USD', 'EUR', 'GBP']

export default function Header({ onCartOpen }: { onCartOpen: () => void }) {
  const { cartCount, currency, setCurrency } = useStore()
  const count = cartCount()

  return (
    <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}
      className="sticky top-0 z-50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="/" className="bebas text-2xl tracking-widest" style={{ color: 'var(--text)' }}>
          THE <span style={{ color: 'var(--arc)' }}>VAULT</span>
        </a>

        <div className="flex items-center gap-4">
          {/* Currency switcher */}
          <div className="flex gap-1 rounded p-1" style={{ background: 'var(--card)' }}>
            {CURRENCIES.map((c) => (
              <button key={c} onClick={() => setCurrency(c)}
                className="px-2 py-1 rounded text-xs font-semibold transition-colors"
                style={{
                  background: currency === c ? 'var(--arc)' : 'transparent',
                  color: currency === c ? '#fff' : 'var(--muted)',
                  fontFamily: 'Bebas Neue, sans-serif',
                  letterSpacing: '1px',
                }}>
                {c}
              </button>
            ))}
          </div>

          {/* Cart trigger */}
          <button onClick={onCartOpen} className="relative flex items-center gap-2 px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
            style={{ background: 'var(--cta)', color: 'var(--text)', fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '2px', fontSize: '15px', borderRadius: '0' }}>
            VAULT
            {count > 0 && (
              <span className="bg-white text-xs font-bold px-1.5 py-0.5 rounded" style={{ color: 'var(--cta)' }}>
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
