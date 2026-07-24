import { createContext, useContext, useCallback, useEffect, useState } from 'react'
import client from '../api/client'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useState({ items: [] })
  const [loading, setLoading] = useState(false)

  const refresh = useCallback(async () => {
    if (!user) {
      setCart({ items: [] })
      return
    }
    setLoading(true)
    try {
      const { data } = await client.get('/cart')
      setCart(data)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    refresh()
  }, [refresh])

  const addItem = async (productId, quantity = 1) => {
    const { data } = await client.post('/cart/items', { productId, quantity })
    setCart(data)
  }

  const updateItem = async (itemId, quantity) => {
    const { data } = await client.put(`/cart/items/${itemId}?quantity=${quantity}`)
    setCart(data)
  }

  const removeItem = async (itemId) => {
    const { data } = await client.delete(`/cart/items/${itemId}`)
    setCart(data)
  }

  const clear = async () => {
    const { data } = await client.delete('/cart')
    setCart(data)
  }

  const checkout = async (shippingAddress) => {
    const { data } = await client.post('/orders/checkout', { shippingAddress })
    await refresh()
    return data
  }

  const count = cart.items?.reduce((sum, i) => sum + i.quantity, 0) || 0
  const total =
    cart.items?.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0) || 0

  return (
    <CartContext.Provider
      value={{ cart, count, total, loading, addItem, updateItem, removeItem, clear, checkout, refresh }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
