import React from 'react';

const CheckoutPage = () => {
  return (
    <div className="max-w-3xl mx-auto p-10 bg-white mt-10 rounded-xl shadow-sm border">
      <h2 className="text-2xl font-bold mb-8 border-b pb-4">Secure Checkout</h2>
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Shipping Address</label>
          <input id="ai-shipping-addr" className="w-full p-3 border rounded-lg" placeholder="123 AI Lane, Tech City" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2">Payment Method</label>
          <select id="ai-payment-method" className="w-full p-3 border rounded-lg bg-gray-50">
            <option>Dummy UPI</option>
            <option>Fake Card</option>
          </select>
        </div>
        <button type="button" className="w-full py-4 bg-green-600 text-white rounded-xl font-black text-xl hover:bg-green-700">
          PLACE ORDER
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;