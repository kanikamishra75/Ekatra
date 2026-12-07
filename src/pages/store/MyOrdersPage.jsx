import React from 'react';
import { useOrder } from '../../context/OrderContext';
import { Package } from 'lucide-react';

const MyOrdersPage = () => {
  const { orders } = useOrder();

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
        <Package size={32} className="text-blue-600" /> My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow-sm border text-center text-gray-500">
          <p className="text-lg">You haven't placed any orders yet.</p>
          <p className="mt-2">Start shopping to see your orders here!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.orderId} className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-6">
              <img src={order.image} alt={order.name} className="w-24 h-24 object-contain rounded-lg" />
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-800">{order.name}</h2>
                <p className="text-gray-600 text-sm mt-1">Seller: {order.sellerName}</p>
                <p className="text-lg font-bold text-brand-primary mt-2">₹{order.price.toLocaleString()}</p>
                <p className="text-xs text-gray-400 mt-1">Order ID: {order.orderId}</p>
                <p className="text-xs text-gray-400">Ordered On: {new Date(order.orderDate).toLocaleDateString()}</p>
              </div>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition-colors">View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;