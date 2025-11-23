import React from 'react';
import { useShop } from "../contexts/ShopContext";
import { useNavigate } from "react-router-dom";

export default function MyOrders() {
  const { user } = useShop();
  const navigate = useNavigate();

  if (!user) {
    navigate("/auth");
    return null;
  }

  const orders = [
    { id: "#ORD-1051", date: "Nov 2, 2023", total: "$220.00", status: "Delivered", color: "bg-green-100 text-green-700" },
    { id: "#ORD-1048", date: "Nov 1, 2023", total: "$149.99", status: "Shipped", color: "bg-blue-100 text-blue-700" },
    { id: "#ORD-1040", date: "Oct 28, 2023", total: "$89.00", status: "Processing", color: "bg-yellow-100 text-yellow-700" },
    { id: "#ORD-1035", date: "Oct 26, 2023", total: "$55.50", status: "Cancelled", color: "bg-red-100 text-red-700" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">My Orders</h1>
      <p className="text-gray-500 mb-6">Review all your past orders and their status.</p>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 text-gray-500">{order.date}</td>
                  <td className="px-6 py-4 text-gray-900">{order.total}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${order.color}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-700 font-medium">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
