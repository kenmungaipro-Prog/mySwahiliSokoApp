import { useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import ProtectedRoute from "../components/ProtectedRoute";

function CheckoutFormInner() {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState("cash");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const nav = useNavigate();

  const total = cart.reduce((s, i) => s + i.quantity * i.price, 0);

  function validate() {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError("Please fill all fields");
      return false;
    }
    setError(null);
    return true;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // Simulate order processing
    const order = {
      id: `ORD-${Date.now()}`,
      name,
      phone,
      address,
      method,
      items: cart,
      total,
      createdAt: new Date().toISOString(),
    };
    // For now, store in localStorage "ms_orders"
    const orders = JSON.parse(localStorage.getItem("ms_orders") || "[]");
    orders.push(order);
    localStorage.setItem("ms_orders", JSON.stringify(orders));
    clearCart();
    setSuccess("Order placed! Asante — your food is on the way.");
    setTimeout(() => nav("/"), 2500);
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h3 className="text-lg">Your cart is empty.</h3>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-lg">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      {error && <div className="mb-3 text-red-600">{error}</div>}
      {success && <div className="mb-3 text-green-600">{success}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow space-y-3">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="w-full p-2 border rounded" />
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" className="w-full p-2 border rounded" />
        <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Delivery address" className="w-full p-2 border rounded" />
        <label className="block">Payment method</label>
        <select value={method} onChange={e => setMethod(e.target.value)} className="w-full p-2 border rounded">
          <option value="cash">Cash on delivery</option>
          <option value="mpesa">M-Pesa (simulated)</option>
        </select>

        <div className="pt-3 border-t">
          <div className="flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-bold">KSh {total}</span>
          </div>
          <button type="submit" className="mt-4 w-full bg-primary text-white py-2 rounded">Place Order</button>
        </div>
      </form>
    </div>
  );
}

export default function Checkout() {
  return (
    <>
      <Navbar />
      <ProtectedRoute>
        <CheckoutFormInner />
      </ProtectedRoute>
    </>
  );
}
