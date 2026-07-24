import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!user) {
      navigate('/login')
      return
    }
    setAdding(true)
    try {
      await addItem(product.id, 1)
    } finally {
      setAdding(false)
    }
  }

  return (
    <Link to={`/products/${product.id}`} className="card group overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-tea-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.category && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-tea-700">
            {product.category.name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-lg font-bold text-tea-800">{product.name}</h3>
        <p className="mt-1 text-sm text-tea-600 line-clamp-2 flex-1">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-tea-800">${Number(product.price).toFixed(2)}</span>
          <button onClick={handleAdd} disabled={adding} className="btn-gold !px-4 !py-2">
            {adding ? 'Adding…' : 'Add'}
          </button>
        </div>
      </div>
    </Link>
  )
}
