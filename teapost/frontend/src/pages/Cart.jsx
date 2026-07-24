import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Cart() {
  const { cart, total, updateItem, removeItem, checkout } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [placing, setPlacing] = useState(false)
  const [confirmation, setConfirmation] = useState(null)

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-tea-800">Your cart awaits</h1>
        <p className="mt-2 text-tea-600">Please sign in to view your cart and check out.</p>
        <Link to="/login" className="btn-primary mt-6">Sign in</Link>
      </div>
    )
  }

  if (confirmation) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-tea-100 text-3xl">🎉</div>
        <h1 className="mt-4 font-serif text-2xl font-bold text-tea-800">Order confirmed!</h1>
        <p className="mt-2 text-tea-600">
          Order <span className="font-semibold">#{confirmation.id}</span> for
          <span className="font-semibold"> ${Number(confirmation.total).toFixed(2)}</span> is on its way.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/orders" className="btn-primary">View orders</Link>
          <Link to="/products" className="btn-ghost">Keep shopping</Link>
        </div>
      </div>
    )
  }

  const items = cart.items || []

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-tea-800">Your cart is empty</h1>
        <p className="mt-2 text-tea-600">Time to find your next favorite brew.</p>
        <Link to="/products" className="btn-primary mt-6">Browse teas</Link>
      </div>
    )
  }

  const handleCheckout = async () => {
    setPlacing(true)
    try {
      const order = await checkout(address)
      setConfirmation(order)
    } finally {
      setPlacing(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-serif text-3xl font-bold text-tea-800">Your cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card flex items-center gap-4 p-4">
              <img src={item.product.imageUrl} alt={item.product.name} className="h-20 w-20 rounded-xl object-cover" />
              <div className="flex-1">
                <h3 className="font-serif text-lg font-bold text-tea-800">{item.product.name}</h3>
                <p className="text-sm text-tea-500">${Number(item.product.price).toFixed(2)} each</p>
              </div>
              <div className="flex items-center rounded-full border border-tea-200">
                <button onClick={() => updateItem(item.id, item.quantity - 1)} className="px-3 py-1.5 text-tea-700">−</button>
                <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                <button onClick={() => updateItem(item.id, item.quantity + 1)} className="px-3 py-1.5 text-tea-700">+</button>
              </div>
              <div className="w-20 text-right font-bold text-tea-800">
                ${(Number(item.product.price) * item.quantity).toFixed(2)}
              </div>
              <button onClick={() => removeItem(item.id)} className="text-tea-400 hover:text-red-500" aria-label="Remove">✕</button>
            </div>
          ))}
        </div>

        <div className="card h-fit p-6">
          <h2 className="font-serif text-xl font-bold text-tea-800">Order summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-tea-600">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-tea-600">
              <span>Shipping</span>
              <span>{total > 35 ? 'Free' : '$4.95'}</span>
            </div>
            <div className="my-3 border-t border-tea-100" />
            <div className="flex justify-between text-lg font-bold text-tea-800">
              <span>Total</span>
              <span>${(total > 35 ? total : total + 4.95).toFixed(2)}</span>
            </div>
          </div>

          <label className="mt-5 block text-sm font-medium text-tea-700">Shipping address</label>
          <textarea
            className="input mt-1 h-20 resize-none"
            placeholder="123 Chamomile St…"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <button onClick={handleCheckout} disabled={placing} className="btn-primary mt-4 w-full !py-3">
            {placing ? 'Placing order…' : 'Checkout'}
          </button>
        </div>
      </div>
    </div>
  )
}
