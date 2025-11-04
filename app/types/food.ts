export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string; // optional image URL
  category?: string; // optional category like "Drinks" or "Snacks"
}
