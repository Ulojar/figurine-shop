import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

const CURRENCY_MAP: Record<string, string> = {
  USD: 'usd',
  EUR: 'eur',
  GBP: 'gbp',
}

export async function POST(req: NextRequest) {
  try {
    const { items, currency } = await req.json()

    const stripeCurrency = CURRENCY_MAP[currency] || 'usd'

    const amount = Math.round(
      items.reduce(
        (sum: number, item: { price: number; quantity: number }) =>
          sum + item.price * item.quantity,
        0
      ) * 100
    )

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: stripeCurrency,
      automatic_payment_methods: { enabled: true },
      metadata: {
        items: JSON.stringify(items.map((i: { name: string; quantity: number }) => ({ name: i.name, qty: i.quantity }))),
      },
    })

    return NextResponse.json({ clientSecret: paymentIntent.client_secret })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
