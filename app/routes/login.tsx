import type { FormEvent } from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  async function handle(e: FormEvent) {
    e.preventDefault();
    try {
      await login(username.trim(), password);
      nav("/");
    } catch (error: any) {
      setErr(error.message || "Login failed");
    }
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-16 max-w-md">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {err && <div className="mb-3 text-red-600">{err}</div>}
        <form onSubmit={handle} className="space-y-3 bg-white p-6 rounded-lg shadow">
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" className="w-full p-2 border rounded" />
          <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password (optional)" type="password" className="w-full p-2 border rounded" />
          <button className="w-full bg-primary text-orange-700 py-2 rounded">Login</button>
          <div className="text-sm">
            No account? <Link to="/signup" className="text-primary">Sign up</Link>
          </div>
        </form>
      </div>
      <Footer />
    </>
  );
}
