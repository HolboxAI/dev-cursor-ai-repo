import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    client.get('/products').then((r) => setProducts(r.data.slice(0, 4)))
    client.get('/categories').then((r) => setCategories(r.data))
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-tea-700 via-tea-600 to-tea-800" />
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523920290228-4f321a939b4c?w=1600&q=80)' }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:py-32 text-center text-white">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur">
            Single-origin · Small-batch · Freshly sealed
          </span>
          <h1 className="mt-6 font-serif text-4xl sm:text-6xl font-bold leading-tight">
            Steep the extraordinary.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-tea-100">
            Discover premium loose-leaf teas sourced from the world's finest gardens,
            delivered to your cup at peak freshness.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/products" className="btn-gold text-base !px-7 !py-3">Shop the collection</Link>
            <Link to="/register" className="btn !px-7 !py-3 bg-white/10 text-white border border-white/30 hover:bg-white/20">
              Create account
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-serif text-3xl font-bold text-tea-800 text-center">Browse by category</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/products?category=${c.id}`}
              className="group relative h-40 overflow-hidden rounded-2xl shadow-soft"
            >
              <img src={c.imageUrl} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-tea-900/80 to-transparent" />
              <span className="absolute bottom-3 left-4 font-serif text-lg font-bold text-white">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 pb-8">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl font-bold text-tea-800">Featured teas</h2>
          <Link to="/products" className="text-sm font-semibold text-tea-600 hover:text-tea-800">View all →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto max-w-6xl px-4 py-16 grid gap-8 sm:grid-cols-3 text-center">
        {[
          { t: 'Ethically sourced', d: 'Direct trade with family-run tea gardens.' },
          { t: 'Sealed for freshness', d: 'Nitrogen-flushed pouches lock in aroma.' },
          { t: 'Free shipping', d: 'On every order over $35, always.' },
        ].map((f) => (
          <div key={f.t} className="card p-6">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-tea-100 text-tea-700 font-bold">✓</div>
            <h3 className="mt-4 font-serif text-lg font-bold text-tea-800">{f.t}</h3>
            <p className="mt-2 text-sm text-tea-600">{f.d}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
