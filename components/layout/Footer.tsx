export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-0 bg-black">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Logo & Copyright */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src="/logo-icon.png" alt="Kulvix" className="h-8" />
            {/* <span className="font-semibold text-lg">Kulvix</span> */}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed max-w-xs">
            Innovative tech solutions that make life better.
          </p>
          <p className="text-gray-500 text-sm mt-6">
            © {new Date().getFullYear()} Kulvix. All rights reserved.
          </p>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="font-semibold text-gray-400 mb-4">Solutions</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <a href="/solutions" className="hover:text-black transition">
                Smart E-commerce
              </a>
            </li>
            <li>
              <a href="/solutions" className="hover:text-black transition">
                Tech Empowerment & Upskilling
              </a>
            </li>
            <li>
              <a href="/solutions" className="hover:text-black transition">
                Digital Transformation for Businesses
              </a>
            </li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-semibold text-gray-400 mb-4">Products</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <a href="https://restock.kulvix.com" className="hover:text-black transition">
                Restock App
              </a>
            </li>
            <li>
              <a href="https://kulvix.com/services/tech-academy" className="hover:text-black transition">
                Kulvix Tech Academy (KUTA)
              </a>
            </li>
            <li>
              <a href="https://kulvix.com/services/tech-academy" className="hover:text-black transition">
                Tech Services
              </a>
            </li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold text-gray-400 mb-4">About</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <a href="/about" className="hover:text-black transition">
                Company
              </a>
            </li>
            <li>
              <a href="https://blog.kulvix.com/" className="hover:text-black transition">
                Blog
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-black transition">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
