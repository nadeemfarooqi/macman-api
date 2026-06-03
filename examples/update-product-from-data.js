/**
 * Example: update product details from your own data (e.g. spreadsheet, CSV, DB).
 * Customize the mapping and data source for your workflow.
 */

const { getProducts, getProduct, updateProduct } = require('../src/woo.js');

// Example: update one product by SKU with new name, description, price
async function updateBySku(sku, updates) {
  const products = await getProducts({ per_page: 100, sku });
  const product = products.find((p) => p.sku === sku);
  if (!product) {
    throw new Error(`Product with SKU "${sku}" not found`);
  }
  return updateProduct(product.id, updates);
}

// Example: batch update names/descriptions from a map of product ID → data
async function batchUpdate(updatesMap) {
  const results = [];
  for (const [id, payload] of Object.entries(updatesMap)) {
    const product = await updateProduct(Number(id), payload);
    results.push(product);
    console.log('Updated:', product.id, product.name);
  }
  return results;
}

async function main() {
  // 1) List some products
  const products = await getProducts({ per_page: 5 });
  console.log('First 5 products:', products.map((p) => ({ id: p.id, name: p.name, sku: p.sku })));

  // 2) Update one product by ID (use a real ID from your store)
  // await updateProduct(123, { name: 'New Name', description: 'New description', regular_price: '49.00' });

  // 3) Or update by SKU
  // await updateBySku('YOUR-SKU', { short_description: 'New short description' });
}

main().catch((e) => {
  console.error(e.response?.data || e.message);
  process.exit(1);
});
