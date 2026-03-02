'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'
import { useStore } from '@/lib/store'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY || '')

function CheckoutForm({ total }: { total: string }) {
  const stripe = useStripe()
  const elements = useElements()
  const router = useRouter()
  const { clearCart } = useStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return
    setLoading(true)
    setError('')

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
        payment_method_data: {
          billing_details: {
            name: form.name,
            email: form.email,
            address: { line1: form.address, city: form.city, postal_code: form.zip },
          },
        },
      },
    })

    if (stripeError) {
      setError(stripeError.message || 'Payment failed')
      setLoading(false)
    } else {
      clearCart()
      router.push('/checkout/success')
    }
  }

  const fieldStyle = {
    width: '100%',
    background: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    padding: '12px 16px',
    color: 'var(--text)',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded p-6 space-y-4" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <h2 className="bebas text-2xl tracking-widest">SHIPPING</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { id: 'name', label: 'Full Name', placeholder: 'Tony Stark', span: true },
            { id: 'email', label: 'Email', placeholder: 'tony@stark.com', span: true },
            { id: 'address', label: 'Address', placeholder: '10880 Malibu Point', span: true },
            { id: 'city', label: 'City', placeholder: 'Malibu', span: false },
            { id: 'zip', label: 'ZIP', placeholder: '90265', span: false },
          ].map((f) => (
            <div key={f.id} className={f.span ? 'sm:col-span-2' : ''}>
              <label className="block text-xs mb-1 uppercase tracking-wider" style={{ color: 'var(--muted)', fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '2px' }}>
                {f.label}
              </label>
              <input type="text" placeholder={f.placeholder} required
                value={form[f.id as keyof typeof form]}
                onChange={(e) => setForm((p) => ({ ...p, [f.id]: e.target.value }))}
                style={fieldStyle}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <h2 className="bebas text-2xl tracking-widest mb-4">PAYMENT</h2>
        <PaymentElement />
      </div>

      {error && (
        <p className="text-sm px-4 py-3 rounded" style={{ color: '#ff6b6b', background: 'rgba(230,48,48,0.1)' }}>
          {error}
        </p>
      )}

      <button type="submit" disabled={loading || !stripe}
        className="w-full bebas text-lg py-4 transition-opacity hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: 'var(--cta)', color: 'var(--text)', letterSpacing: '3px', borderRadius: 0 }}>
        {loading ? 'PROCESSING...' : `PAY ${total}`}
      </button>
    </form>
  )
}

export default function CheckoutPage() {
  const [cartOpen, setCartOpen] = useState(false)
  const { cart, currency, cartTotal, formatPrice } = useStore()
  const [clientSecret, setClientSecret] = useState('')
  const [initError, setInitError] = useState('')
  const total = cartTotal()

  useEffect(() => {
    if (cart.length === 0) return
    fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        currency,
        items: cart.map((i) => ({
          name: i.product.name,
          price: i.product.prices[currency],
          quantity: i.quantity,
        })),
      }),
    })
      .then((r) => r.json())
      .then((d) => d.error ? setInitError(d.error) : setClientSecret(d.clientSecret))
      .catch(() => setInitError('Failed to initialize payment'))
  }, [cart, currency])

  if (cart.length === 0) {
    return (
      <>
        <Header onCartOpen={() => setCartOpen(true)} />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
          <p className="bebas text-4xl mb-6 tracking-widest" style={{ color: 'var(--muted)' }}>VAULT EMPTY</p>
          <Link href="/" className="inline-block bebas text-lg py-4 px-10 hover:opacity-80"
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
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="text-sm hover:text-white transition-colors" style={{ color: 'var(--muted)' }}>← Back</Link>
          <h1 className="bebas text-4xl tracking-widest">CHECKOUT</h1>
        </div>

        {/* Order summary */}
        <div className="rounded p-4 mb-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
          {cart.map((item) => (
            <div key={item.product.id} className="flex justify-between py-1 text-sm">
              <span style={{ color: 'var(--muted)' }}>{item.product.name} × {item.quantity}</span>
              <span className="font-semibold">{formatPrice(item.product.prices[currency] * item.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold mt-2 pt-2" style={{ borderTop: '1px solid var(--border)' }}>
            <span>Total</span>
            <span style={{ color: 'var(--gold)' }}>{formatPrice(total)}</span>
          </div>
        </div>

        {initError && (
          <p className="mb-4 px-4 py-3 rounded text-sm" style={{ color: '#ff6b6b', background: 'rgba(230,48,48,0.1)' }}>
            {initError}
          </p>
        )}

        {clientSecret ? (
          <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'night' } }}>
            <CheckoutForm total={formatPrice(total)} />
          </Elements>
        ) : !initError ? (
          <div className="text-center py-12" style={{ color: 'var(--muted)' }}>Initializing...</div>
        ) : null}
      </div>
    </>
  )
}
