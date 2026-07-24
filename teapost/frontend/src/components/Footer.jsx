export default function Footer() {
  return (
    <footer className="mt-20 border-t border-tea-100 bg-tea-800 text-tea-100">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="font-serif text-xl font-bold text-white">
            Tea<span className="text-gold-400">Post</span>
          </div>
          <p className="mt-3 text-sm text-tea-200 leading-relaxed">
            Hand-picked, single-origin loose-leaf teas delivered fresh to your door.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Shop</h4>
          <ul className="space-y-2 text-sm text-tea-200">
            <li>Green Tea</li>
            <li>Black Tea</li>
            <li>Herbal Infusions</li>
            <li>Oolong</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-tea-200">
            <li>Our Story</li>
            <li>Sustainability</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-tea-700 py-4 text-center text-xs text-tea-300">
        &copy; {new Date().getFullYear()} TeaPost. Crafted for tea lovers.
      </div>
    </footer>
  )
}
