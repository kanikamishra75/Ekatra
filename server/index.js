import express from 'express';
import cors from 'cors';
import { ProductService } from './services/productService.js';
import automationRoutes from './services/automationRoutes.js';
import nlpRoutes from './services/nlpRoutes.js';

/**
 * Ekatra AI Shopping Agent - Port 5000
 * Aggregates products from multiple stores and provides AI-powered shopping.
 */

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

/**
 * Product Search API
 */
app.get('/api/products', async (req, res) => {
  try {
    const query = req.query.q || "";
    const products = await ProductService.aggregateSearch(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to aggregate data from stores." });
  }
});

/**
 * Automation & NLP Endpoints
 */
app.use('/api/automation', automationRoutes);
app.use('/api/nlp', nlpRoutes);

/**
 * Order Placement Endpoint (Simulated)
 */
app.post('/api/orders', (req, res) => {
  const { id, price, sellerName } = req.body;
  console.log(`[ORDER] Simulating order for product ID: ${id} from ${sellerName} at price ${price}`);
  res.status(201).json({
    orderId: `EKATRA-ORD-${Date.now()}`,
    productId: id,
    sellerName: sellerName,
    price: price,
    status: "Confirmed (Simulated)"
  });
});

app.listen(PORT, () => console.log(`Ekatra AI Agent active on http://localhost:${PORT}`));