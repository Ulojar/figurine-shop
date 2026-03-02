import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Currency, Product, CURRENCY_SYMBOLS } from './products'

export interface CartItem {
  product: Product
  quantity: number
}

interface StoreState {
  cart: CartItem[]
  currency: Currency
  setCurrency: (c: Currency) => void
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, qty: number) => void
  clearCart: () => void
  cartTotal: () => number
  cartCount: () => number
  formatPrice: (price: number) => string
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      currency: 'USD',

      setCurrency: (currency) => set({ currency }),

      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              cart: state.cart.map((i) =>
                i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            }
          }
          return { cart: [...state.cart, { product, quantity: 1 }] }
        }),

      removeFromCart: (productId) =>
        set((state) => ({ cart: state.cart.filter((i) => i.product.id !== productId) })),

      updateQuantity: (productId, qty) =>
        set((state) => ({
          cart:
            qty <= 0
              ? state.cart.filter((i) => i.product.id !== productId)
              : state.cart.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i)),
        })),

      clearCart: () => set({ cart: [] }),

      cartTotal: () => {
        const { cart, currency } = get()
        return cart.reduce((sum, item) => sum + item.product.prices[currency] * item.quantity, 0)
      },

      cartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),

      formatPrice: (price: number) => {
        const { currency } = get()
        return `${CURRENCY_SYMBOLS[currency]}${price.toFixed(2)}`
      },
    }),
    { name: 'figurine-shop-cart' }
  )
)
