"use client";
import Navbar from "../components/Navbar";
import { useCart } from "../Context/CartContext";
import { Link } from "react-router";
import Footer from "../components/Footer";

export default function Cart() {
  const { cartItems = [], updateQuantity, removeFromCart, clearCart } = useCart();

  const total = cartItems.reduce((sum, i) => sum + (i.price ?? 0) * (i.quantity ?? 0), 0);

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        {cartItems.length === 0 ? (
          <div className="p-6 bg-white rounded shadow text-center">
            Your cart is empty. <Link to="/menu" className="text-primary underline">Browse menu</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center bg-white p-4 rounded shadow">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded mr-4" />
                <div className="flex-1">
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-600">KSh {item.price}</div>
                </div>

                <div className="flex items-center space-x-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2">-</button>
                  <div>{item.quantity}</div>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2">+</button>
                  <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-600">Remove</button>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center bg-white p-4 rounded shadow">
              <div className="font-semibold">Total</div>
              <div className="text-lg font-bold">KSh {total}</div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => clearCart()} className="px-4 py-2 bg-gray-200 rounded">Clear cart</button>
              <Link to="/checkout" className="px-4 py-2 bg-primary text-white rounded">Checkout</Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
