import { purchaseFlow } from '../services/playwrightService.js';
import { saveAutomationOrder } from '../services/orderHistory.js';

export const handlePurchase = async (req, res) => {
  const { productId, productName } = req.body;

  if (!productId || !productName) {
    return res.status(400).json({ success: false, message: 'productId and productName are required.' });
  }

  const result = await purchaseFlow(productId, productName);

  // Save to order history
  if (result.bookingCode || result.trail) {
    saveAutomationOrder({
      bookingCode: result.bookingCode,
      productId,
      productName,
      storeName: 'Stylishh',
      price: 0,
      quantity: 1,
      totalAmount: 0,
      success: result.success,
      verified: result.verification?.verified || false,
      trail: result.trail
    });
  }

  if (result.success) {
    res.status(200).json(result);
  } else {
    res.status(500).json(result);
  }
};