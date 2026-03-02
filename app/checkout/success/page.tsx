import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ background: 'var(--bg)' }}>
      <div className="text-6xl mb-6">🔒</div>
      <h1 className="bebas mb-3" style={{ fontSize: '56px', letterSpacing: '4px', color: 'var(--text)' }}>
        SECURED
      </h1>
      <p className="mb-2 text-lg font-semibold" style={{ color: 'var(--gold)' }}>Order Confirmed</p>
      <p className="mb-10 max-w-md" style={{ color: 'var(--muted)', fontFamily: 'Inter' }}>
        Your collectibles are locked in. You'll receive a confirmation email shortly.
        Ships within 3–5 business days.
      </p>
      <Link href="/" className="inline-block bebas text-lg py-4 px-10 hover:opacity-80 transition-opacity"
        style={{ background: 'var(--cta)', color: 'var(--text)', letterSpacing: '3px', borderRadius: 0 }}>
        BACK TO THE VAULT
      </Link>
    </div>
  )
}
