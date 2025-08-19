export interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  description: string;
  price: number;
  features: string[];
  nutrition: {
    calories: number;
    sugar: string;
    protein: string;
    carbs: string;
  };
  traceability: {
    origin: string;
    harvestDate: string;
    batchNumber: string;
    certification: string[];
  };
  reviews: {
    rating: number;
    count: number;
    highlights: string[];
  };
  specifications: {
    weight: string;
    shelf_life: string;
    storage: string;
    organic: boolean;
  };
}