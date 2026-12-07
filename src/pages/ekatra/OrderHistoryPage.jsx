import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowLeft, CheckCircle, XCircle, Clock, Cpu } from 'lucide-react';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/automation/orders');
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EF] p-4 lg:p-10">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-[#3D7A5E] mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Command Center
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <Package size={32} className="text-[#3D7A5E]" />
          <h1 className="text-3xl font-medium serif-heading text-[#1C2B3A]">AI Order History</h1>
        </div>

        {loading ? (
          <div className="flex items-center gap-3 text-[#3D7A5E] font-bold animate-pulse py-20 justify-center">
            <Cpu size={20} /> Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white p-12 rounded-xl border-[0.5px] border-black/15 text-center">
            <Package size={48} className="text-slate-300 mx-auto mb-4" />
            <p className="text-lg text-slate-500">No AI-placed orders yet.</p>
            <p className="text-sm text-slate-400 mt-2">Use "BUY VIA AI" on the Marketplace to place your first autonomous order.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-6 rounded-xl border-[0.5px] border-black/15 hover:border-black/25 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {order.status === 'Confirmed' ? (
                        <CheckCircle size={16} className="text-[#3D7A5E]" />
                      ) : (
                        <XCircle size={16} className="text-red-500" />
                      )}
                      <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                        order.status === 'Confirmed' ? 'bg-[#E8F0ED] text-[#3D7A5E]' : 'bg-red-50 text-red-500'
                      }`}>
                        {order.status}
                      </span>
                      {order.agentVerified && (
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-600">
                          AI Verified
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1C2B3A]">{order.productName}</h3>
                  </div>
                  <div className="text-right">
                    {order.bookingCode && (
                      <p className="text-sm font-mono text-[#B8936A]">{order.bookingCode}</p>
                    )}
                    <p className="text-xs text-slate-400 mt-1">{order.storeName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(order.timestamp).toLocaleString()}
                  </span>
                  <span>ID: {order.id}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
