import React from 'react';
import { PRODUCTS } from '../../config/products';
import ProductCard from '../../components/store/ProductCard';

const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-gray-200 h-40 rounded-xl mb-8 flex items-center justify-center text-gray-500 font-bold italic">
        [ Hero Banner Space ]
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default HomePage;