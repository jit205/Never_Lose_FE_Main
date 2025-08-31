// Recovery service for handling product recovery operations
export class RecoveryService {
  constructor(backendUrl, apiKey) {
    this.backendUrl = backendUrl;
    this.apiKey = apiKey;
  }

  // Get deleted products from backend
  async getDeletedProducts(shop, page = 1, limit = 50, search = '') {
    try {
      const response = await fetch(`${this.backendUrl}/api/products/deleted`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Shop-Domain': shop,
        },
        body: JSON.stringify({ page, limit, search }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching deleted products:', error);
      throw error;
    }
  }

  // Recover products
  async recoverProducts(shop, productIds) {
    try {
      const response = await fetch(`${this.backendUrl}/api/products/recover`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Shop-Domain': shop,
        },
        body: JSON.stringify({ productIds }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error recovering products:', error);
      throw error;
    }
  }

  // Get recovery history
  async getRecoveryHistory(shop, page = 1, limit = 20) {
    try {
      const response = await fetch(`${this.backendUrl}/api/recovery/history`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Shop-Domain': shop,
        },
        body: JSON.stringify({ page, limit }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching recovery history:', error);
      throw error;
    }
  }

  // Get recovery statistics
  async getRecoveryStats(shop) {
    try {
      const response = await fetch(`${this.backendUrl}/api/recovery/stats`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Shop-Domain': shop,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching recovery stats:', error);
      throw error;
    }
  }

  // Permanently delete products (if needed)
  async permanentlyDeleteProducts(shop, productIds) {
    try {
      const response = await fetch(`${this.backendUrl}/api/products/permanent-delete`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Shop-Domain': shop,
        },
        body: JSON.stringify({ productIds }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error permanently deleting products:', error);
      throw error;
    }
  }
}

// Mock data for development/testing
export const mockDeletedProducts = [
  {
    id: "gid://shopify/Product/1",
    title: "Classic T-Shirt",
    handle: "classic-t-shirt",
    deletedAt: "2024-01-15T10:30:00Z",
    originalPrice: "29.99",
    category: "Apparel",
    inventory: 45,
    variants: 3,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/tshirt.jpg"],
    tags: ["clothing", "basic", "cotton"],
    vendor: "Fashion Brand",
    productType: "Shirt",
  },
  {
    id: "gid://shopify/Product/2",
    title: "Wireless Headphones",
    handle: "wireless-headphones",
    deletedAt: "2024-01-14T15:45:00Z",
    originalPrice: "89.99",
    category: "Electronics",
    inventory: 12,
    variants: 2,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/headphones.jpg"],
    tags: ["audio", "wireless", "bluetooth"],
    vendor: "Tech Corp",
    productType: "Headphones",
  },
  {
    id: "gid://shopify/Product/3",
    title: "Organic Coffee Beans",
    handle: "organic-coffee-beans",
    deletedAt: "2024-01-13T09:20:00Z",
    originalPrice: "19.99",
    category: "Food & Beverage",
    inventory: 78,
    variants: 4,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/coffee.jpg"],
    tags: ["organic", "coffee", "beans", "fair-trade"],
    vendor: "Coffee Co",
    productType: "Coffee",
  },
  {
    id: "gid://shopify/Product/4",
    title: "Yoga Mat",
    handle: "yoga-mat",
    deletedAt: "2024-01-12T14:15:00Z",
    originalPrice: "34.99",
    category: "Sports & Fitness",
    inventory: 23,
    variants: 1,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/yoga-mat.jpg"],
    tags: ["yoga", "fitness", "exercise", "mat"],
    vendor: "Fitness Gear",
    productType: "Mat",
  },
  {
    id: "gid://shopify/Product/5",
    title: "Leather Wallet",
    handle: "leather-wallet",
    deletedAt: "2024-01-11T11:30:00Z",
    originalPrice: "49.99",
    category: "Accessories",
    inventory: 8,
    variants: 2,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/wallet.jpg"],
    tags: ["leather", "wallet", "accessory", "premium"],
    vendor: "Leather Craft",
    productType: "Wallet",
  },
  {
    id: "gid://shopify/Product/6",
    title: "Smart Watch",
    handle: "smart-watch",
    deletedAt: "2024-01-10T16:20:00Z",
    originalPrice: "199.99",
    category: "Electronics",
    inventory: 15,
    variants: 3,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/smartwatch.jpg"],
    tags: ["smartwatch", "fitness", "technology", "wearable"],
    vendor: "Tech Corp",
    productType: "Watch",
  },
  {
    id: "gid://shopify/Product/7",
    title: "Running Shoes",
    handle: "running-shoes",
    deletedAt: "2024-01-09T13:45:00Z",
    originalPrice: "79.99",
    category: "Sports & Fitness",
    inventory: 32,
    variants: 5,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/shoes.jpg"],
    tags: ["running", "shoes", "athletic", "comfort"],
    vendor: "Sports Brand",
    productType: "Shoes",
  },
  {
    id: "gid://shopify/Product/8",
    title: "Ceramic Mug",
    handle: "ceramic-mug",
    deletedAt: "2024-01-08T10:10:00Z",
    originalPrice: "14.99",
    category: "Home & Garden",
    inventory: 67,
    variants: 1,
    images: ["https://cdn.shopify.com/s/files/1/0000/0000/products/mug.jpg"],
    tags: ["ceramic", "mug", "home", "kitchen"],
    vendor: "Home Goods",
    productType: "Mug",
  }
];
