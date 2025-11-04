"use client";
import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import type { CartContextType } from "../types/cart";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src="/images/MySwahiliSoko.png" alt="MySwahili Soko" className="h-8 w-auto" />
            <span className="text-xl font-bold text-primary hidden sm:block">MySwahili Soko</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/menu"
              className="border border-orange-700 text-orange-700 px-3 py-1 rounded-lg hover:bg-orange-50 transition"
            >
              Menu
            </Link>

            <Link
              to="/cart"
              className="border border-orange-700 text-orange-700 px-3 py-1 rounded-lg hover:bg-orange-50 transition relative"
            >
              Cart
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {user ? (
              <>
                <Link
                  to="/orders"
                  className="border border-orange-700 text-orange-700 px-3 py-1 rounded-lg hover:bg-orange-50 transition"
                >
                  Orders
                </Link>
                <Link
                  to="/profile"
                  className="border border-orange-700 text-orange-700 px-3 py-1 rounded-lg hover:bg-orange-50 transition"
                >
                  Profile
                </Link>
                <button
                  onClick={logout}
                  className="text-orange-700 hover:text-primary transition px-3 py-1"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50 transition"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden ${isOpen ? "block" : "hidden"} pb-4`}>
          <div className="flex flex-col space-y-3">
            <Link
              to="/menu"
              className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50 transition mx-4"
              onClick={() => setIsOpen(false)}
            >
              Menu
            </Link>
            <Link
              to="/cart"
              className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50 transition mx-4 flex justify-between items-center"
              onClick={() => setIsOpen(false)}
            >
              Cart
              {cartItems.length > 0 && (
                <span className="bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
            {user ? (
              <>
                <Link
                  to="/orders"
                  className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50 transition mx-4"
                  onClick={() => setIsOpen(false)}
                >
                  Orders
                </Link>
                <Link
                  to="/profile"
                  className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50 transition mx-4"
                  onClick={() => setIsOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="text-orange-700 hover:text-primary transition px-4 py-2 text-left mx-4 rounded-lg hover:bg-orange-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-50 transition mx-4"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
