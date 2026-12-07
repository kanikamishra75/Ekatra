import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Star } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import { showToast } from '../shared/Toast';

const ProductCard = ({ product }) => {
  const { currentBrand, isLoggedIn } = useTheme(); // Get isLoggedIn from ThemeContext
  const { placeOrder } = useOrder(); // Get placeOrder from OrderContext
  
  // For the store view, we show the "Featured" seller (first one)
  const seller = product.sellers[0]; // Assuming the first seller is the default for display
  const isOutOfStock = seller?.stock === 0; // Handle case where seller might be undefined

  // handleBuyNow bridges the gap between the Store frontend and the 
  // Order management system, simulating a real checkout transition.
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
    <div className="group bg-white border border-gray-100 rounded-sm overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
      {/* Product Image */}
      <Link to={`product/${product.id}`} className="relative h-48 bg-gray-100 block">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" 
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">OUT OF STOCK</span>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col bg-white">
        <Link to={`product/${product.id}`}>
          <h3 className="font-medium text-gray-800 line-clamp-2 leading-tight h-10 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center bg-green-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold">
            <span>{seller.rating}</span>
            <Star className="w-2.5 h-2.5 fill-current ml-0.5" />
          </div>
          {seller.isAssured && (
            <span className="text-[10px] font-bold text-[#2874F0] italic flex items-center gap-0.5">
              Stylishh <span className="text-[#ff9f00] not-italic">Assured</span>
            </span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900">₹{seller.price.toLocaleString()}</span>
            <span className="text-sm text-gray-400 line-through">₹{(seller.price + 500).toLocaleString()}</span>
            <span className="text-xs font-semibold text-green-600">Save ₹500</span>
          </div>

          {/* Action Buttons: These include 'ai-target' classes which are 
              essential for our Playwright agent to find elements regardless of styling. */}
          <div className="grid grid-cols-2 gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              disabled={isOutOfStock || !isLoggedIn} // Disable if not logged in
              className="ai-target-add-to-cart text-xs font-bold py-2 rounded uppercase border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              ADD TO CART
            </button>
            <button 
              onClick={handleBuyNow} // Call handleBuyNow
              disabled={isOutOfStock || !isLoggedIn} // Disable if not logged in
              className="ai-target-buy-now text-xs font-bold py-2 rounded text-white uppercase transition-opacity"
              style={{ backgroundColor: currentBrand.primary }}
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;