import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import client from '../api/client'
import ProductCard from '../components/ProductCard'

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('category')

  useEffect(() => {
    client.get('/categories').then((r) => setCategories(r.data))
  }, [])

  useEffect(() => {
    setLoading(true)
    const url = activeCategory ? `/products?categoryId=${activeCategory}` : '/products'
    client.get(url).then((r) => {
      setProducts(r.data)
      setLoading(false)
    })
  }, [activeCategory])

  const selectCategory = (id) => {
    if (id) setParams({ category: id })
    else setParams({})
  }

  const visible = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-tea-800">The Collection</h1>
          <p className="mt-1 text-tea-600">{visible.length} teas ready to brew</p>
        </div>
        <input
          className="input sm:max-w-xs"
          placeholder="Search teas…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => selectCategory(null)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            !activeCategory ? 'bg-tea-600 text-white' : 'bg-white text-tea-700 border border-tea-200 hover:bg-tea-100'
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => selectCategory(String(c.id))}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeCategory === String(c.id)
                ? 'bg-tea-600 text-white'
                : 'bg-white text-tea-700 border border-tea-200 hover:bg-tea-100'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-16 text-center text-tea-500">Brewing the catalog…</div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
