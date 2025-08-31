import { useEffect, useState, useRef } from "react";
import { json } from "@remix-run/node";
import { useFetcher, useLoaderData } from "@remix-run/react";
import {
  Page,
  Layout,
  Text,
  Card,
  Button,
  BlockStack,
  Box,
  List,
  Link,
  InlineStack,
  Checkbox,
  Modal,
  Badge,
  EmptyState,
  Spinner,
  Banner,
  DataTable,
  Pagination,
  TextField,
  Icon,
  ButtonGroup,
} from "@shopify/polaris";
import { TitleBar, useAppBridge } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";
import { SearchIcon, RefreshIcon, CheckIcon } from "@shopify/polaris-icons";
 
 
 export const loader = async ({ request }) => {
   const { session } = await authenticate.admin(request);
 
   const url = new URL(request.url);
   const page = parseInt(url.searchParams.get("page") || "1", 10);
   const limit = parseInt(url.searchParams.get("limit") || "10", 10);
 
   const storeId = session?.shop || "";
   const apiUrl = `http://localhost:8078/deleted-products?storeId=${encodeURIComponent(
     storeId
   )}&page=${page}&limit=${limit}`;
 
   let products = [];
   try {
     const resp = await fetch(apiUrl);
     if (resp.ok) {
       const data = await resp.json();
       // Map backend response to UI shape expected by the table
       products = (Array.isArray(data) ? data : []).map((item) => {
         const p = item?.product_data || {};
         const variants = Array.isArray(p.variants) ? p.variants : [];
         const price = variants[0]?.price ?? "0.00";
         const inventory = variants.reduce(
           (sum, v) => sum + (Number(v?.inventory_quantity || 0) || 0),
           0
         );
         return {
           id: p.admin_graphql_api_id || (p.id ? `gid://shopify/Product/${p.id}` : String(p.id || "")),
           numericId: p.id || Number(String(p.admin_graphql_api_id || "").match(/(\d+)$/)?.[1] || 0),
           title: p.title || "",
           handle: p.handle || "",
           deletedAt: item?.deleted_at || "",
           originalPrice: String(price),
           category: p?.category?.name || "Uncategorized",
           inventory,
         };
       });
     }
   } catch (e) {
     // Swallow errors to avoid breaking the page; UI can show empty state
   }
 
   const hasNext = products.length === limit;
   return { products, page, limit, hasNext };
 };
 
 export const action = async ({ request }) => {
   const { session } = await authenticate.admin(request);
   
   const formData = await request.formData();
   const action = formData.get("action");
   
   if (action === "recover") {
     const rawIds = JSON.parse(formData.get("productIds") || "[]");
     const storeId = session?.shop || "";
     let successCount = 0;
     for (const rawId of rawIds) {
       const numericId = typeof rawId === 'number' ? rawId : Number(String(rawId).match(/(\d+)$/)?.[1] || 0);
       if (!numericId) continue;
       try {
         const response = await fetch('http://localhost:8078/create-product-from-db', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({ storeId, productId: numericId }),
         });
         if (response.ok) {
           successCount++;
         }
       } catch (error) {
         // continue to next id
       }
     }
     if (successCount > 0) {
       return json({ success: true, message: `${successCount} product${successCount !== 1 ? 's' : ''} recovered successfully!` });
     } else {
       return json({ success: false, message: 'Failed to recover products' });
     }
   }
   
   return null;
 };
 
 export default function Index() {
   const fetcher = useFetcher();
   const shopify = useAppBridge();
   const { products: loaderProducts, page: loaderPage, limit: loaderLimit, hasNext: loaderHasNext } = useLoaderData();
   
   const [deletedProducts, setDeletedProducts] = useState([]);
   const [selectedProducts, setSelectedProducts] = useState(new Set());
   const [showRecoveryModal, setShowRecoveryModal] = useState(false);
   const [searchTerm, setSearchTerm] = useState("");
   const [currentPage, setCurrentPage] = useState(1);
   const [isLoading, setIsLoading] = useState(false);
   const [recoveryStatus, setRecoveryStatus] = useState(null);
   const pendingRecoveryIds = useRef(new Set());
   
   const itemsPerPage = loaderLimit || 10;
 
   // Sync loader data into local state when it changes
   useEffect(() => {
     setDeletedProducts(Array.isArray(loaderProducts) ? loaderProducts : []);
     setCurrentPage(loaderPage || 1);
   }, [loaderProducts, loaderPage]);
  
   // React to recover action finishing
   useEffect(() => {
     if (fetcher.state === 'idle' && fetcher.data && typeof fetcher.data.success === 'boolean') {
       setIsLoading(false);
       setShowRecoveryModal(false);
       setRecoveryStatus({ success: fetcher.data.success, message: fetcher.data.message });
       if (fetcher.data.success) {
         const idsToRemove = pendingRecoveryIds.current;
         setDeletedProducts(prev => prev.filter(p => !idsToRemove.has(p.id)));
         setSelectedProducts(new Set());
         pendingRecoveryIds.current = new Set();
       }
     }
   }, [fetcher.state, fetcher.data]);
   
   // Filter products based on search term
   const filteredProducts = deletedProducts.filter(product =>
     product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     product.category.toLowerCase().includes(searchTerm.toLowerCase())
   );
   
   // Server-driven pagination: render the current page only (no client slicing)
   const paginatedProducts = filteredProducts;
   
   // Handle product selection
   const handleProductSelect = (productId, checked) => {
     const newSelected = new Set(selectedProducts);
     if (checked) {
       newSelected.add(productId);
     } else {
       newSelected.delete(productId);
     }
     setSelectedProducts(newSelected);
   };
   
   // Handle select all (current page)
   const handleSelectAll = (checked) => {
     if (checked) {
       setSelectedProducts(new Set(paginatedProducts.map(p => p.id)));
     } else {
       setSelectedProducts(new Set());
     }
   };
   
   // Handle recovery
   const handleRecovery = async () => {
     setIsLoading(true);
     setRecoveryStatus(null);
     pendingRecoveryIds.current = new Set(selectedProducts);
     
     const formData = new FormData();
     formData.append("action", "recover");
     formData.append("productIds", JSON.stringify(Array.from(selectedProducts)));
     
     fetcher.submit(formData, { method: "post" });
   };
   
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
     '',
     'Product Name',
     'Category',
     'Price',
     'Inventory',
     'Deleted On',
     'Actions'
   ];
   
   // Table rows
   const tableRows = paginatedProducts.map(product => [
     <Checkbox
       key={`select-${product.id}`}
       checked={selectedProducts.has(product.id)}
       onChange={(checked) => handleProductSelect(product.id, checked)}
       label=""
     />,
     <div key={`title-${product.id}`}>
       <Text variant="bodyMd" fontWeight="semibold">
         <Link url={`/app/product/${product.numericId || ''}`}>{product.title}</Link>
       </Text>
       <Text variant="bodySm" color="subdued">@{product.handle}</Text>
     </div>,
     <Badge key={`category-${product.id}`} tone="info">{product.category}</Badge>,
     <Text key={`price-${product.id}`} variant="bodyMd">${product.originalPrice}</Text>,
     <Text key={`inventory-${product.id}`} variant="bodyMd">{product.inventory}</Text>,
     <Text key={`deletedAt-${product.id}`} variant="bodySm" color="subdued">
       {formatDate(product.deletedAt)}
     </Text>,
     <Button
       key={`actions-${product.id}`}
       size="slim"
       icon={RefreshIcon}
       onClick={() => {
         setSelectedProducts(new Set([product.id]));
         setShowRecoveryModal(true);
       }}
     >
       Recover
     </Button>
   ]);
   
   const allSelected = paginatedProducts.length > 0 && 
     paginatedProducts.every(p => selectedProducts.has(p.id));
   const someSelected = selectedProducts.size > 0 && !allSelected;
   
   return (
     <Page
       title="Product Recovery"
       subtitle="Recover deleted products and restore them to your store"
       primaryAction={{
         content: 'Recover Selected',
         icon: RefreshIcon,
         disabled: selectedProducts.size === 0,
         onClick: () => setShowRecoveryModal(true),
       }}
       secondaryActions={[
         {
           content: 'Refresh',
           icon: RefreshIcon,
           onClick: () => {
             // Trigger a reload by updating the URL with the same params
             const params = new URLSearchParams({ page: String(currentPage), limit: String(itemsPerPage) });
             window.location.search = params.toString();
           },
         },
       ]}
     >
       <TitleBar title="Product Recovery" />
       
       {recoveryStatus && (
         <Banner
           tone={recoveryStatus.success ? "success" : "critical"}
           onDismiss={() => setRecoveryStatus(null)}
         >
           {recoveryStatus.message}
         </Banner>
       )}
       
       <Layout>
         <Layout.Section>
           <Card>
             <BlockStack gap="400">
               <InlineStack align="space-between">
                 <Text variant="headingMd" fontWeight="semibold">
                   Deleted Products ({filteredProducts.length})
                 </Text>
                 <Text variant="bodySm" color="subdued">
                   Last updated: {new Date().toLocaleString()}
                 </Text>
               </InlineStack>
               
               <TextField
                 placeholder="Search products by name or category..."
                 value={searchTerm}
                 onChange={setSearchTerm}
                 prefix={<Icon source={SearchIcon} color="base" />}
                 clearButton
                 onClearButtonClick={() => setSearchTerm("")}
               />
               
               {filteredProducts.length === 0 ? (
                 <EmptyState
                   heading="No deleted products found"
                   image="https://cdn.shopify.com/s/files/1/0262/4071/2726/files/emptystate-files.png"
                 >
                   <p>There are no deleted products matching your search criteria.</p>
                 </EmptyState>
               ) : (
                 <>
                   <DataTable
                     columnContentTypes={['text', 'text', 'text', 'text', 'text', 'text', 'text']}
                     headings={tableHeaders}
                     rows={tableRows}
                     selectable={false}
                   />
                   
                   <Pagination
                     label={`Page ${currentPage}`}
                     hasPrevious={currentPage > 1}
                     onPrevious={() => {
                       const prev = Math.max(1, currentPage - 1);
                       const params = new URLSearchParams({ page: String(prev), limit: String(itemsPerPage) });
                       window.location.search = params.toString();
                     }}
                     hasNext={Boolean(loaderHasNext)}
                     onNext={() => {
                       const next = currentPage + 1;
                       const params = new URLSearchParams({ page: String(next), limit: String(itemsPerPage) });
                       window.location.search = params.toString();
                     }}
                   />
                 </>
               )}
             </BlockStack>
           </Card>
         </Layout.Section>
         
         <Layout.Section secondary>
           <Card>
             <BlockStack gap="400">
               <Text variant="headingMd" fontWeight="semibold">
                 Recovery Summary
               </Text>
               
               <BlockStack gap="300">
                 <InlineStack align="space-between">
                   <Text variant="bodyMd">Total Deleted Products:</Text>
                   <Badge tone="info">{filteredProducts.length}</Badge>
                 </InlineStack>
                 
                 <InlineStack align="space-between">
                   <Text variant="bodyMd">Selected for Recovery:</Text>
                   <Badge tone="success">{selectedProducts.size}</Badge>
                 </InlineStack>
                 
                 <InlineStack align="space-between">
                   <Text variant="bodyMd">Recovery Progress:</Text>
                   <Text variant="bodyMd" color="subdued">
                     {selectedProducts.size > 0 ? 'Ready to recover' : 'No products selected'}
                   </Text>
                 </InlineStack>
               </BlockStack>
               
               {selectedProducts.size > 0 && (
                 <Button
                   fullWidth
                   variant="primary"
                   icon={RefreshIcon}
                   onClick={() => setShowRecoveryModal(true)}
                 >
                   Recover {selectedProducts.size} Product{selectedProducts.size !== 1 ? 's' : ''}
                 </Button>
               )}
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
                   onClick={() => {
                     const params = new URLSearchParams({ page: String(currentPage), limit: String(itemsPerPage) });
                     window.location.search = params.toString();
                   }}
                 >
                   Refresh List
                 </Button>
                 <Button
                   // icon={CancelIcon}
                   variant="plain"
                   tone="critical"
                   onClick={() => {
                     setRecoveryStatus({ success: false, message: 'Bulk delete not implemented yet' });
                   }}
                 >
                   Bulk Delete
                 </Button>
               </ButtonGroup>
             </BlockStack>
           </Card>
         </Layout.Section>
       </Layout>
       
       {/* Recovery Confirmation Modal */}
       <Modal
         open={showRecoveryModal}
         onClose={() => setShowRecoveryModal(false)}
         title="Confirm Product Recovery"
         primaryAction={{
           content: isLoading ? 'Recovering...' : `Recover ${selectedProducts.size} Product${selectedProducts.size !== 1 ? 's' : ''}`,
           onAction: handleRecovery,
           disabled: isLoading,
           loading: isLoading,
         }}
         secondaryActions={[
           {
             content: 'Cancel',
             onAction: () => setShowRecoveryModal(false),
           },
         ]}
       >
         <Modal.Section>
           <BlockStack gap="400">
             <Text variant="bodyMd">
               Are you sure you want to recover {selectedProducts.size} deleted product{selectedProducts.size !== 1 ? 's' : ''}?
             </Text>
             
             <Text variant="bodyMd" color="subdued">
               This action will restore the selected products to your store with their original settings, 
               inventory, and pricing. The products will be set to "Draft" status initially.
             </Text>
             
             {selectedProducts.size > 0 && (
               <Card>
                 <BlockStack gap="300">
                   <Text variant="bodyMd" fontWeight="semibold">
                     Products to be recovered:
                   </Text>
                   <List type="bullet">
                     {Array.from(selectedProducts).map(productId => {
                       const product = deletedProducts.find(p => p.id === productId);
                       return (
                         <List.Item key={productId}>
                           <Text variant="bodyMd">{product?.title}</Text>
                         </List.Item>
                       );
                     })}
                   </List>
                 </BlockStack>
               </Card>
             )}
             
             <Banner tone="info">
               <Text variant="bodySm">
                 <strong>Note:</strong> Recovery may take a few moments. Please do not close this window during the process.
               </Text>
             </Banner>
           </BlockStack>
         </Modal.Section>
       </Modal>
     </Page>
   );
 }
