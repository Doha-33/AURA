import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useShop } from '../contexts/ShopContext';

export default function Home() {
  const { products } = useShop();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBG22Qq-iI2Kwmvm_-zBU_TUYGsuSZ7Bx4Fj59IKANEanmdqd492lLMsmAnwzipXVraYDW9LsrtYnq_562Lju7exmomZROysZ2zoePvrkwb-ukvTIFmzsXbY_x3QeLOtkm8XiSuhI1ZB-jVukRzohmnfQ2aEFpVbH_hridlpLerDU5iC0i89GjcMsOGBtvC1hM1OUO0B3m77ZNwjdFomA38gNycU8fyZFpFNZW7pj_lmu4vNxHHe967hI4ziJpAmuR_-FqyE2YZnEg")' }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6 animate-fade-in">
            New Summer Collection
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight mb-6">
            Summer Vibes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Up to 40% Off</span>
          </h1>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover the latest trends in fashion, electronics, and home goods. Premium quality meets unbeatable style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/shop" 
              className="px-8 py-4 bg-white text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Shop Now
            </Link>
            <Link 
              to="/shop?category=Electronics" 
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-lg font-bold hover:bg-white/20 transition-colors"
            >
              View Electronics
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Free Shipping</h3>
                <p className="text-sm text-gray-500">On all orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Secure Payment</h3>
                <p className="text-sm text-gray-500">100% protected transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50">
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">24/7 Support</h3>
                <p className="text-sm text-gray-500">Dedicated support team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Shop by Category</h2>
                    <p className="text-gray-500">Explore our wide range of collections</p>
                </div>
                <Link to="/shop" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1">
                    View All <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { name: 'Electronics', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPuO9W5cVXy1Zv-QbEgyG5yOKGUdDq8oWeuMAHKtOe9VLO_uOcbJh283n2fClH9Ni_FqU0ZgFzvX-KrtgGJKB5EQDCzLGahfgFIpZPjacpKrjJsjRKHCP0kVsTPMfcdO20RXexTcg1f2Nd9YN8qTbgTDC-LHInSBJ1YlZCMH-lpXER212T8utNjTP-gX6N1riljqEeavEWg-uz83YlSenf_lcDkmQAgmBjdxNIq6wi8oHwqHTogj-zOq78IL2gzscAviGa8pywUGw' },
                    { name: 'Fashion', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD94VwLbOS7A1tFiW3wGUSN87NGRLtZF1IBdqSyoTVg_aINb0Vtase7phMHxbvVMVwAiJIlIhKnou-OOvWach9Ej2LXjcXS5PhUujEfI73s_GH0lpujSsKWBjlTtosXTzNwT7egrl1Y9woF00in0Iu8FDqNmtIo80IRNk7JPElOyTpeHb0EhLvtpcS8eCaL25ZKEvdoc-_KfUcRkybqY9Eu_bNcs-Pzamr19r0H4kkTvJvMY8_SMkAmRwqLiFjx4od1VkAz0iieLqg' },
                    { name: 'Home Goods', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5fDphke7QQwHtNV8WQk2mBlX2kOyKif0tyY_kpFUZ6yUhFz3tYLp-uTVLxL22KCp9ERkzR_wzGPAhS0XiFipc8mG18_M6kWSofm9dCtF3aK-Tzff2hAl1m-At6GNG7ca5yw1o_QernVOUV0RCIcEL7y6qTluPnk3DC__atJL2R6CY-oqO16oUL-8yq2r3BglBHp909_d0kGMdLny44G8u3XTYVA77IDQ9pPTUXZNyiBmDKhKWylNt8ESPpUGwmoKnWyLmhxHLZvQ' },
                    { name: 'Cosmetics', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfJQk_H7mav1VAlg7xEJr3L7hK10FpcBzRNS9mrnzn9VAvCZHxAJw-V_2RsQDHBQ-jWC8VSNbMSDD9tdPZm7q4-IRGSx7_X5X2CvnuahCwkBMXuuGjGaXtQ0FTiceouDUu_uVRvZONP8Pp3ujOqB4ZAdPZgua2BJ7SmHss0lZlAtFAXm8P7yow3m8mvx2vNszWAHgA3BqTHrzI7tRYVkvGsLjtmfBPLKCcwFWFsqP9j_VpZsTal8P93RNcj_vfmsufoRiOxeD0DjI' },
                ].map((cat) => (
                    <Link key={cat.name} to={`/shop?category=${cat.name}`} className="group relative rounded-xl overflow-hidden aspect-[3/4] shadow-md">
                        <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                            <div className="absolute bottom-0 left-0 p-6">
                                <h3 className="text-white text-xl font-bold">{cat.name}</h3>
                                <span className="text-gray-300 text-sm group-hover:text-white transition-colors flex items-center gap-1 mt-2">
                                    Shop Now <ArrowRight className="w-4 h-4" />
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Trending Now</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">Top picks from our diverse collection, curated just for you.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container mx-auto px-4">
            <div className="bg-gray-900 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                
                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Join Our Newsletter</h2>
                    <p className="text-gray-400 mb-8">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                    <form className="flex flex-col sm:flex-row gap-3">
                        <input 
                            type="email" 
                            placeholder="Enter your email address" 
                            className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button type="submit" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:opacity-90 transition-opacity">
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
