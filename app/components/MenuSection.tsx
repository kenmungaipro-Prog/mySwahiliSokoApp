"use client";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { fetchFoods, Food } from "../services/foodService";

export default function MenuSection() {
  const { addToCart } = useCart();
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const data = await fetchFoods();
        setFoods(data);
      } catch (err) {
        console.error("Error fetching foods:", err);
        setError("Failed to load menu. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading menu items...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <section className="mb-16">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        Featured Dishes
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {foods.map((food) => (
          <div
            key={food.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
          >
            <img
              src={`http://localhost/swahili-soko-api/public/images/${food.image}`}
              alt={food.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{food.name}</h3>
              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                {food.description}
              </p>
              <p className="text-primary font-bold mt-2">KSh {food.price}</p>

              <button
                onClick={() => addToCart(food)}
                className="mt-3 bg-primary text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition w-full"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
