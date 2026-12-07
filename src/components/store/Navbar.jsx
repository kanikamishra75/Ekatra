import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { ShoppingCart, User, Search, Menu, Package } from 'lucide-react'; // Added Package icon

const Navbar = () => {
  const { currentBrand, isLoggedIn, setIsLoggedIn } = useTheme(); // Destructure isLoggedIn and setIsLoggedIn

  const handleLoginToggle = () => setIsLoggedIn(!isLoggedIn);

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#2874F0] text-white shadow-md">
      <div className="w-full mx-auto px-4 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
        
        {/* Brand Logo & Mobile Menu */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Menu className="lg:hidden cursor-pointer text-gray-600" />
          <Link to="/stylishh" className="flex flex-col items-start leading-none"> {/* Updated path */}
            <h1 className="text-2xl lg:text-3xl font-bold italic tracking-wide">
              {currentBrand.logoText}
            </h1>
            <span className="text-[10px] italic font-medium text-yellow-400 flex items-center gap-0.5">
              Explore <span className="font-bold text-white">Plus</span>
              <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/plus_aef861.png" alt="plus" className="w-2.5 h-2.5" />
            </span>
          </Link>
        </div>

        {/* Global Search - AI Agent Target */}
        <div className="hidden md:flex flex-1 relative">
          <input 
            type="text"
            id="store-search-bar" // AI Agent can target this specific ID
            placeholder="Search for products, brands and more..."
            className="w-full bg-white text-gray-900 rounded-sm px-4 py-2.5 shadow-sm focus:outline-none text-sm"
          />
          <button 
            className="absolute right-3 top-2 text-blue-600"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* User Actions */}
        <div className="flex items-center gap-4 lg:gap-8 font-semibold flex-shrink-0">
          {isLoggedIn ? (
            <Link to="/stylishh/my-orders" className="bg-white text-blue-600 px-6 lg:px-8 py-1.5 rounded-sm hidden md:flex items-center gap-2 text-sm lg:text-base whitespace-nowrap">
              <Package size={18} /> My Orders
            </Link>
          ) : (
            <button 
              onClick={handleLoginToggle} // Login button functionality
              className="bg-white text-blue-600 px-6 lg:px-8 py-1.5 rounded-sm hidden md:block text-sm lg:text-base whitespace-nowrap"
            >
              Login
            </button>
          )}
          
          <div className="flex items-center gap-1 cursor-pointer whitespace-nowrap hidden sm:flex"> {/* Hidden on small screens */}
            <span className="hidden sm:inline text-sm">Become a Seller</span>
          </div>
          
          <div className="relative cursor-pointer flex items-center gap-2 whitespace-nowrap">
            <ShoppingCart className="w-5 h-5" />
            <span className="text-sm font-medium">Cart</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;