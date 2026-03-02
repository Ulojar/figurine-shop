'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import Header from '@/components/Header'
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-lg font-semibold text-white mb-4">Shipping Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { id: 'name', label: 'Full Name', placeholder: 'Tony Stark', colSpan: true },
            { id: 'email', label: 'Email', placeholder: 'tony@stark.com', colSpan: true },
            { id: 'address', label: 'Address', placeholder: '10880 Malibu Point', colSpan: true },
            { id: 'city', label: 'City', placeholder: 'Malibu', colSpan: false },
            { id: 'zip', label: 'ZIP / Postcode', placeholder: '90265', colSpan: false },
          ].map((field) => (
            <div key={field.id} className={field.colSpan ? 'sm:col-span-2' : ''}>
              <label className="block text-sm text-gray-400 mb-1">{field.label}</label>
              <input
                type="text"
                placeholder={field.placeholder}
                value={form[field.id as keyof typeof form]}
                onChange={(e) => setForm((f) => ({ ...f, [field.id]: e.target.value }))}
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-lg font-semibold text-white mb-4">Payment</h2>
        <PaymentElement />
      </div>

      {error && <p className="text-red-400 text-sm bg-red-400/10 px-4 py-3 rounded-xl">{error}</p>}

      <button
        type="submit"
        disabled={loading || !stripe}
        className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 font-bold py-4 rounded-xl text-lg transition-colors"
      >
        {loading ? 'Processing...' : `Pay ${total}`}
      </button>
    </form>
  )
}

export default function CheckoutPage() {
  const { cart, currency, cartTotal, formatPrice } = useStore()
  const [clientSecret, setClientSecret] = useState('')
  const [error, setError] = useState('')
  const total = cartTotal()

  useEffect(() => {
    if (cart.length === 0) return

    fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        currency,
        items: cart.map((item) => ({
          name: item.product.name,
          price: item.product.prices[currency],
          quantity: item.quantity,
        })),
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error)
        else setClientSecret(data.clientSecret)
      })
      .catch(() => setError('Failed to initialize payment'))
  }, [cart, currency])

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-400 mb-8">Your cart is empty.</p>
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
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="text-gray-400 hover:text-white transition-colors">← Cart</Link>
          <h1 className="text-3xl font-bold text-white">Checkout</h1>
        </div>

        {/* Order summary */}
        <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800 mb-6">
          {cart.map((item) => (
            <div key={item.product.id} className="flex justify-between py-2 text-sm">
              <span className="text-gray-300">{item.product.name} × {item.quantity}</span>
              <span className="text-white font-semibold">{formatPrice(item.product.prices[currency] * item.quantity)}</span>
            </div>
          ))}
          <div className="border-t border-gray-800 mt-2 pt-2 flex justify-between font-bold">
            <span className="text-white">Total</span>
            <span className="text-yellow-400 text-lg">{formatPrice(total)}</span>
          </div>
        </div>

        {error && <p className="text-red-400 bg-red-400/10 px-4 py-3 rounded-xl mb-4">{error}</p>}

        {clientSecret ? (
          <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'night' } }}>
            <CheckoutForm total={formatPrice(total)} />
          </Elements>
        ) : !error ? (
          <div className="text-center py-12 text-gray-400">Initializing payment...</div>
        ) : null}
      </div>
    </>
  )
}
