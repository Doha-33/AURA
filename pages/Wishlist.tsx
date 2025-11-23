import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../contexts/ShopContext';
import { ProductCard } from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist, products } = useShop();
  
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
        <span className="text-gray-500 font-medium">{wishlistProducts.length} items</span>
      </div>

      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
           <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <span className="material-symbols-outlined text-4xl text-red-300">Favorite</span>
           </div>
           <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
           <p className="text-gray-500 mb-8">Save items you love to revisit later.</p>
           <Link to="/shop" className="inline-block px-8 py-3 bg-white border border-gray-300 text-gray-900 font-bold rounded-lg hover:bg-gray-50 transition-colors">
             Explore Products
           </Link>
        </div>
      )}
    </div>
  );
}
