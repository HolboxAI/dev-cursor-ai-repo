import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const linkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium rounded-full transition ${
      isActive ? 'bg-tea-100 text-tea-800' : 'text-tea-700 hover:bg-tea-100'
    }`

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-tea-50/80 border-b border-tea-100">
      <nav className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid place-items-center h-9 w-9 rounded-full bg-tea-600 text-white font-serif text-lg">T</span>
          <span className="font-serif text-xl font-bold tracking-tight text-tea-800">
            Tea<span className="text-gold-600">Post</span>
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-1">
          <NavLink to="/" className={linkClass} end>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Shop</NavLink>
          {user && <NavLink to="/orders" className={linkClass}>Orders</NavLink>}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-tea-100 transition" aria-label="Cart">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-tea-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid place-items-center h-5 w-5 rounded-full bg-gold-500 text-tea-900 text-xs font-bold">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden md:inline text-sm text-tea-700">Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn-ghost">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary">Sign in</Link>
          )}
        </div>
      </nav>
    </header>
  )
}
