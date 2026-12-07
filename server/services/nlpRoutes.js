import express from 'express';
import { parseNaturalLanguage, selectBestProduct } from '../services/geminiService.js';
import { ProductService } from '../services/productService.js';

const router = express.Router();

router.post('/search', async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ message: 'Query is required.' });
    }

    console.log(`[NLP] Parsing natural language query: "${query}"`);

    // Phase 7: Parse the natural language query into search parameters
    const parsed = await parseNaturalLanguage(query);
    console.log('[NLP] Parsed parameters:', JSON.stringify(parsed));

    // Build the search keywords from parsed result
    const searchTerms = [
      parsed.keywords,
      parsed.category,
      parsed.color
    ].filter(Boolean).join(' ');

    // Search products using the parsed parameters
    const products = await ProductService.aggregateSearch(searchTerms);

    // Apply budget filter if specified
    let filteredProducts = products;
    if (parsed.maxBudget) {
      filteredProducts = products.filter(p => {
        const price = p.sellers?.[0]?.price || 0;
        return price <= parsed.maxBudget;
      });
    }

    // Phase 8: AI product selection - recommend the best option
    let recommendations = null;
    if (filteredProducts.length > 1) {
      console.log(`[NLP] ${filteredProducts.length} candidates found. Asking Gemini to recommend...`);
      recommendations = await selectBestProduct(query, filteredProducts);
      console.log(`[NLP] AI recommended index: ${recommendations.recommendedIndex}`);
    } else if (filteredProducts.length === 1) {
      recommendations = {
        recommendedIndex: 0,
        reasoning: 'Only one product matches your criteria.',
        alternatives: [],
        matchScore: 95
      };
    }

    res.json({
      parsed,
      results: filteredProducts,
      recommendations,
      totalFound: filteredProducts.length
    });
  } catch (error) {
    console.error('[NLP] Search failed:', error.message);
    res.status(500).json({ message: 'NLP search failed', error: error.message });
  }
});

export default router;
