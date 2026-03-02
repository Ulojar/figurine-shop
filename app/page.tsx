import Header from '@/components/Header'
import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/products'

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-b from-gray-900 to-gray-950 py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(202,168,44,0.15)_0%,_transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block bg-yellow-400/10 text-yellow-400 text-sm font-semibold px-4 py-1 rounded-full mb-4 border border-yellow-400/20">
            Premium Collectibles
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4 leading-tight">
            Marvel & DC<br />
            <span className="text-yellow-400">Figures</span>
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl mb-8 max-w-xl mx-auto">
            Premium 1:6 scale collectible figurines. Limited editions. Ships worldwide to USA, Germany & UK.
          </p>
          <a
            href="#products"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-8 py-4 rounded-xl text-lg transition-colors"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-white mb-8">All Figurines</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>© 2025 HeroFigures. Secure payments via Stripe. Ships to USA 🇺🇸 Germany 🇩🇪 UK 🇬🇧</p>
      </footer>
    </>
  )
}
