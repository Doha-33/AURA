import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, Shield, RotateCcw, Plus, Minus, Heart } from 'lucide-react';
import { useShop } from '../contexts/ShopContext';

export default function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlist } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <div className="container mx-auto p-20 text-center">Product not found</div>;
  }

  // Set default color if not set
  if (product.colors && product.colors.length > 0 && !selectedColor) {
      setSelectedColor(product.colors[0]);
  }

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-blue-600">{product.category}</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
             {/* Simulating gallery thumbnails by repeating main image */}
             {[1,2,3,4].map((i) => (
                 <div key={i} className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 ${i === 1 ? 'border-blue-600' : 'border-transparent'}`}>
                     <img src={product.image} className="w-full h-full object-cover opacity-80 hover:opacity-100" alt="thumb"/>
                 </div>
             ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-yellow-400 text-sm">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                ))}
            </div>
            <span className="text-gray-500 text-sm">({product.reviews} reviews)</span>
          </div>

          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-baseline gap-4 mb-8">
             <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
             {product.originalPrice && (
                 <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
             )}
          </div>
          
          <div className="border-t border-gray-200 my-6"></div>

          {product.colors && (
            <div className="mb-8">
                <span className="block text-sm font-bold text-gray-900 mb-3">Color: {selectedColor}</span>
                <div className="flex gap-3">
                    {product.colors.map(color => (
                        <button 
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${selectedColor === color ? 'border-blue-600' : 'border-transparent'}`}
                        >
                            <div className="w-8 h-8 rounded-full border border-gray-200" style={{ backgroundColor: color.toLowerCase() }}></div>
                        </button>
                    ))}
                </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button 
                    className="px-4 py-3 hover:bg-gray-100"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                    <Minus className="w-4 h-4" />
                </button>
                <input 
                    type="text" 
                    value={quantity} 
                    readOnly 
                    className="w-12 text-center border-none focus:ring-0 font-bold"
                />
                <button 
                    className="px-4 py-3 hover:bg-gray-100"
                    onClick={() => setQuantity(quantity + 1)}
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>
            
            <button 
                onClick={() => addToCart(product, quantity, selectedColor)}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl hover:opacity-90 transition-all"
            >
                Add to Cart
            </button>

            <button 
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 h-12 flex items-center justify-center rounded-lg border ${isWishlisted ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-300 hover:bg-gray-50'}`}
            >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
             <div className="flex items-center gap-3">
                 <Truck className="w-5 h-5 text-blue-500" />
                 <span>Free delivery</span>
             </div>
             <div className="flex items-center gap-3">
                 <Shield className="w-5 h-5 text-blue-500" />
                 <span>2 Year Warranty</span>
             </div>
             <div className="flex items-center gap-3">
                 <RotateCcw className="w-5 h-5 text-blue-500" />
                 <span>30 Day Returns</span>
             </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <div className="flex gap-8">
            {['desc', 'specs', 'reviews'].map((tab) => (
                <button
                    key={tab}
                    className={`pb-4 text-sm font-bold uppercase tracking-wider border-b-2 transition-colors ${activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                    onClick={() => setActiveTab(tab as any)}
                >
                    {tab === 'desc' ? 'Description' : tab === 'specs' ? 'Specifications' : 'Reviews'}
                </button>
            ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 border border-gray-100">
          {activeTab === 'desc' && (
              <div className="prose max-w-none text-gray-600">
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
          )}
          {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  {[
                      ['Material', 'Premium Composite'],
                      ['Weight', '1.2 lbs'],
                      ['Dimensions', '10 x 4 x 2 inches'],
                      ['Warranty', '2 Years'],
                      ['Origin', 'Imported'],
                  ].map(([key, val]) => (
                      <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                          <span className="font-medium text-gray-900">{key}</span>
                          <span className="text-gray-600">{val}</span>
                      </div>
                  ))}
              </div>
          )}
          {activeTab === 'reviews' && (
              <div className="space-y-8">
                  <div className="flex items-center gap-4">
                      <div className="text-5xl font-bold text-gray-900">{product.rating}</div>
                      <div>
                         <div className="flex text-yellow-400 mb-1">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                            ))}
                         </div>
                         <div className="text-gray-500">Based on {product.reviews} reviews</div>
                      </div>
                  </div>
                  {/* Mock Review */}
                  <div className="border-t border-gray-100 pt-6">
                      <div className="flex items-center justify-between mb-2">
                          <div className="font-bold text-gray-900">Jane Doe</div>
                          <div className="text-gray-400 text-sm">2 days ago</div>
                      </div>
                      <div className="flex text-yellow-400 mb-2">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                      </div>
                      <p className="text-gray-600">Absolutely love this product! The quality is outstanding and it arrived faster than expected.</p>
                  </div>
              </div>
          )}
      </div>
    </div>
  );
}
