import React from 'react';
import { CheckCircle } from 'lucide-react';

const SuccessPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <CheckCircle size={80} className="text-green-500 mb-6" />
      <h1 className="text-4xl font-black text-gray-900">Order Confirmed!</h1>
      <p className="text-gray-500 mt-2">
        Your order <span id="order-code">#EK-{Math.floor(Math.random() * 90000)}</span> has been placed successfully via Ekatra AI.
      </p>
      <button className="mt-8 bg-black text-white px-8 py-3 rounded-xl font-bold">Continue Shopping</button>
    </div>
  );
};

export default SuccessPage;