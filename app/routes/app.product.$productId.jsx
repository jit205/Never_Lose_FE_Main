import { json } from "@remix-run/node";
import { useLoaderData, Link as RemixLink } from "@remix-run/react";
import {
  Page,
  Card,
  BlockStack,
  Text,
  Badge,
  InlineStack,
  Button,
  Layout,
  Thumbnail,
  Divider,
  DataTable,
  Box,
  List,
  Link,
  Icon,
} from "@shopify/polaris";
import { TitleBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";

export const loader = async ({ request, params }) => {
  const { session } = await authenticate.admin(request);
  const storeId = session?.shop || "";
  const productId = Number(params.productId);

  let productDetail = null;
  try {
    const url = `http://localhost:8078/product?storeId=${encodeURIComponent(storeId)}&productId=${productId}`;
    const resp = await fetch(url);
    if (resp.ok) {
      productDetail = await resp.json();
    }
  } catch (e) {
    // ignore
  }

  return json({ storeId, productId, productDetail });
};

function formatDate(dateString) {
  if (!dateString) return "-";
  try {
    return new Date(dateString).toLocaleString();
  } catch {
    return String(dateString);
  }
}

function normalizeImageUrls(prod) {
  const urls = [];
  const pushIfUrl = (val) => {
    const url = typeof val === 'string' ? val : (val?.src || val?.url || val?.originalSrc || val?.original_source || val?.preview_image?.src);
    if (url) urls.push(url);
  };
  // Featured image
  if (prod?.image) pushIfUrl(prod.image);
  // Images array
  if (Array.isArray(prod?.images)) {
    for (const img of prod.images) pushIfUrl(img);
  }
  // Media array (video/image)
  if (Array.isArray(prod?.media)) {
    for (const m of prod.media) pushIfUrl(m);
  }
  // Deduplicate
  return Array.from(new Set(urls));
}

export default function ProductDetails() {
  const { productDetail, productId } = useLoaderData();
  const prod = productDetail?.product || {};
  const isDeleted = Boolean(productDetail?.isDeleted);
  const imageUrls = normalizeImageUrls(prod);
  const variants = Array.isArray(prod.variants) ? prod.variants : [];
  const tags = (prod.tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const categoryName = prod?.category?.full_name || prod?.category?.name || "Uncategorized";

  const totalInventory = variants.reduce(
    (sum, v) => sum + (Number(v?.inventory_quantity || 0) || 0),
    0
  );
  const prices = variants
    .map((v) => Number(v?.price ?? 0))
    .filter((n) => !Number.isNaN(n));
  const minPrice = prices.length ? Math.min(...prices) : undefined;
  const maxPrice = prices.length ? Math.max(...prices) : undefined;

  const variantRows = variants.map((v) => [
    v.title || "-",
    v.sku || "-",
    v.price ? `$${v.price}` : "-",
    String(v.inventory_quantity ?? 0),
    v.admin_graphql_api_id || v.id || "-",
  ]);

  return (
    <Page
      title={prod.title || `Product ${productId}`}
      backAction={{ url: "/app" }}
      subtitle={prod.handle ? `@${prod.handle}` : undefined}
      primaryAction={isDeleted ? { content: 'Deleted', disabled: true } : undefined}
    >
      <TitleBar title="Product Details" />
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between">
                <InlineStack gap="200">
                  <Badge tone={isDeleted ? 'critical' : 'success'}>
                    {isDeleted ? 'Deleted' : (prod.status || 'Active')}
                  </Badge>
                  <Badge>{prod.published_scope || 'global'}</Badge>
                </InlineStack>
                <Text variant="bodySm" color="subdued">
                  ID: {prod.id} · GraphQL: {prod.admin_graphql_api_id}
                </Text>
              </InlineStack>

              <Divider />

              <InlineStack align="start" gap="400">
                {imageUrls.length > 0 ? (
                  <InlineStack gap="200">
                    {imageUrls.slice(0, 6).map((src, idx) => (
                      <Thumbnail key={idx} size="large" alt={prod.title || 'Image'} source={src} />
                    ))}
                  </InlineStack>
                ) : (
                  <Box background="bg-fill-tertiary" padding="400" borderRadius="300">
                    <Text variant="bodySm" color="subdued">No media</Text>
                  </Box>
                )}
              </InlineStack>

              <Divider />

              <BlockStack gap="200">
                <Text variant="headingMd" fontWeight="semibold">Overview</Text>
                <InlineStack align="space-between">
                  <Text variant="bodySm" color="subdued">Created</Text>
                  <Text variant="bodySm">{formatDate(prod.created_at)}</Text>
                </InlineStack>
                <InlineStack align="space-between">
                  <Text variant="bodySm" color="subdued">Updated</Text>
                  <Text variant="bodySm">{formatDate(prod.updated_at)}</Text>
                </InlineStack>
                <InlineStack align="space-between">
                  <Text variant="bodySm" color="subdued">Vendor</Text>
                  <Text variant="bodySm">{prod.vendor || '-'}</Text>
                </InlineStack>
                <InlineStack align="space-between">
                  <Text variant="bodySm" color="subdued">Type</Text>
                  <Text variant="bodySm">{prod.product_type || '-'}</Text>
                </InlineStack>
                <InlineStack align="space-between">
                  <Text variant="bodySm" color="subdued">Category</Text>
                  <Text variant="bodySm">{categoryName}</Text>
                </InlineStack>
              </BlockStack>
            </BlockStack>
          </Card>

          <Card>
            <BlockStack gap="300">
              <Text variant="headingMd" fontWeight="semibold">Description</Text>
              {prod.body_html ? (
                <div dangerouslySetInnerHTML={{ __html: prod.body_html }} />
              ) : (
                <Text variant="bodySm" color="subdued">No description</Text>
              )}
            </BlockStack>
          </Card>

          <Card>
            <BlockStack gap="300">
              <InlineStack align="space-between">
                <Text variant="headingMd" fontWeight="semibold">Variants</Text>
                <Text variant="bodySm" color="subdued">
                  {prices.length ? `Price range: $${minPrice}${maxPrice !== minPrice ? ` - $${maxPrice}` : ''}` : 'No price'} · Total inventory: {totalInventory}
                </Text>
              </InlineStack>
              <DataTable
                columnContentTypes={["text", "text", "text", "numeric", "text"]}
                headings={["Title", "SKU", "Price", "Inventory", "ID"]}
                rows={variantRows}
              />
            </BlockStack>
          </Card>
        </Layout.Section>

        <Layout.Section secondary>
          <Card>
            <BlockStack gap="300">
              <Text variant="headingMd" fontWeight="semibold">Organization</Text>
              <InlineStack align="space-between">
                <Text variant="bodySm">Status</Text>
                <Badge tone={isDeleted ? 'critical' : 'success'}>{isDeleted ? 'Deleted' : (prod.status || 'Active')}</Badge>
              </InlineStack>
              <InlineStack align="space-between">
                <Text variant="bodySm">Published scope</Text>
                <Text variant="bodySm">{prod.published_scope || 'global'}</Text>
              </InlineStack>
              <InlineStack align="space-between">
                <Text variant="bodySm">Vendor</Text>
                <Text variant="bodySm">{prod.vendor || '-'}</Text>
              </InlineStack>
              <InlineStack align="space-between">
                <Text variant="bodySm">Type</Text>
                <Text variant="bodySm">{prod.product_type || '-'}</Text>
              </InlineStack>
            </BlockStack>
          </Card>

          <Card>
            <BlockStack gap="300">
              <Text variant="headingMd" fontWeight="semibold">Tags</Text>
              {tags.length ? (
                <InlineStack gap="200" wrap>
                  {tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </InlineStack>
              ) : (
                <Text variant="bodySm" color="subdued">No tags</Text>
              )}
            </BlockStack>
          </Card>

          <Card>
            <BlockStack gap="300">
              <Text variant="headingMd" fontWeight="semibold">Pricing & Inventory</Text>
              <InlineStack align="space-between">
                <Text variant="bodySm">Price</Text>
                <Text variant="bodySm">{prices.length ? (maxPrice !== minPrice ? `$${minPrice} - $${maxPrice}` : `$${minPrice}`) : '-'}</Text>
              </InlineStack>
              <InlineStack align="space-between">
                <Text variant="bodySm">Total inventory</Text>
                <Text variant="bodySm">{totalInventory}</Text>
              </InlineStack>
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
} 