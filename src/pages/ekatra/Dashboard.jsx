import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePriceFetch } from '../../hooks/usePriceFetch';
import PriceMatrix from '../../components/ekatra/PriceMatrix';
import AgentConsole from '../../components/ekatra/AgentConsole';
import AnalyticsPanel from '../../components/ekatra/AnalyticsPanel';
import { Search, Zap, Layout, History, Settings, ShieldCheck, Cpu, ShoppingBag, BarChart3 } from 'lucide-react';

const CATEGORIES = [
  {
    id: 1,
    title: "Timeless Watches",
    label: "ACCESSORIES",
    query: "watch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
    bgColor: "bg-[#FDFCF0]"
  },
  {
    id: 2,
    title: "Men's Signature",
    label: "SHIRTS & T-SHIRTS",
    query: "shirt",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600",
    bgColor: "bg-[#F0F7FF]"
  },
  {
    id: 3,
    title: "Women's Couture",
    label: "DRESSES",
    query: "dress",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=600",
    bgColor: "bg-[#FFF0F5]"
  }
];

const Dashboard = () => {
  const [query, setQuery] = useState('');
  const [nlpMode, setNlpMode] = useState(false);
  const [nlpInput, setNlpInput] = useState('');
  const [nlpLoading, setNlpLoading] = useState(false);
  const { results, loading } = usePriceFetch(query);
  const [currentTrail, setCurrentTrail] = useState(null);
  const [aiRecommendations, setAiRecommendations] = useState({});

  const handleReset = () => { setQuery(''); setNlpInput(''); };

  const handleAutomationResult = (result) => {
    if (result.trail) setCurrentTrail(result.trail);
  };

  const handleNlpSearch = async () => {
    if (!nlpInput.trim()) return;
    setNlpLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/nlp/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: nlpInput }),
      });
      const data = await response.json();
      if (data.results) {
        setQuery(data.parsed?.keywords || nlpInput);
        if (data.recommendations) setAiRecommendations(data.recommendations);
      }
    } catch (err) {
      console.error('NLP search failed:', err);
    } finally {
      setNlpLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F7F4EF]">
      {/* LEFT COLUMN: Sidebar Navigation */}
      <aside className="w-64 bg-[#1C2B3A] hidden lg:flex flex-col p-6 sticky top-0 h-screen shadow-2xl">
        <Link to="/" onClick={handleReset} className="flex items-center gap-2 mb-10 px-2 group">
          <div className="w-8 h-8 bg-[#3D7A5E] rounded-lg flex items-center justify-center shadow-lg">
            <Cpu size={18} className="text-white" />
          </div>
          <h1 className="text-2xl font-semibold serif-heading text-white">Ekatra<span className="text-[#B8936A]">.</span></h1>
        </Link>
        
        <nav className="space-y-1 flex-1">
          {[
            { icon: <Layout size={18}/>, label: 'Marketplace', active: true, onClick: handleReset },
            { icon: <History size={18}/>, label: 'AI Order History', href: '/order-history' },
            { icon: <ShieldCheck size={18}/>, label: 'Agent Security' },
            { icon: <Settings size={18}/>, label: 'Configuration' },
          ].map((item) => (
            item.href ? (
              <Link key={item.label} to={item.href} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-slate-400 hover:text-slate-200 hover:bg-white/5">
                {item.icon} {item.label}
              </Link>
            ) : (
              <button key={item.label} onClick={item.onClick} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${item.active ? 'bg-white/10 text-white shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}>
                {item.icon} {item.label}
              </button>
            )
          ))}
        </nav>
      </aside>

      {/* CENTER COLUMN: Main Content */}
      <main className="flex-1 p-4 lg:p-10">
        <header className="mb-10">
          <p className="overline-label mb-2">Platform Hub</p>
          <h2 className="text-4xl font-medium serif-heading text-[#1C2B3A]">Command Center</h2>
        </header>

        {/* Search Bar with NLP Toggle */}
        <div className="relative max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <button
              onClick={() => setNlpMode(false)}
              className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${!nlpMode ? 'bg-[#3D7A5E] text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
            >
              Keyword Search
            </button>
            <button
              onClick={() => setNlpMode(true)}
              className={`text-xs px-3 py-1 rounded-full font-medium transition-all ${nlpMode ? 'bg-[#3D7A5E] text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
            >
              AI Natural Language
            </button>
          </div>

          <div className="relative flex items-center">
            {nlpMode ? (
              <>
                <input 
                  value={nlpInput}
                  onChange={(e) => setNlpInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleNlpSearch()}
                  placeholder="Describe what you want... e.g. 'Buy a black watch under 4000'"
                  className="w-full p-4 pl-14 pr-32 text-sm rounded-[40px] border-[0.5px] border-black/20 bg-white focus:border-[#3D7A5E] shadow-sm transition-all outline-none font-sans"
                />
                <Search className="absolute left-6 text-slate-400" size={18} />
                <button 
                  onClick={handleNlpSearch}
                  disabled={nlpLoading}
                  className="absolute right-2 bg-[#B8936A] text-white rounded-[32px] px-6 py-2 text-xs font-medium flex items-center gap-2 shadow-md hover:bg-[#A07D55] transition-colors disabled:opacity-50"
                >
                  {nlpLoading ? 'Analyzing...' : 'Ask AI'}
                </button>
              </>
            ) : (
              <>
                <input 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products across Stylishh marketplace..."
                  className="w-full p-4 pl-14 pr-32 text-sm rounded-[40px] border-[0.5px] border-black/20 bg-white focus:border-[#3D7A5E] shadow-sm transition-all outline-none font-sans"
                />
                <Search className="absolute left-6 text-slate-400" size={18} />
                <button className="absolute right-2 bg-[#3D7A5E] text-white rounded-[32px] px-6 py-2 text-xs font-medium flex items-center gap-2 shadow-md hover:bg-[#2D5A45] transition-colors">
                   Discover
                </button>
              </>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {!query && !nlpInput ? (
            <div className="animate-slide-up">
              <p className="overline-label mb-6 text-slate-400">Curated Categories</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {CATEGORIES.map((cat) => (
                  <div 
                    key={cat.id}
                    onClick={() => { setQuery(cat.query); setNlpInput(''); }}
                    className={`cursor-pointer group relative overflow-hidden rounded-2xl border-[0.5px] border-black/10 ${cat.bgColor} aspect-square flex flex-col p-8 transition-all hover:shadow-xl hover:border-black/20`}
                  >
                    <div className="relative z-10">
                      <p className="overline-label text-black/50 mb-2">{cat.label}</p>
                      <h3 className="text-3xl font-medium serif-heading text-[#0F172A] leading-tight max-w-[150px]">
                        {cat.title}
                      </h3>
                    </div>
                    <div className="absolute bottom-0 right-0 w-3/4 h-3/4 transition-transform duration-500 group-hover:scale-110 translate-x-4 translate-y-4">
                      <img 
                        src={cat.image} 
                        alt={cat.title}
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {loading || nlpLoading ? (
                <div className="flex items-center gap-3 text-[#3D7A5E] font-bold animate-pulse">
                  <Zap size={20} /> AI is scanning Stylishh nodes...
                </div>
              ) : 
                results.map((product, index) => (
                  <div 
                    key={product.id} 
                    style={{ animationDelay: `${index * 0.08}s` }}
                    className="animate-slide-up bg-white p-6 rounded-xl border-[0.5px] border-black/15 hover:border-black/30 transition-all flex flex-col md:flex-row gap-8 relative overflow-hidden"
                  >
                    {aiRecommendations.recommendedIndex === index && (
                      <div className="absolute top-0 left-0 bg-[#B8936A] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-br-lg z-10">
                        AI Recommended
                      </div>
                    )}
                    <div className="w-full md:w-48 h-48 bg-[#F8FAFC] rounded-lg flex items-center justify-center p-4">
                       <img src={product.image} className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="overline-label mb-1">{product.category}</p>
                          <h3 className="text-2xl font-medium serif-heading text-[#1C2B3A]">{product.name}</h3>
                        </div>
                        <div className="bg-[#E8F0ED] text-[#3D7A5E] px-3 py-1 rounded-[10px] text-[10px] font-medium tracking-wide uppercase border-[0.5px] border-[#3D7A5E]/30 flex-shrink-0">
                          {product.sellers.length} Sellers Found
                        </div>
                      </div>
                      <PriceMatrix product={product} onAutomationResult={handleAutomationResult} />
                    </div>
                  </div>
                ))
              }
            </div>
          )}
        </div>
      </main>

      {/* RIGHT COLUMN: Agent Console + Analytics */}
      <aside className="w-80 border-l-[0.5px] border-black/15 bg-white hidden xl:flex flex-col gap-6 p-6 sticky top-0 h-screen overflow-y-auto">
        <div>
          <p className="overline-label mb-2">Execution Trail</p>
          <h2 className="text-xl font-medium serif-heading text-[#1C2B3A] flex items-center gap-2 mb-4">
            <Cpu size={20} className="text-[#3D7A5E]" />
            Agent Console
          </h2>
          <AgentConsole trail={currentTrail} />
        </div>

        <AnalyticsPanel />
      </aside>
    </div>
  );
};

export default Dashboard;