import type { Food } from "../types/food";
import { useCart } from "../context/CartContext";

export default function MenuItemsGrid({ foods }: { foods: Food[] }) {
  const { addToCart } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Explore Our Menu
      </h2>

      <div
        className="
          grid
          gap-6
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
          justify-items-center
        "
      >
        {foods.map((food) => (
          <div
            key={food.id}
            className="
              bg-white shadow-md rounded-2xl overflow-hidden 
              w-full max-w-[260px] transition transform hover:-translate-y-1 hover:shadow-lg
            "
          >
            <img
              src={food.image}
              alt={food.name}
              className="h-40 w-full object-cover"
            />

            <div className="p-4 flex flex-col h-full">
              <h3 className="font-semibold text-lg text-gray-800 truncate">
                {food.name}
              </h3>
              <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                {food.description}
              </p>
              <div className="mt-auto flex justify-between items-center pt-4">
                <span className="text-yellow-600 font-bold text-lg">
                  Ksh {food.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addToCart(food)}
                  className="
                    bg-yellow-500 text-white text-sm px-3 py-1.5 
                    rounded-lg hover:bg-yellow-600 transition-colors
                  "
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
