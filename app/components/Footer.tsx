export default function Footer() {
  return (
    <footer className="bg-orange-500 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Swahili Soko</h2>
          <p className="text-white text-sm">
            Fresh, delicious meals delivered from your favorite Swahili kitchens. 
            Order easily, pay securely, and enjoy wherever you are.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-yellow-400 transition-colors">Home</a>
            </li>
            <li>
              <a href="/menu" className="hover:text-yellow-400 transition-colors">Menu</a>
            </li>
            <li>
              <a href="/cart" className="hover:text-yellow-400 transition-colors">Cart</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-400 transition-colors">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-white text-sm">
            <li>Email: <a href="mailto:support@swahilisoko.com" className="hover:text-yellow-400">support@swahilisoko.com</a></li>
            <li>Phone: <a href="tel:+254700000000" className="hover:text-yellow-400">+254 700 000 000</a></li>
            <li>Location: Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white mt-6 py-4 text-center text-white text-sm">
        © {new Date().getFullYear()} Swahili Soko. All rights reserved.
      </div>
    </footer>
  );
}
