import express from 'express';
import { handlePurchase } from './automationController.js';
import { getTrail, getAllTrails } from './executionTrail.js';
import { getAllOrders, getOrderStats } from './orderHistory.js';

const router = express.Router();

router.post('/purchase', handlePurchase);

router.get('/trails', (req, res) => {
  res.json(getAllTrails());
});

router.get('/trails/:sessionId', (req, res) => {
  const trail = getTrail(req.params.sessionId);
  if (!trail) return res.status(404).json({ message: 'Trail not found' });
  res.json(trail);
});

router.get('/orders', (req, res) => {
  res.json(getAllOrders());
});

router.get('/stats', (req, res) => {
  res.json(getOrderStats());
});

export default router;