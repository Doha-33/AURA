import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../contexts/ShopContext';
import { CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { cart, getCartTotal, clearCart } = useShop();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotal = getCartTotal();
  const shipping = 5.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 text-lg mb-8 max-w-lg mx-auto">
            Thank you for your purchase. We've sent a confirmation email to your inbox. Your order ID is <span className="font-mono font-bold text-gray-900">#ORD-{Math.floor(Math.random() * 10000)}</span>.
        </p>
        <button 
            onClick={() => navigate('/shop')}
            className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
      navigate('/cart');
      return null;
  }

  return (
    <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-8">
                    <span className="text-blue-600 font-bold">Cart</span>
                    <span className="text-gray-300">/</span>
                    <span className="text-gray-900 font-bold">Shipping</span>
                    <span className="text-gray-300">/</span>
                    <span className="text-gray-400">Payment</span>
                </div>

                <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
                    {/* Shipping Info */}
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input required type="email" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="you@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input required type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input required type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Doe" />
                            </div>
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                                <input required type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="123 Main St" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                                <input required type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="New York" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                                <input required type="text" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="10001" />
                            </div>
                        </div>
                    </div>

                    {/* Shipping Method */}
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                         <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Method</h2>
                         <div className="space-y-3">
                             <label className="flex items-center p-4 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                                 <input type="radio" name="shipping" defaultChecked className="text-blue-600 focus:ring-blue-500" />
                                 <div className="ml-4 flex-1 flex justify-between">
                                     <span className="font-medium text-gray-900">Standard Shipping</span>
                                     <span className="font-bold text-gray-900">$5.00</span>
                                 </div>
                             </label>
                             <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                                 <input type="radio" name="shipping" className="text-blue-600 focus:ring-blue-500" />
                                 <div className="ml-4 flex-1 flex justify-between">
                                     <span className="font-medium text-gray-900">Express Shipping</span>
                                     <span className="font-bold text-gray-900">$15.00</span>
                                 </div>
                             </label>
                         </div>
                    </div>

                    {/* Payment Placeholder */}
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm opacity-60">
                         <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-900">Payment Details</h2>
                            <span className="material-symbols-outlined text-gray-400">lock</span>
                         </div>
                         <p className="text-sm text-gray-500 mt-2">Next step after shipping confirmation.</p>
                    </div>
                </form>
            </div>

            {/* Order Summary Sidebar */}
            <div className="w-full lg:w-96">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 sticky top-24">
                     <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
                     <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2">
                         {cart.map(item => (
                             <div key={item.id} className="flex gap-4">
                                 <div className="w-16 h-16 rounded bg-gray-100 relative">
                                     <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                                     <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 text-white text-xs flex items-center justify-center rounded-full font-bold">{item.quantity}</span>
                                 </div>
                                 <div className="flex-1">
                                     <h4 className="text-sm font-bold text-gray-900 line-clamp-2">{item.name}</h4>
                                     <p className="text-xs text-gray-500">{item.selectedColor || item.category}</p>
                                 </div>
                                 <div className="text-sm font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                             </div>
                         ))}
                     </div>
                     
                     <div className="border-t border-gray-100 pt-4 space-y-3">
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600">
                            <span>Shipping</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between text-sm text-gray-600">
                            <span>Tax</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                     </div>

                     <div className="border-t border-gray-100 pt-4 mt-4 mb-6">
                        <div className="flex justify-between text-xl font-bold text-gray-900">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                     </div>

                     <button 
                        type="submit"
                        form="checkout-form"
                        disabled={isProcessing}
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl hover:opacity-90 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                        {isProcessing ? (
                             <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : "Pay Now"}
                     </button>
                </div>
            </div>
        </div>
    </div>
  );
}
