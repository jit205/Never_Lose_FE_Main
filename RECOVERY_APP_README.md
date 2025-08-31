# 🚀 Product Recovery App for Shopify

A powerful Shopify app that helps store owners recover deleted products with ease. Built with Remix, React, and designed to work seamlessly with your Go backend API.

## ✨ Features

### 🏠 **Home Page - Product Recovery Dashboard**
- **Deleted Products List**: View all deleted products in a clean, organized table
- **Checkbox Selection**: Select individual or multiple products for recovery
- **Search & Filter**: Find products by name, category, or other criteria
- **Bulk Operations**: Recover multiple products at once
- **Real-time Updates**: See recovery progress and status

### 📊 **Recovery History & Analytics**
- **Recovery Statistics**: Track success rates, total recovered products, and trends
- **Operation History**: View detailed logs of all recovery operations
- **Performance Metrics**: Monitor recovery times and success rates
- **Category Insights**: See which product categories are recovered most often

### ⚙️ **Comprehensive Settings**
- **Backend Configuration**: Easy setup for your Go backend API
- **Recovery Preferences**: Customize how products are restored
- **Notification Settings**: Email, Slack, and webhook notifications
- **Security Controls**: IP restrictions, approval workflows, and audit logging

### 🔒 **Security & Compliance**
- **Confirmation Modals**: Prevent accidental recoveries
- **Audit Logging**: Track all user actions and system changes
- **IP Whitelisting**: Restrict access to specific IP addresses
- **Approval Workflows**: Require manager approval for large operations

## 🛠️ Technical Stack

- **Frontend**: Remix + React + TypeScript
- **UI Framework**: Shopify Polaris Design System
- **Backend Integration**: RESTful API calls to Go backend
- **Database**: Prisma with SQLite (development) / PostgreSQL (production)
- **Authentication**: Shopify App Bridge
- **Styling**: CSS-in-JS with Polaris

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Shopify Partner Account
- Go backend API (for product recovery operations)

### 1. Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd never-lose

# Install dependencies
npm install

# Set up environment variables
cp config.example.js config.js
# Edit config.js with your actual values
```

### 2. Environment Configuration
Create a `.env` file with the following variables:

```env
# Shopify Configuration
SHOPIFY_API_KEY=your_shopify_api_key
SHOPIFY_API_SECRET=your_shopify_api_secret
SHOPIFY_SCOPES=read_products,write_products,read_inventory,write_inventory
SHOPIFY_APP_URL=https://your-app-domain.com

# Backend API Configuration
BACKEND_API_URL=https://api.yourbackend.com
BACKEND_API_KEY=your_backend_api_key
BACKEND_TIMEOUT=30
BACKEND_RETRY_ATTEMPTS=3

# Database
DATABASE_URL="file:dev.sqlite"

# App Settings
NODE_ENV=development
```

### 3. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate deploy
```

### 4. Development
```bash
# Start development server
npm run dev

# Or use Shopify CLI
shopify app dev
```

## 🔌 Backend API Integration

The app expects your Go backend to provide the following endpoints:

### Get Deleted Products
```http
GET /api/products/deleted
Headers: 
  Authorization: Bearer {api_key}
  X-Shop-Domain: {shop_domain}
Body: { page, limit, search }
```

### Recover Products
```http
POST /api/products/recover
Headers:
  Authorization: Bearer {api_key}
  X-Shop-Domain: {shop_domain}
Body: { productIds: ["id1", "id2"] }
```

### Recovery History
```http
GET /api/recovery/history
Headers:
  Authorization: Bearer {api_key}
  X-Shop-Domain: {shop_domain}
Body: { page, limit }
```

### Recovery Statistics
```http
GET /api/recovery/stats
Headers:
  Authorization: Bearer {api_key}
  X-Shop-Domain: {shop_domain}
```

## 📱 App Structure

```
app/
├── routes/
│   ├── app._index.jsx          # Main recovery dashboard
│   ├── app.recovery-history.jsx # Recovery history & analytics
│   ├── app.settings.jsx        # App configuration
│   └── app.jsx                 # Main app layout & navigation
├── services/
│   └── recovery.service.js     # Backend API integration
└── shopify.server.js           # Shopify authentication
```

## 🎯 Key Features Explained

### Product Recovery Flow
1. **View Deleted Products**: See all deleted products in a paginated table
2. **Select Products**: Use checkboxes to select products for recovery
3. **Bulk Recovery**: Recover multiple products at once
4. **Confirmation Modal**: Confirm recovery operation with product details
5. **Progress Tracking**: Monitor recovery progress and status
6. **Success Feedback**: Get confirmation when products are recovered

### Data Preservation Options
- **Inventory Levels**: Preserve original stock quantities
- **Pricing**: Maintain original product prices
- **Variants**: Keep all product variants and options
- **Images**: Restore product images and media
- **Tags & Metafields**: Preserve product metadata

### Security Features
- **Confirmation Required**: Always show confirmation dialogs
- **Audit Logging**: Track all operations for compliance
- **IP Restrictions**: Limit access to specific IP addresses
- **Approval Workflows**: Require approval for large operations
- **Session Management**: Configurable session timeouts

## 🔧 Customization

### Adding New Features
1. **New Routes**: Add files in `app/routes/`
2. **New Services**: Extend `recovery.service.js` or create new service files
3. **UI Components**: Use Shopify Polaris components for consistency
4. **Styling**: Follow Polaris design guidelines

### Configuration Options
- **Recovery Settings**: Customize how products are restored
- **Notification Preferences**: Configure alerts and reports
- **Security Policies**: Set access controls and approval workflows
- **Performance Tuning**: Adjust timeouts and batch sizes

## 📊 Monitoring & Analytics

### Recovery Metrics
- **Success Rate**: Percentage of successful recoveries
- **Recovery Time**: Average time to recover products
- **Volume Trends**: Monthly/weekly recovery patterns
- **Category Analysis**: Most recovered product types

### Performance Monitoring
- **API Response Times**: Monitor backend performance
- **Error Rates**: Track failed recovery attempts
- **User Activity**: Monitor app usage patterns
- **System Health**: Check connection status and uptime

## 🚨 Troubleshooting

### Common Issues

**Backend Connection Failed**
- Check `BACKEND_API_URL` and `BACKEND_API_KEY`
- Verify backend service is running
- Check network connectivity and firewall settings

**Products Not Loading**
- Verify Shopify API permissions
- Check authentication tokens
- Review backend API responses

**Recovery Operations Failing**
- Check backend logs for errors
- Verify product IDs are valid
- Check Shopify API rate limits

### Debug Mode
Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=shopify:*
```

## 🔄 Updates & Maintenance

### Regular Maintenance
- **Database Cleanup**: Remove old recovery logs
- **API Key Rotation**: Regularly update backend API keys
- **Performance Monitoring**: Monitor recovery operation times
- **Security Audits**: Review access logs and permissions

### Version Updates
- **Backup Configuration**: Save current settings before updates
- **Test in Development**: Verify changes in dev environment
- **Gradual Rollout**: Deploy updates during low-traffic periods
- **Rollback Plan**: Keep previous version for quick rollback

## 📚 Additional Resources

- [Shopify App Development](https://shopify.dev/docs/apps)
- [Remix Framework](https://remix.run/docs)
- [Shopify Polaris](https://polaris.shopify.com)
- [Prisma Documentation](https://www.prisma.io/docs)

## 🤝 Support

For technical support or feature requests:
- **Issues**: Create GitHub issues
- **Documentation**: Check the README and inline code comments
- **Community**: Join Shopify developer forums

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ for Shopify merchants who never want to lose their products again!**
