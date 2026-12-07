import React, { useMemo } from 'react';
import { showToast } from '../shared/Toast';

const PriceMatrix = ({ product, onAutomationResult }) => {
  const handleBuyViaAutomation = async () => {
    try {
      showToast(`Initiating AI purchase for ${product.name}...`, 'info');
      const response = await fetch('http://localhost:5000/api/automation/purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.originalId, productName: product.name }),
      });
      const result = await response.json();
      if (onAutomationResult) onAutomationResult(result);
      if (result.success) {
        showToast(`Purchase complete! Booking Code: ${result.bookingCode}`, 'success');
      } else {
        showToast(`Purchase failed: ${result.message}`, 'error');
      }
    } catch (error) {
      console.error('Failed to trigger automation:', error);
      if (onAutomationResult) onAutomationResult({ success: false, message: error.message });
      showToast('Failed to trigger automation. Check console.', 'error');
    }
  };

  const sortedSellers = useMemo(() => {
    if (!product?.sellers) return [];
    return [...product.sellers].sort((a, b) => a.price - b.price);
  }, [product?.sellers]);

  return (
    <div className="overflow-hidden rounded-xl border-[0.5px] border-black/15 bg-white">
      <table className="w-full text-left">
        <thead className="bg-[#F8FAFC] border-b-[0.5px] border-black/15">
          <tr>
            <th className="px-6 py-3 overline-label">Merchant</th>
            <th className="px-6 py-3 overline-label">Value</th>
            <th className="px-6 py-3 overline-label text-right">Autonomous Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedSellers.length > 0 ? (
            sortedSellers.map((seller, idx) => (
              <tr key={seller.id} className="border-b-[0.5px] border-black/15 last:border-none hover:bg-[#F8FAFC] transition-colors group relative">
                <td className="px-6 py-4 relative">
                  {idx === 0 && (
                    <span className="absolute top-0 right-4 bg-[#B8936A] text-white text-[9px] font-medium tracking-[0.06em] uppercase px-2 py-0.5 rounded-[10px] transform -translate-y-1/2 shadow-sm">
                      Value Choice
                    </span>
                  )}
                  <div className="flex flex-col">
                    <span className="font-medium text-[#1C2B3A] font-sans">{seller.name}</span>
                    {seller.isAssured && (
                      <span className="text-[9px] font-bold text-[#3D7A5E] uppercase tracking-wider mt-0.5">
                        Stylishh Assured
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-xl font-semibold serif-heading text-[#1C2B3A]">₹{seller.price.toLocaleString()}</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => {
                      if (idx === 0) handleBuyViaAutomation();
                    }}
                    disabled={seller.stock === 0}
                    className={`text-xs px-5 py-2 rounded-lg font-medium transition-all duration-300 ${
                      seller.stock === 0 
                        ? 'bg-slate-50 text-slate-300 cursor-not-allowed' 
                        : 'bg-[#3D7A5E] text-white hover:bg-[#2D5A45] shadow-sm'
                    }`}
                  >
                    {seller.stock === 0 ? 'OUT OF STOCK' : 'BUY VIA AI'}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="px-6 py-10 text-center text-gray-500 italic">
                No sellers currently listing this product.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PriceMatrix;