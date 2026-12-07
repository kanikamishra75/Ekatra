/**
 * MockMart Store Adapter
 * Simulates a second e-commerce store for multi-store aggregation demo.
 * In production, this would connect to a real store API.
 */

const MOCK_MART_PRODUCTS = [
  {
    id: "mm-w1",
    name: "Casio Digital Sport Watch",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=600",
    description: "Water-resistant digital watch with LED backlight.",
    sellers: [{ id: "mm-s1", name: "MockMart Direct", price: 2499, stock: 30, rating: 4.3, isAssured: true }]
  },
  {
    id: "mm-w2",
    name: "Daniel Wellington Classic Watch",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=600",
    description: "Minimalist Swedish design with leather strap.",
    sellers: [{ id: "mm-s1", name: "MockMart Direct", price: 8999, stock: 5, rating: 4.7, isAssured: true }]
  },
  {
    id: "mm-s1",
    name: "Nike Air Zoom Pegasus",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=600",
    description: "Responsive cushioning for everyday runs.",
    sellers: [{ id: "mm-s2", name: "SportsZone", price: 4999, stock: 12, rating: 4.6, isAssured: true }]
  },
  {
    id: "mm-c1",
    name: "H&M Oversized Graphic Tee",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600",
    description: "Casual oversized cotton tee with print.",
    sellers: [{ id: "mm-s1", name: "MockMart Direct", price: 699, stock: 50, rating: 4.1, isAssured: false }]
  },
  {
    id: "mm-c2",
    name: "Levi's 501 Original Fit Jeans",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=600",
    description: "The original straight leg jean since 1873.",
    sellers: [{ id: "mm-s1", name: "MockMart Direct", price: 3999, stock: 8, rating: 4.8, isAssured: true }]
  }
];

export const MockMartAdapter = {
  name: 'MockMart',
  baseUrl: null,

  async searchProducts(query) {
    const q = query.toLowerCase();
    const results = MOCK_MART_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );

    return results.map(item => ({
      id: `MM-${item.id}`,
      originalId: item.id,
      name: item.name,
      category: item.category,
      sellers: item.sellers,
      image: item.image,
      storeName: 'MockMart',
      description: item.description
    }));
  }
};
