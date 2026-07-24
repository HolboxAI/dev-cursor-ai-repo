import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'

const statusStyles = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  PAID: 'bg-tea-100 text-tea-700',
  SHIPPED: 'bg-blue-100 text-blue-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    client.get('/orders').then((r) => {
      setOrders(r.data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <div className="mx-auto max-w-6xl px-4 py-20 text-center text-tea-500">Loading your orders…</div>
  }

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold text-tea-800">No orders yet</h1>
        <p className="mt-2 text-tea-600">When you place an order it will appear here.</p>
        <Link to="/products" className="btn-primary mt-6">Start shopping</Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-serif text-3xl font-bold text-tea-800">Your orders</h1>
      <div className="mt-8 space-y-5">
        {orders.map((order) => (
          <div key={order.id} className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-tea-800">Order #{order.id}</p>
                <p className="text-sm text-tea-500">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[order.status] || 'bg-tea-100 text-tea-700'}`}>
                {order.status}
              </span>
            </div>
            <div className="mt-4 divide-y divide-tea-50">
              {order.items.map((it) => (
                <div key={it.id} className="flex justify-between py-2 text-sm">
                  <span className="text-tea-700">{it.productName} × {it.quantity}</span>
                  <span className="font-medium text-tea-800">${(Number(it.price) * it.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between border-t border-tea-100 pt-4">
              <span className="text-tea-600">Total</span>
              <span className="text-lg font-bold text-tea-800">${Number(order.total).toFixed(2)}</span>
            </div>
            {order.shippingAddress && (
              <p className="mt-2 text-xs text-tea-500">Ship to: {order.shippingAddress}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
