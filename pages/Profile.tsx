import React from "react";
import { useShop } from "../contexts/ShopContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useShop();
  const navigate = useNavigate();

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex flex-col items-center mb-6">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-20 h-20 rounded-full mb-3 border-2 border-white shadow-md"
              />
              <h3 className="font-bold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
            <nav className="space-y-1">
              <a
                onClick={() => navigate("/profile")}
                className="flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium cursor-pointer"
              >
                Dashboard
              </a>

              <a
                onClick={() => navigate("/orders")}
                className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium cursor-pointer"
              >
                My Orders
              </a>

              <a
                onClick={() => navigate("/settings")}
                className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg font-medium cursor-pointer"
              >
                Settings
              </a>

              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium mt-4"
              >
                Logout
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user.name.split(" ")[0]}!
            </h1>
            <p className="text-gray-500">
              Here's a summary of your recent activity.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium mb-1">Total Orders</p>
              <p className="text-4xl font-bold text-gray-900">15</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium mb-1">Processing</p>
              <p className="text-4xl font-bold text-blue-600">2</p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-gray-500 font-medium mb-1">Delivered</p>
              <p className="text-4xl font-bold text-green-600">10</p>
            </div>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Recent Orders
          </h2>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    {
                      id: "#ORD-1024",
                      date: "Oct 24, 2023",
                      total: "$125.50",
                      status: "Delivered",
                      color: "bg-green-100 text-green-700",
                    },
                    {
                      id: "#ORD-1021",
                      date: "Oct 21, 2023",
                      total: "$89.99",
                      status: "Shipped",
                      color: "bg-blue-100 text-blue-700",
                    },
                    {
                      id: "#ORD-1020",
                      date: "Oct 20, 2023",
                      total: "$45.00",
                      status: "Processing",
                      color: "bg-yellow-100 text-yellow-700",
                    },
                  ].map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {order.id}
                      </td>
                      <td className="px-6 py-4 text-gray-500">{order.date}</td>
                      <td className="px-6 py-4 text-gray-900">{order.total}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${order.color}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-blue-600 hover:text-blue-700 font-medium">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
