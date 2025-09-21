// Production Configuration for Product Recovery Pro
// This file contains production-specific settings for the Shopify App Store

export const config = {
  // Shopify App Configuration
  shopify: {
    apiVersion: "2025-07",
    scopes: [
      "read_products",
      "write_products",
      "read_inventory",
      "write_inventory",
      "read_product_listings",
      "write_product_listings",
      "read_orders",
      "read_customers",
      "read_analytics",
    ],
    webhooks: [
      "app/uninstalled",
      "app/scopes_update",
      "products/delete",
      "products/update",
    ],
  },

  // App Store Configuration
  appStore: {
    name: "Product Recovery Pro",
    handle: "never-lose",
    description:
      "Never lose your products again! Recover deleted products with ease.",
    categories: ["productivity", "inventory-management", "data-recovery"],
    pricing: {
      starter: { price: 9.99, products: 1000 },
      professional: { price: 19.99, products: 10000 },
      enterprise: { price: 49.99, products: "unlimited" },
    },
  },

  // Production Environment
  environment: {
    nodeEnv: "production",
    isProduction: true,
    debug: false,
    logLevel: "info",
  },

  // Security Configuration
  security: {
    httpsOnly: true,
    csrfProtection: true,
    rateLimiting: {
      enabled: true,
      windowMs: 15 * 60 * 1000, // 15 minutes
      maxRequests: 100, // limit each IP to 100 requests per windowMs
    },
    encryption: {
      algorithm: "aes-256-gcm",
      keyLength: 32,
    },
  },

  // Database Configuration
  database: {
    url: process.env.DATABASE_URL,
    ssl: true,
    connectionLimit: 20,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true,
  },

  // Performance Configuration
  performance: {
    cacheEnabled: true,
    cacheTTL: 300, // 5 minutes
    compression: true,
    maxPayloadSize: "10mb",
    timeout: 30000, // 30 seconds
  },

  // Monitoring & Analytics
  monitoring: {
    enabled: true,
    metrics: {
      uptime: true,
      responseTime: true,
      errorRate: true,
      userActivity: true,
    },
    alerts: {
      errorThreshold: 0.05, // 5% error rate
      responseTimeThreshold: 5000, // 5 seconds
      uptimeThreshold: 0.99, // 99% uptime
    },
  },

  // Support & Documentation
  support: {
    email: "services@previnceres.com",
    website: "https://previnceres.com",
    documentation: "https://previnceres.com/docs",
    responseTime: "24 hours",
    hours: "Monday-Friday 9AM-6PM EST",
  },

  // Compliance & Legal
  compliance: {
    gdpr: {
      enabled: true,
      dataRetention: "7 years",
      userRights: ["access", "rectification", "erasure", "portability"],
    },
    ccpa: {
      enabled: true,
      privacyNotice: true,
      optOutMechanism: true,
    },
    sox: {
      enabled: true,
      auditLogging: true,
      dataIntegrity: true,
    },
  },

  // Backup & Recovery
  backup: {
    enabled: true,
    frequency: "daily",
    retention: "30 days",
    encryption: true,
    compression: true,
    locations: ["primary", "secondary"],
  },

  // API Configuration
  api: {
    version: "v1",
    rateLimit: {
      windowMs: 15 * 60 * 1000, // 15 minutes
      maxRequests: 1000, // limit each IP to 1000 requests per windowMs
    },
    timeout: 30000, // 30 seconds
    retries: 3,
    backoff: "exponential",
  },

  // Feature Flags
  features: {
    bulkRecovery: true,
    analytics: true,
    notifications: true,
    auditLogging: true,
    apiAccess: true,
    whiteLabel: false,
  },

  // Integration Settings
  integrations: {
    shopify: {
      webhookVerification: true,
      apiRetry: true,
      bulkOperations: true,
    },
    backend: {
      url: process.env.BACKEND_API_URL,
      timeout: 30000,
      retries: 3,
      healthCheck: true,
    },
  },
};

// Environment-specific overrides
if (process.env.NODE_ENV === 'staging') {
  config.environment.isProduction = false;
  config.environment.debug = true;
  config.environment.logLevel = 'debug';
  config.monitoring.enabled = false;
}

export default config;
