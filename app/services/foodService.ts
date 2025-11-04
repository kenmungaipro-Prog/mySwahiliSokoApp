export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  created_at?: string;
  updated_at?: string;
}

/**
 * Fetch all food items from Laravel API
 */
export async function fetchFoods(): Promise<Food[]> {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

  try {
    const response = await fetch(`${API_URL}/api/foods`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data: Food[] = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching foods:", error);
    throw new Error("Unable to fetch foods. Please check your API connection.");
  }
}
