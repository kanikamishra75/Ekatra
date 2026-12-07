import React from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../../config/products';
import { useTheme } from '../../context/ThemeContext';
import { useOrder } from '../../context/OrderContext';
import { showToast } from '../../components/shared/Toast';

const ProductDetails = () => {
  const { id } = useParams();
  const { currentBrand, isLoggedIn } = useTheme(); // Get isLoggedIn
  const { placeOrder } = useOrder(); // Get placeOrder
  const product = PRODUCTS.find(p => p.id === id);
  const seller = product?.sellers[0];

  // Standard early return for robustness if a user navigates to a non-existent ID
  if (!product || !seller) {
    return <div className="p-20 text-center serif-heading text-2xl">Product not found.</div>;
  }

  const handleBuyNow = () => {
    if (isLoggedIn && seller) {
      placeOrder({
        id: product.id,
        name: product.name,
        image: product.image,
        price: seller.price,
        sellerName: seller.name,
        orderDate: new Date().toISOString(),
      });
      showToast(`Order placed for ${product.name} from ${seller.name}!`, 'success');
    } else if (!isLoggedIn) {
      showToast("Please log in to place an order.", "error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-2 gap-12">
      <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-sm">
        <img src={product.image} alt={product.name} className="w-full h-auto object-contain" />
      </div>
      <div className="flex flex-col gap-6">
        <h1 className="text-4xl font-extrabold text-gray-900">{product.name}</h1>
        <p className="text-gray-500 leading-relaxed">{product.description}</p>
        <div className="flex items-baseline gap-4">
          <span className="text-4xl font-black text-brand-primary">₹{seller.price.toLocaleString()}</span>
          <span className="text-xl text-gray-400 line-through">₹{(seller.price + 700).toLocaleString()}</span>
        </div>
        <button
          onClick={handleBuyNow} // Call handleBuyNow
          disabled={!isLoggedIn} // Disable if not logged in
          className="ai-target-buy-now-btn w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg hover:brightness-110 transition-all"
          style={{ backgroundColor: currentBrand.primary }}
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;