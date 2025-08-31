// Configuration example for the Product Recovery App
// Copy this file to config.js and update with your actual values

export const config = {
  // Shopify App Configuration
  shopify: {
    apiKey: process.env.SHOPIFY_API_KEY || 'your_shopify_api_key_here',
    apiSecret: process.env.SHOPIFY_API_SECRET || 'your_shopify_api_secret_here',
    scopes: process.env.SHOPIFY_SCOPES || 'read_products,write_products,read_inventory,write_inventory',
    appUrl: process.env.SHOPIFY_APP_URL || 'https://your-app-domain.com',
  },

  // Backend API Configuration (Go Backend)
  backend: {
    apiUrl: process.env.BACKEND_API_URL || 'https://api.yourbackend.com',
    apiKey: process.env.BACKEND_API_KEY || 'your_backend_api_key_here',
    timeout: parseInt(process.env.BACKEND_TIMEOUT) || 30,
    retryAttempts: parseInt(process.env.BACKEND_RETRY_ATTEMPTS) || 3,
    enableSSL: process.env.BACKEND_ENABLE_SSL !== 'false',
  },

  // Database Configuration
  database: {
    url: process.env.DATABASE_URL || 'file:dev.sqlite',
  },

  // App Environment
  environment: process.env.NODE_ENV || 'development',
  
  // Recovery App Settings
  recovery: {
    defaultBatchSize: parseInt(process.env.RECOVERY_BATCH_SIZE) || 10,
    defaultTimeout: parseInt(process.env.RECOVERY_TIMEOUT) || 60,
    requireConfirmation: process.env.RECOVERY_REQUIRE_CONFIRMATION !== 'false',
    preserveInventory: process.env.RECOVERY_PRESERVE_INVENTORY !== 'false',
    preservePricing: process.env.RECOVERY_PRESERVE_PRICING !== 'false',
    preserveVariants: process.env.RECOVERY_PRESERVE_VARIANTS !== 'false',
    preserveImages: process.env.RECOVERY_PRESERVE_IMAGES !== 'false',
    preserveTags: process.env.RECOVERY_PRESERVE_TAGS !== 'false',
    preserveMetafields: process.env.RECOVERY_PRESERVE_METAFIELDS === 'true',
  },

  // Notification Settings
  notifications: {
    email: process.env.NOTIFICATIONS_EMAIL === 'true',
    slack: process.env.NOTIFICATIONS_SLACK === 'true',
    webhook: process.env.NOTIFICATIONS_WEBHOOK === 'true',
    webhookUrl: process.env.WEBHOOK_URL || '',
  },

  // Security Settings
  security: {
    requireConfirmation: process.env.SECURITY_REQUIRE_CONFIRMATION !== 'false',
    logOperations: process.env.SECURITY_LOG_OPERATIONS !== 'false',
    enableAuditLog: process.env.SECURITY_ENABLE_AUDIT_LOG !== 'false',
    sessionTimeout: parseInt(process.env.SECURITY_SESSION_TIMEOUT) || 30,
    ipWhitelist: process.env.IP_WHITELIST || '',
  },
};

// Environment variables that need to be set:
/*
SHOPIFY_API_KEY=your_shopify_api_key_here
SHOPIFY_API_SECRET=your_shopify_api_secret_here
SHOPIFY_SCOPES=read_products,write_products,read_inventory,write_inventory
SHOPIFY_APP_URL=https://your-app-domain.com

BACKEND_API_URL=https://api.yourbackend.com
BACKEND_API_KEY=your_backend_api_key_here
BACKEND_TIMEOUT=30
BACKEND_RETRY_ATTEMPTS=3
BACKEND_ENABLE_SSL=true

DATABASE_URL="file:dev.sqlite"

NODE_ENV=development

RECOVERY_BATCH_SIZE=10
RECOVERY_TIMEOUT=60
RECOVERY_REQUIRE_CONFIRMATION=true
RECOVERY_PRESERVE_INVENTORY=true
RECOVERY_PRESERVE_PRICING=true
RECOVERY_PRESERVE_VARIANTS=true
RECOVERY_PRESERVE_IMAGES=true
RECOVERY_PRESERVE_TAGS=true
RECOVERY_PRESERVE_METAFIELDS=false

NOTIFICATIONS_EMAIL=true
NOTIFICATIONS_SLACK=false
NOTIFICATIONS_WEBHOOK=false
WEBHOOK_URL=

SECURITY_REQUIRE_CONFIRMATION=true
SECURITY_LOG_OPERATIONS=true
SECURITY_ENABLE_AUDIT_LOG=true
SECURITY_SESSION_TIMEOUT=30
IP_WHITELIST=
*/
