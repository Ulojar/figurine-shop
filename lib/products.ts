export type Currency = 'USD' | 'EUR' | 'GBP'

export interface Product {
  id: string
  name: string
  description: string
  image: string
  prices: Record<Currency, number>
  category: 'Marvel' | 'DC'
  badge?: string
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
}

export const products: Product[] = [
  {
    id: 'iron-man-mark50',
    name: 'Iron Man Mark 50',
    description: 'Highly detailed die-cast figurine from Avengers: Infinity War. 12" scale with LED arc reactor.',
    image: 'https://picsum.photos/seed/ironman/400/400',
    prices: { USD: 89.99, EUR: 82.99, GBP: 71.99 },
    category: 'Marvel',
    badge: 'Bestseller',
  },
  {
    id: 'spider-man-classic',
    name: 'Spider-Man Classic',
    description: 'Classic Amazing Spider-Man 1:6 scale figure with web accessories and multiple hands.',
    image: 'https://picsum.photos/seed/spiderman/400/400',
    prices: { USD: 64.99, EUR: 59.99, GBP: 51.99 },
    category: 'Marvel',
  },
  {
    id: 'batman-dark-knight',
    name: 'Batman Dark Knight',
    description: 'Premium Dark Knight Returns Batman with fabric cape and display stand.',
    image: 'https://picsum.photos/seed/batman/400/400',
    prices: { USD: 74.99, EUR: 68.99, GBP: 59.99 },
    category: 'DC',
    badge: 'New',
  },
  {
    id: 'thor-ragnarok',
    name: 'Thor Ragnarok',
    description: 'Thor in Gladiator armor with Stormbreaker. Highly articulated with cloth elements.',
    image: 'https://picsum.photos/seed/thor/400/400',
    prices: { USD: 79.99, EUR: 73.99, GBP: 63.99 },
    category: 'Marvel',
  },
  {
    id: 'wonder-woman',
    name: 'Wonder Woman',
    description: 'Diana Prince in full armor with lasso of truth and shield. Premium 1:6 scale.',
    image: 'https://picsum.photos/seed/wonderwoman/400/400',
    prices: { USD: 69.99, EUR: 64.99, GBP: 55.99 },
    category: 'DC',
  },
  {
    id: 'thanos-infinity',
    name: 'Thanos Infinity',
    description: 'Thanos with Infinity Gauntlet — all 6 stones included. Limited edition with light effects.',
    image: 'https://picsum.photos/seed/thanos/400/400',
    prices: { USD: 94.99, EUR: 87.99, GBP: 75.99 },
    category: 'Marvel',
    badge: 'Limited',
  },
]
