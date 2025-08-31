// Configuration for the Product Recovery App
// This file can be safely imported on both client and server sides

export const config = {
  // Backend API Configuration
  backend: {
    apiUrl: 'https://api.yourbackend.com',
    apiKey: 'your-api-key-here',
    timeout: 30,
    retryAttempts: 3,
    enableSSL: true,
  },

  // Recovery App Settings
  recovery: {
    defaultBatchSize: 10,
    defaultTimeout: 60,
    requireConfirmation: true,
    preserveInventory: true,
    preservePricing: true,
    preserveVariants: true,
    preserveImages: true,
    preserveTags: true,
    preserveMetafields: false,
  },

  // Notification Settings
  notifications: {
    email: true,
    slack: false,
    webhook: false,
    webhookUrl: '',
  },

  // Security Settings
  security: {
    requireConfirmation: true,
    logOperations: true,
    enableAuditLog: true,
    sessionTimeout: 30,
    ipWhitelist: '',
  },
};

// Helper function to get backend URL
export const getBackendUrl = () => config.backend.apiUrl;

// Helper function to get API key
export const getApiKey = () => config.backend.apiKey;

// Helper function to get recovery settings
export const getRecoverySettings = () => config.recovery;

// Helper function to get notification settings
export const getNotificationSettings = () => config.notifications;

// Helper function to get security settings
export const getSecuritySettings = () => config.security;
