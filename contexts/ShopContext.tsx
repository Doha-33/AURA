import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User } from '../types';

// Mock Data
const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "AuraPhone X",
    price: 1199.00,
    originalPrice: 1299.00,
    category: "Electronics",
    brand: "TechPro",
    rating: 4.8,
    reviews: 1288,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPkG4lHlIvbZEmCmIboJUVtWFV01xB1a1pTB81K_lPKsmUiBD6dF9nCwrYbitFAIhjJ4VC4VuWRhGZ70vEelCZWM_g_JvSuypMc6-pN2JdasEe26TlC8TP5Ls7MAQnwiDzvi4k07MOJ2hCeIMxYz6I5I6C5fSQa9_NkpJGQUwCP9-EO5GnveyifL3RBmnszasAarUZQovgidqQaftSMD8r3vrt1GP-0BpOSjZ1W3-w4YNu4d_Sr3YoHLN-ipHN8xovAvN2n4D4TUM",
    description: "Experience the future of mobile technology with the AuraPhone X, featuring a revolutionary camera system and all-day battery life.",
    colors: ["Black", "Silver", "Blue"]
  },
  {
    id: 2,
    name: "TechPro Wireless Headphones",
    price: 149.99,
    category: "Electronics",
    brand: "TechPro",
    rating: 4.5,
    reviews: 250,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWXrm3L2aBAhL-BLb-5wCMplzWS7P-_a-aphCWRsAKd05bYQqY0oICmGn_1P-mZiidwowRJ3HouDQ28qhNVMGd1DtNWNOOX8Oz8ZgWXf-dsVa0Ky4IQqa5AO1i8iJufE62YTvnbuznfz6cNPawKNX5wXDmYU_WSqb5V7vAZB6kFVrHegXxehOkleZvgaZcpKPNithyE78xa0cjrapTBo6ydA7Jg3iewquLK-Dk3gVEADEjXlXwsoWJnfkbF_P-dj7GNrRM_xx4DKY",
    description: "Active noise cancelling headphones with 30-hour battery life and supreme comfort."
  },
  {
    id: 3,
    name: "VogueWear Classic Tee",
    price: 39.00,
    category: "Fashion",
    brand: "VogueWear",
    rating: 5.0,
    reviews: 302,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3NzScgLkGyd9mEhOxFghhxJ945YGaANKqQvLuLhaXE68hJTzIKvGtypwJzzBoC_P1m4CX5Wb8yRcNGUeOQU6lFQh3ppe1VyRDdOFkMrBsxJX-H7Xiqy1o7hIaCGqDyUKUvSJDogyYrlvl9kxkIvnAfP58Px6-FcLu5mGySm1_YyANzuExfjh9c2Lmpw5F1lcZUG9ZA9ZQWi4FbNqVbI60ne0xzM9LSjhCq3qxdXAxFGLbfT0UAdi-0mjOtaLB1T0Azyy9b4IxXm4",
    description: "A timeless classic made from 100% organic cotton for ultimate breathability."
  },
  {
    id: 4,
    name: "AuraGlow Foundation",
    price: 45.50,
    category: "Cosmetics",
    brand: "AuraBeauty",
    rating: 4.2,
    reviews: 88,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0YO8Nu11oGQKOvRRzhauDSbCe5M3weJjccYyKayL62F_Bm4OLwxHo0V1LTjkGOBO6GhXL5migOoUwZgpIusAV9QYmeUOOyKFicVGleETsoqLEzRu2wOa4AIPPxxlWP8QWQHYAponbfdJtUUGdtVA08wgrOm_Bl6GmGrK3j6ZJHnrobeEXYo2CN_Z410qPCx7yefFX5brjpYn3nSNTbet3-sgApQ3Zblh5MyAkPifbNJdircvCb_Z9Odyw13_CSY-gUyGcJqUa_bA",
    description: "Radiant finish foundation that lasts all day while hydrating your skin."
  },
  {
    id: 5,
    name: "Chronos Watch",
    price: 299.00,
    category: "Accessories",
    brand: "Chronos",
    rating: 4.9,
    reviews: 121,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDYnwqcJ7FTwAb3cZIA6Mr-7Hi2PNSAV795X9hcM7bq7JcAdRNSSzYq-_-Z5e43qlkf9v8AbZh_CodgYSruTAYhTaUyjMtJqDyT3guMVLQDuAi55gzzcDKnj6ezq8hvf8JuqKoxKjee0F5CSW3vWybvPaIa1K66_KAOGr3_VKL5gnNljCWZwvHVPBBrIxBmUx_JtNJc66b_3aAtQhWAT1_lopU1KjveZUBmBy2T-2kcJAhKqi1QfDFe_hpQkRsAKySgST_lVvis4F8",
    description: "Elegant timepiece with stainless steel strap and sapphire crystal glass."
  },
  {
    id: 6,
    name: "Gaming Laptop Pro",
    price: 999.00,
    originalPrice: 1299.00,
    category: "Electronics",
    brand: "TechPro",
    rating: 4.7,
    reviews: 56,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIH0NvN2RiuRZyJvlysZqHaa53iSA36yXkbm31jNdFjbCAk1TJpK7gzTDJ8uUxnG4Bo196XjoCfGCWBSXG8Ab2HUFL0qvhfGgalYqN-yr4Brt3koSXbXfHEGBDz4VsqFIwd4XhZHEf6pHtoCL5-fyDBg-1C4IWxKtyAgHKlr1PO0N9amzJAh28msy6fKDlmrzf4S-JPM1T7dtclBnEtVrl_kVI-sxYgMKS157JaSbUMynlS1JrNei2UIFHKqarh4YgX7SBhi2pOt4",
    description: "High-performance gaming laptop with latest gen graphics and cooling system."
  },
  {
    id: 7,
    name: "Comfort Hoodie",
    price: 75.00,
    category: "Fashion",
    brand: "VogueWear",
    rating: 4.8,
    reviews: 150,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLLekGLGgssKoMmh4rag2pYWNoVh6LW8u8GWoGStBEZ_-q4MnxeUL0LscoRhM0uygWwTCG0VQ7cSn-OlIwrdb60oC5WifUM1_c4od5wDnpAX-gIWMEvUHlPWjDJ_s3AvA8ByLlxz4zLORqIl5ONMh0AhZf3smsCyksUNgM5sXTbiG8iXmsMQMFehHHyNccjPECJYOVRVkRiIt0HFxiZNqW8XWVoRAR2MPj-chXQpCKzgqC8MbMfGzRqxVJBOjAvdsLABChSviJuk0",
    description: "Ultra-soft fleece hoodie, perfect for lounging or casual outings."
  },
  {
    id: 8,
    name: "Minimalist Desk Lamp",
    price: 89.00,
    category: "Home Goods",
    brand: "HomeStyle",
    rating: 4.6,
    reviews: 42,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6G_xzYMqga24wNZ_6HAJtDaSsXjJ_hG1yp5M_AtUvQT4tLoIFUG4jKJX5rI5cowrbatCp9N1ddnKEeSmZ3aBbzYD8vLIHuTPiugs4exVZW2rfsEN4lbssnsOOmUU7OQHD6tv65o-y286vO9vvgjK5y96s_UGColzfLLaILS888E8i8Avq6v7UKoWRhpHBHYkacg5bDPWBecVQVOcAWCyUZ1ngxTjSKdFMeMwcXvr0VxVmj_r34ZuJc3Sv--MwGbpC6EKDNal5R4M",
    description: "Sleek and modern desk lamp with adjustable brightness."
  },
  {
    id: 9,
    name: "Ergonomic Office Chair",
    price: 349.00,
    category: "Home Goods",
    brand: "HomeStyle",
    rating: 4.9,
    reviews: 210,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsfYSTYrhQq_kRacodouTiEw9_08hhbzHXnM3GxPPfhFQUBsQcdKbc7J_B2rEnG_XfIs4U7rCjWSaUUL-NzLtDr_CtSrt2jtC5BFRHBheWF_nijtRj-bFOJVY_eV9vYx8w9kVK-XbSpo4opgzt7gdBesGmSAO1w7dWON8F3WTYPZRp93RoXs8X0DAkh3-kY0HGWmYkz9kWBiWwp_wmdJ8YM6MeToo5iSS2oxutZx0yl6rMVb4SO9nKpz8cVKfi4POyp6kIdbNm7-Y",
    description: "Designed for all-day comfort with lumbar support and breathable mesh."
  }
];

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: number[]; // Store Product IDs
  user: User | null;
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  toggleWishlist: (productId: number) => void;
  login: (email: string) => void;
  logout: () => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const addToCart = (product: Product, quantity = 1, color?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity, selectedColor: color }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const login = (email: string) => {
    setUser({
      name: "Alex Johnson",
      email: email,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh3gceQLMdTHowD-7ahJUQnzgB_2MNCrfWv-mAAvfEMR7BGLJU73gmtJiqqQrKmejFGYqsg2hpNKmxmLHZCUYlIN95KYKiiLbwo3VHTQ_zATEkPT99gyGfmWLIf1VIx9QxB0WU7fDRYNA6pDn7uJ6T-c66oY0TIQDwTQw58hOsnGjLrQSCc2dL3tRf9ELGEfPyQXFxTlTnob-JR865Zs7ncHqkJwJsLfP85GFnuk8EGjwIJxEPkxRTKtRJOQJbVWYMmim73zukV60"
    });
  };

  const logout = () => {
    setUser(null);
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <ShopContext.Provider value={{
      products,
      cart,
      wishlist,
      user,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleWishlist,
      login,
      logout,
      clearCart,
      getCartTotal
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};