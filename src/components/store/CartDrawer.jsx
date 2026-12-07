import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { useOrder } from '../../context/OrderContext'; // Changed from useCart

const CartDrawer = ({ isOpen, onClose }) => {
  const { orders, clearOrders } = useOrder(); // Changed from cart, clearCart

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <X className="cursor-pointer" onClick={onClose} />
        </div>
        
      <div className="flex-1 overflow-y-auto">
          {orders.length === 0 ? ( // Changed from cart.length
            <p className="text-gray-500 text-center mt-20">No items in your orders list.</p>
          ) : (
            orders.map((item) => ( // Changed from cart.map
              <div key={item.orderId} className="flex gap-4 mb-4 border-b pb-4"> {/* Changed from cartId to orderId */}
                <img src={item.image} className="w-16 h-16 object-contain" alt="" />
                <div className="flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-brand-primary font-bold">₹{item.price?.toLocaleString()}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {orders.length > 0 && ( // Changed from cart.length
          <div className="border-t pt-6">
            <button className="w-full bg-black text-white py-4 rounded-xl font-bold">PROCEED TO CHECKOUT</button>
            <button onClick={clearOrders} className="w-full mt-2 text-red-500 text-sm flex items-center justify-center gap-2"> {/* Changed from clearCart */}
              <Trash2 size={14} /> Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;