export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  colors?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
}

export interface FilterState {
  category: string[];
  priceRange: [number, number];
  brands: string[];
  rating: number | null;
  searchQuery: string;
}
