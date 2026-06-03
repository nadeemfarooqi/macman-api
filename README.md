# Macman WooCommerce API

Read and write product details on **macman.ae** (WooCommerce) so you don’t have to copy-paste into the admin.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Credentials**  
   Your store URL and API keys are in `.env` (already set for macman.ae).  
   To regenerate keys: **WooCommerce → Settings → Advanced → REST API → Add key** (Read/Write).  
   **Important:** Never commit `.env`; it’s in `.gitignore`. Use `.env.example` as a template.

## CLI – products

- **List products** (first page, 20 per page):
  ```bash
  npm run products
  ```
  Or: `node src/cli-products.js list [page] [per_page]`

- **Get one product**:
  ```bash
  node src/cli-products.js get <product_id>
  ```

- **Update product** (partial update):
  ```bash
  echo {"name":"New name","regular_price":"99.00"} | node src/cli-products.js update <product_id>
  ```
  Or: `node src/cli-products.js update <product_id> '{"description":"New description"}'`

- **Create product**:
  ```bash
  echo {"name":"New product","type":"simple","regular_price":"49.00"} | node src/cli-products.js create
  ```

## Use in your own scripts

```js
const { getProducts, getProduct, updateProduct, createProduct } = require('./src/woo.js');

// List
const products = await getProducts({ per_page: 100, page: 1 });

// Get one
const product = await getProduct(123);

// Update (only send fields to change)
await updateProduct(123, { name: 'New name', description: '...', regular_price: '59.00' });

// Create
await createProduct({ name: 'Product', type: 'simple', regular_price: '29.00' });
```

See `examples/update-product-from-data.js` for batch updates and updating by SKU.

## Product fields you can read/write

Common fields: `name`, `slug`, `description`, `short_description`, `regular_price`, `sale_price`, `sku`, `manage_stock`, `stock_quantity`, `categories`, `images`, `attributes`, `status` (`draft`/`publish`).  
Full reference: [WooCommerce REST API – Products](https://woocommerce.github.io/woocommerce-rest-api-docs/#products).

## Agent Skill (product copy + SEO)

Reusable rules for MacMan product titles and descriptions:

- **Path:** `.cursor/skills/macman-woocommerce-product/`
- **Install / updates for Claude:** see [skill README](.cursor/skills/macman-woocommerce-product/README.md)
- **Sync after `git pull`:** `powershell -File scripts/sync-skill.ps1`

## Security

- API keys are in `.env` and must stay out of version control.
- If keys are ever exposed, revoke them in WooCommerce and create new ones.
