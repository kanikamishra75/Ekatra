const orders = [];

export function saveAutomationOrder(orderData) {
  const order = {
    id: `EKATRA-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    bookingCode: orderData.bookingCode,
    productId: orderData.productId,
    productName: orderData.productName,
    storeName: orderData.storeName || 'Stylishh',
    price: orderData.price,
    quantity: orderData.quantity || 1,
    totalAmount: orderData.totalAmount || orderData.price,
    status: orderData.success ? 'Confirmed' : 'Failed',
    agentVerified: orderData.verified || false,
    timestamp: new Date().toISOString(),
    trail: orderData.trail || null
  };
  orders.unshift(order);
  return order;
}

export function getAllOrders() {
  return [...orders];
}

export function getOrderStats() {
  const total = orders.length;
  const confirmed = orders.filter(o => o.status === 'Confirmed').length;
  const totalSpent = orders.filter(o => o.status === 'Confirmed').reduce((sum, o) => sum + o.totalAmount, 0);
  const stores = {};
  orders.forEach(o => {
    stores[o.storeName] = (stores[o.storeName] || 0) + 1;
  });

  return {
    totalOrders: total,
    confirmedOrders: confirmed,
    successRate: total > 0 ? ((confirmed / total) * 100).toFixed(1) : '0.0',
    totalSpent,
    storeDistribution: stores,
    recentOrders: orders.slice(0, 5)
  };
}
