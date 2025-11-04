"use client";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchFilter from "../components/SearchFilter";
import { useCart } from "../context/CartContext";
import { fetchFoods } from "../services/foodService";
import type { Food } from "../services/foodService";

export default function Menu() {
  const { addToCart } = useCart();
  const [foods, setFoods] = useState<Food[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const data = await fetchFoods();
        setFoods(data);
      } catch (error) {
        console.error("Error fetching foods:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    foods.forEach(f => set.add(f.category ?? "Uncategorized"));
    return Array.from(set);
  }, [foods]);

  const filtered = foods.filter(f => {
    const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category ? f.category === category : true;
    return matchesQuery && matchesCategory;
  });

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <SearchFilter
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          categories={categories}
        />

        {loading ? (
          <p className="text-center text-gray-500 mt-10">Loading menu...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map(food => (
              <div key={food.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <img
                  src={`http://localhost:8000/storage/${food.image}`}
                  alt={food.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{food.name}</h3>
                  <p className="text-primary font-bold mt-1">KSh {food.price}</p>
                  <button
                    onClick={() => addToCart(food)}
                    className="mt-3 border border-orange-700 text-orange-700 bg-white px-4 py-2 rounded-lg hover:bg-orange-50 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
