import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Vault — Marvel & DC Collectibles',
  description: 'Premium Marvel & DC collectible figurines. Limited editions. Ships to USA, Germany & UK.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
