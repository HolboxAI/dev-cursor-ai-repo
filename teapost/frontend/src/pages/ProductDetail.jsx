import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import client from '../api/client'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    client.get(`/products/${id}`).then((r) => setProduct(r.data))
  }, [id])

  const handleAdd = async () => {
    if (!user) {
      navigate('/login')
      return
    }
    await addItem(product.id, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (!product) {
    return <div className="mx-auto max-w-6xl px-4 py-20 text-center text-tea-500">Loading…</div>
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/products" className="text-sm font-semibold text-tea-600 hover:text-tea-800">← Back to shop</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl shadow-soft bg-tea-100">
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col">
          {product.category && (
            <span className="w-fit rounded-full bg-tea-100 px-3 py-1 text-xs font-semibold text-tea-700">
              {product.category.name}
            </span>
          )}
          <h1 className="mt-3 font-serif text-4xl font-bold text-tea-800">{product.name}</h1>
          <p className="mt-2 text-sm text-tea-500">Origin: {product.origin}</p>
          <p className="mt-5 text-3xl font-bold text-tea-800">${Number(product.price).toFixed(2)}</p>
          <p className="mt-5 leading-relaxed text-tea-700">{product.description}</p>

          <div className="mt-4 text-sm text-tea-600">
            {product.stock > 0 ? (
              <span className="text-tea-600">● In stock ({product.stock} available)</span>
            ) : (
              <span className="text-red-600">Out of stock</span>
            )}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-tea-200 bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 text-lg text-tea-700">−</button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 text-lg text-tea-700">+</button>
            </div>
            <button onClick={handleAdd} className="btn-primary flex-1 text-base !py-3">
              {added ? 'Added to cart ✓' : 'Add to cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
