import { useState, useEffect } from 'react';

export const usePriceFetch = (query) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If the query is empty, we don't want to trigger a search.
    if (!query) return;
    
    setLoading(true);

    /**
     * Fetching from our local Node.js server.
     * We keep the logic inside the effect to properly handle cleanup 
     * and prevent race conditions.
     */
    const fetchProducts = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/products?q=${query}`);
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Aggregation Error | Failed to reach Stylishh API:", error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProducts, 800); // Slight delay for realistic feel

    return () => clearTimeout(timer);
  }, [query]);

  return { results, loading };
};