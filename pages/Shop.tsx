import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useShop } from '../contexts/ShopContext';

export default function Shop() {
  const { products } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get('category') ? [searchParams.get('category')!] : []
  );
  const [priceRange, setPriceRange] = useState<number>(1000);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  // Derived Data
  const categories = Array.from(new Set(products.map(p => p.category))) as string[];
  const brands = Array.from(new Set(products.map(p => p.brand))) as string[];

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => 
        prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchesPrice = product.price <= priceRange;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    });
  }, [products, selectedCategories, selectedBrands, priceRange, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shop All Products</h1>
          <p className="text-gray-500 mt-1">Showing {filteredProducts.length} results</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
             <input 
                type="text" 
                placeholder="Search within results..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
                className="md:hidden flex items-center justify-center w-10 h-10 border border-gray-200 rounded-lg"
                onClick={() => setIsMobileFiltersOpen(true)}
            >
                <Filter className="w-5 h-5" />
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className={`
            fixed inset-0 z-50 bg-white p-6 transition-transform transform lg:relative lg:translate-x-0 lg:z-0 lg:p-0 lg:bg-transparent
            ${isMobileFiltersOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:block lg:col-span-1
        `}>
          <div className="flex justify-between items-center lg:hidden mb-6">
            <h2 className="text-xl font-bold">Filters</h2>
            <button onClick={() => setIsMobileFiltersOpen(false)}><X className="w-6 h-6" /></button>
          </div>

          <div className="space-y-8 sticky top-24">
            {/* Categories */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Category</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                    />
                    <span className="text-gray-600 text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="h-px bg-gray-200"></div>

            {/* Price Range */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Max Price: ${priceRange}</h3>
              <input 
                type="range" 
                min="0" 
                max="2000" 
                step="10"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>$0</span>
                <span>$2000</span>
              </div>
            </div>

            <div className="h-px bg-gray-200"></div>

            {/* Brands */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Brand</h3>
              <div className="space-y-2">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandChange(brand)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
                    />
                    <span className="text-gray-600 text-sm">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button 
                onClick={() => {
                    setSelectedCategories([]);
                    setSelectedBrands([]);
                    setPriceRange(2000);
                    setSearchQuery('');
                }}
                className="w-full py-2 text-sm text-blue-600 font-bold border border-blue-600 rounded-lg hover:bg-blue-50"
            >
                Reset Filters
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="lg:col-span-3">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
                ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-xl text-gray-500 font-medium">No products match your filters.</p>
                <button 
                    onClick={() => {
                        setSelectedCategories([]);
                        setSelectedBrands([]);
                        setPriceRange(2000);
                        setSearchQuery('');
                    }}
                    className="mt-4 text-blue-600 underline"
                >
                    Clear all filters
                </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}