import { StylishhAdapter } from '../adapters/stylishhAdapter.js';
import { MockMartAdapter } from '../adapters/mockMartAdapter.js';

const registeredAdapters = [
  StylishhAdapter,
  MockMartAdapter,
];

export const ProductService = {
  async aggregateSearch(query) {
    console.log(`[SERVICE] Fetching from ${registeredAdapters.length} stores for: "${query}"`);
    
    const requestPromises = registeredAdapters.map(adapter => adapter.searchProducts(query));
    const resultsArray = await Promise.all(requestPromises);

    return resultsArray.flat();
  }
};