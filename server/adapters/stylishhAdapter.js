/**
 * Stylishh Store Adapter
 * Transforms Stylishh-specific API responses into Ekatra Standard Format.
 */
export const StylishhAdapter = {
  name: 'Stylishh',
  baseUrl: 'http://localhost:5001/api',

  async searchProducts(query) {
    try {
      const response = await fetch(`${this.baseUrl}/products?q=${encodeURIComponent(query)}`);
      const data = await response.json();

      // Mapping Logic: Standardize the data
      return data.map(item => ({
        id: `STYL-${item.id}`, // Namespace IDs to avoid collisions between stores
        originalId: item.id,
        name: item.name,
        sellers: item.sellers, // Include the entire sellers array 
        image: item.image,
        storeName: 'Stylishh',
        description: item.description
      }));
    } catch (error) {
      console.error("Stylishh Adapter Error:", error);
      return [];
    }
  }
};