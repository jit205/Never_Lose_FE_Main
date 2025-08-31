import { useState, useEffect } from "react";
import {
  Page,
  Layout,
  Text,
  Card,
  BlockStack,
  InlineStack,
  Badge,
  DataTable,
  Pagination,
  EmptyState,
  Banner,
  ProgressBar,
  Icon,
  Button,
  ButtonGroup,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import { 
  // AnalyticsIcon, 
  CalendarIcon, 
  RefreshIcon,
  ArrowUpIcon,
  CheckIcon
} from "@shopify/polaris-icons";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function RecoveryHistory() {
  const [recoveryHistory, setRecoveryHistory] = useState([
    {
      id: 1,
      date: "2024-01-15T14:30:00Z",
      productsCount: 3,
      status: "success",
      products: ["Classic T-Shirt", "Wireless Headphones", "Yoga Mat"],
      shop: "mystore.myshopify.com",
      user: "admin@mystore.com",
    },
    {
      id: 2,
      date: "2024-01-14T11:20:00Z",
      productsCount: 1,
      status: "success",
      products: ["Organic Coffee Beans"],
      shop: "mystore.myshopify.com",
      user: "admin@mystore.com",
    },
    {
      id: 3,
      date: "2024-01-13T09:15:00Z",
      productsCount: 2,
      status: "failed",
      products: ["Leather Wallet", "Smart Watch"],
      shop: "mystore.myshopify.com",
      user: "admin@mystore.com",
      error: "Product variants not found",
    },
    {
      id: 4,
      date: "2024-01-12T16:45:00Z",
      productsCount: 1,
      status: "success",
      products: ["Running Shoes"],
      shop: "mystore.myshopify.com",
      user: "admin@mystore.com",
    },
    {
      id: 5,
      date: "2024-01-11T13:30:00Z",
      productsCount: 4,
      status: "success",
      products: ["Ceramic Mug", "Classic T-Shirt", "Wireless Headphones", "Yoga Mat"],
      shop: "mystore.myshopify.com",
      user: "admin@mystore.com",
    }
  ]);
  
  const [stats, setStats] = useState({
    totalRecovered: 12,
    totalFailed: 2,
    successRate: 85.7,
    thisMonth: 8,
    lastMonth: 4,
    averageRecoveryTime: "2.3",
    mostRecoveredCategory: "Electronics",
    totalProducts: 14,
  });
  
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const itemsPerPage = 10;
  
  // Pagination
  const totalPages = Math.ceil(recoveryHistory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedHistory = recoveryHistory.slice(startIndex, startIndex + itemsPerPage);
  
  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  // Table headers
  const tableHeaders = [
    'Date & Time',
    'Products Recovered',
    'Status',
    'Shop',
    'User',
    'Actions'
  ];
  
  // Table rows
  const tableRows = paginatedHistory.map(record => [
    <Text key={`date-${record.id}`} variant="bodyMd">
      {formatDate(record.date)}
    </Text>,
    <div key={`products-${record.id}`}>
      <Text variant="bodyMd" fontWeight="semibold">
        {record.productsCount} product{record.productsCount !== 1 ? 's' : ''}
      </Text>
      <Text variant="bodySm" color="subdued">
        {record.products.slice(0, 2).join(', ')}
        {record.products.length > 2 && ` +${record.products.length - 2} more`}
      </Text>
    </div>,
    <Badge 
      key={`status-${record.id}`} 
      tone={record.status === 'success' ? 'success' : 'critical'}
      // icon={record.status === 'success' ? CheckIcon : CloseIcon}
    >
      {record.status === 'success' ? 'Success' : 'Failed'}
    </Badge>,
    <Text key={`shop-${record.id}`} variant="bodyMd">{record.shop}</Text>,
    <Text key={`user-${record.id}`} variant="bodyMd">{record.user}</Text>,
    <Button
      key={`actions-${record.id}`}
      size="slim"
      variant="plain"
      onClick={() => {
        // Show detailed view
        console.log('View details for record:', record.id);
      }}
    >
      View Details
    </Button>
  ]);
  
  const handleRefresh = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Update stats and history here
    }, 1000);
  };
  
  return (
    <Page
      title="Recovery History"
      subtitle="Track your product recovery operations and view statistics"
      primaryAction={{
        content: 'Refresh Data',
        icon: RefreshIcon,
        loading: isLoading,
        onClick: handleRefresh,
      }}
    >
      <TitleBar title="Recovery History" />
      
      <Layout>
        {/* Statistics Cards */}
        <Layout.Section>
          <BlockStack gap="400">
            <Text variant="headingMd" fontWeight="semibold">
              Recovery Statistics
            </Text>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              <Card>
                <BlockStack gap="300">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd" color="subdued">Total Recovered</Text>
                    <Icon source={ArrowUpIcon} color="success" />
                  </InlineStack>
                  <Text variant="headingLg" fontWeight="bold">{stats.totalRecovered}</Text>
                  <Text variant="bodySm" color="subdued">Products successfully restored</Text>
                </BlockStack>
              </Card>
              
              <Card>
                <BlockStack gap="300">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd" color="subdued">Success Rate</Text>
                    {/* <Icon source={AnalyticsIcon} color="info" /> */}
                  </InlineStack>
                  <Text variant="headingLg" fontWeight="bold">{stats.successRate}%</Text>
                  <ProgressBar progress={stats.successRate / 100} size="small" />
                </BlockStack>
              </Card>
              
              <Card>
                <BlockStack gap="300">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd" color="subdued">This Month</Text>
                    <Icon source={CalendarIcon} color="success" />
                  </InlineStack>
                  <Text variant="headingLg" fontWeight="bold">{stats.thisMonth}</Text>
                  <Text variant="bodySm" color="subdued">
                    {stats.thisMonth > stats.lastMonth ? '+' : ''}
                    {stats.thisMonth - stats.lastMonth} vs last month
                  </Text>
                </BlockStack>
              </Card>
              
              <Card>
                <BlockStack gap="300">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd" color="subdued">Avg Recovery Time</Text>
                    {/* <Icon source={AnalyticsIcon} color="warning" /> */}
                  </InlineStack>
                  <Text variant="headingLg" fontWeight="bold">{stats.averageRecoveryTime}s</Text>
                  <Text variant="bodySm" color="subdued">Average time per product</Text>
                </BlockStack>
              </Card>
            </div>
          </BlockStack>
        </Layout.Section>
        
        {/* Recovery History Table */}
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <Text variant="headingMd" fontWeight="semibold">
                  Recovery History ({recoveryHistory.length})
                </Text>
                <Text variant="bodySm" color="subdued">
                  Last updated: {new Date().toLocaleString()}
                </Text>
              </InlineStack>
              
              {recoveryHistory.length === 0 ? (
                <EmptyState
                  heading="No recovery history found"
                  image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
                >
                  <p>Recovery operations will appear here once you start recovering products.</p>
                </EmptyState>
              ) : (
                <>
                  <DataTable
                    columnContentTypes={['text', 'text', 'text', 'text', 'text', 'text']}
                    headings={tableHeaders}
                    rows={tableRows}
                    selectable={false}
                  />
                  
                  {totalPages > 1 && (
                    <Pagination
                      label={`Page ${currentPage} of ${totalPages}`}
                      hasPrevious={currentPage > 1}
                      onPrevious={() => setCurrentPage(currentPage - 1)}
                      hasNext={currentPage < totalPages}
                      onNext={() => setCurrentPage(currentPage + 1)}
                    />
                  )}
                </>
              )}
            </BlockStack>
          </Card>
        </Layout.Section>
        
        {/* Additional Insights */}
        <Layout.Section secondary>
          <BlockStack gap="400">
            <Card>
              <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">
                  Top Categories Recovered
                </Text>
                
                <BlockStack gap="300">
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">Electronics</Text>
                    <Badge tone="info">5 products</Badge>
                  </InlineStack>
                  
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">Apparel</Text>
                    <Badge tone="info">4 products</Badge>
                  </InlineStack>
                  
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">Sports & Fitness</Text>
                    <Badge tone="info">3 products</Badge>
                  </InlineStack>
                  
                  <InlineStack align="space-between">
                    <Text variant="bodyMd">Food & Beverage</Text>
                    <Badge tone="info">2 products</Badge>
                  </InlineStack>
                </BlockStack>
              </BlockStack>
            </Card>
            
            <Card>
              <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">
                  Recent Activity
                </Text>
                
                <BlockStack gap="300">
                  {recoveryHistory.slice(0, 3).map(record => (
                    <div key={record.id}>
                      <InlineStack align="space-between">
                        <Text variant="bodyMd" fontWeight="semibold">
                          {record.productsCount} product{record.productsCount !== 1 ? 's' : ''} recovered
                        </Text>
                        <Badge 
                          tone={record.status === 'success' ? 'success' : 'critical'}
                          size="small"
                        >
                          {record.status}
                        </Badge>
                      </InlineStack>
                      <Text variant="bodySm" color="subdued">
                        {formatDate(record.date)}
                      </Text>
                    </div>
                  ))}
                </BlockStack>
              </BlockStack>
            </Card>
            
            <Card>
              <BlockStack gap="400">
                <Text variant="headingMd" fontWeight="semibold">
                  Quick Actions
                </Text>
                
                <ButtonGroup fullWidth>
                  <Button
                    icon={RefreshIcon}
                    onClick={handleRefresh}
                    loading={isLoading}
                  >
                    Refresh Data
                  </Button>
                  <Button
                    // icon={AnalyticsIcon}
                    variant="plain"
                    onClick={() => {
                      // Export data functionality
                      console.log('Export data');
                    }}
                  >
                    Export
                  </Button>
                </ButtonGroup>
              </BlockStack>
            </Card>
          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
