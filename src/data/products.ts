import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 1,
    name: "Hedamo Organic Honey",
    image: "https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Food",
    description: "Pure wild honey harvested from organic farms, rich in natural nutrients and antioxidants.",
    price: 24.99,
    features: ["Unprocessed", "Nutrient-rich", "Eco-friendly", "Raw & Natural"],
    nutrition: {
      calories: 70,
      sugar: "15g",
      protein: "0.1g",
      carbs: "17g"
    },
    traceability: {
      origin: "Organic Bee Farm, Northern Valley",
      harvestDate: "September 2024",
      batchNumber: "HH-2024-09-001",
      certification: ["USDA Organic", "Fair Trade", "Non-GMO"]
    },
    reviews: {
      rating: 4.8,
      count: 1247,
      highlights: ["Amazing taste", "Pure quality", "Great for health"]
    },
    specifications: {
      weight: "500g",
      shelf_life: "2 years",
      storage: "Store in cool, dry place",
      organic: true
    }
  },
  {
    id: 2,
    name: "Hedamo Royal Honey",
    image: "https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Food",
    description: "Premium royal honey with enhanced nutritional benefits, perfect for daily wellness routines.",
    price: 39.99,
    features: ["Royal Jelly", "Premium Quality", "Enhanced Nutrition", "Artisan Crafted"],
    nutrition: {
      calories: 75,
      sugar: "16g",
      protein: "0.3g",
      carbs: "18g"
    },
    traceability: {
      origin: "Premium Apiaries, Highland Region",
      harvestDate: "August 2024",
      batchNumber: "HR-2024-08-001",
      certification: ["USDA Organic", "Premium Grade", "Artisan Quality"]
    },
    reviews: {
      rating: 4.9,
      count: 892,
      highlights: ["Exceptional quality", "Rich flavor", "Health benefits"]
    },
    specifications: {
      weight: "350g",
      shelf_life: "3 years",
      storage: "Refrigerate after opening",
      organic: true
    }
  },
  {
    id: 3,
    name: "Hedamo Wildflower Honey",
    image: "https://images.pexels.com/photos/5946668/pexels-photo-5946668.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Food",
    description: "Multi-floral honey sourced from diverse wildflower meadows, offering complex flavors and aromas.",
    price: 19.99,
    features: ["Multi-floral", "Complex Flavor", "Natural Variety", "Seasonal Blend"],
    nutrition: {
      calories: 68,
      sugar: "14g",
      protein: "0.1g",
      carbs: "16g"
    },
    traceability: {
      origin: "Wildflower Meadows, Countryside",
      harvestDate: "July 2024",
      batchNumber: "HW-2024-07-001",
      certification: ["Natural", "Sustainable", "Local Sourced"]
    },
    reviews: {
      rating: 4.7,
      count: 1563,
      highlights: ["Unique flavor", "Natural sweetness", "Great value"]
    },
    specifications: {
      weight: "400g",
      shelf_life: "18 months",
      storage: "Room temperature",
      organic: false
    }
  }
];