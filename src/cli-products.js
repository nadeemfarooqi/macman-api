#!/usr/bin/env node
/**
 * CLI to read/write WooCommerce products.
 * Usage:
 *   node src/cli-products.js              → list first page of products
 *   node src/cli-products.js get <id>     → get one product
 *   node src/cli-products.js update <id>  → update product (reads JSON from stdin or --data)
 *   node src/cli-products.js create       → create product (reads JSON from stdin or --data)
 */

const { getProducts, getProduct, getProductBySlug, updateProduct, createProduct } = require('./woo.js');

const cmd = process.argv[2];
const idArg = process.argv[3];
const dataArg = process.argv[4]; // optional inline JSON

function readStdin() {
  return new Promise((resolve) => {
    if (process.stdin.isTTY) {
      resolve('');
      return;
    }
    let buf = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { buf += chunk; });
    process.stdin.on('end', () => resolve(buf.trim()));
  });
}

async function main() {
  try {
    if (!cmd || cmd === 'list') {
      const page = parseInt(process.argv[3], 10) || 1;
      const perPage = parseInt(process.argv[4], 10) || 20;
      const products = await getProducts({ page, per_page: perPage });
      console.log(JSON.stringify(products, null, 2));
      return;
    }

    if (cmd === 'get') {
      const id = parseInt(idArg, 10);
      if (!id) {
        console.error('Usage: node src/cli-products.js get <product_id>');
        process.exit(1);
      }
      const product = await getProduct(id);
      console.log(JSON.stringify(product, null, 2));
      return;
    }

    if (cmd === 'get-by-slug' || cmd === 'slug') {
      const slug = idArg || process.argv[3];
      if (!slug) {
        console.error('Usage: node src/cli-products.js get-by-slug <slug>');
        process.exit(1);
      }
      const product = await getProductBySlug(slug);
      if (!product) {
        console.error('Product not found for slug:', slug);
        process.exit(1);
      }
      console.log(JSON.stringify(product, null, 2));
      return;
    }

    if (cmd === 'update') {
      const id = parseInt(idArg, 10);
      if (!id) {
        console.error('Usage: node src/cli-products.js update <product_id> [JSON or stdin]');
        process.exit(1);
      }
      let raw = dataArg || await readStdin();
      if (!raw) {
        console.error('Provide JSON via: echo \'{"name":"New Name"}\' | node ... update ' + id + '  OR  node ... update ' + id + ' \'{"name":"New Name"}\'');
        process.exit(1);
      }
      const payload = JSON.parse(raw);
      const product = await updateProduct(id, payload);
      console.log(JSON.stringify(product, null, 2));
      return;
    }

    if (cmd === 'create') {
      let raw = dataArg || await readStdin();
      if (!raw) {
        console.error('Provide JSON via: echo \'{"name":"Product","regular_price":"99.00"}\' | node ... create  OR  node ... create \'{"name":"..."}\'');
        process.exit(1);
      }
      const payload = JSON.parse(raw);
      const product = await createProduct(payload);
      console.log(JSON.stringify(product, null, 2));
      return;
    }

    console.error('Unknown command. Use: list | get <id> | get-by-slug <slug> | update <id> [json] | create [json]');
    process.exit(1);
  } catch (err) {
    const msg = err.response?.data?.message || err.message;
    const code = err.response?.data?.code || err.code;
    console.error(code ? `[${code}] ${msg}` : msg);
    if (err.response?.data) console.error(JSON.stringify(err.response.data, null, 2));
    process.exit(1);
  }
}

main();
