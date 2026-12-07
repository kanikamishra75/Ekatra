import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  // We move from local state management to a hybrid approach:
  // 1. Tell the server to process the order (and update stock).
  // 2. Update our local UI state with the confirmation from the server.
  const placeOrder = async (productDetails) => {
    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productDetails),
      });

      if (!response.ok) throw new Error('Failed to process order on server');

      const confirmedOrder = await response.json();
      
      // Add the server-confirmed order (with its real ID and status) to our list
      setOrders((prev) => [...prev, confirmedOrder]);
      return confirmedOrder;
    } catch (error) {
      console.error("Fulfillment Error | Server rejected order:", error);
    }
  };

  const clearOrders = () => setOrders([]);

  return (
    <OrderContext.Provider value={{ orders, placeOrder, clearOrders }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);