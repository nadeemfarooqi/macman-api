/**
 * WooCommerce REST API client for macman.ae – read/write products.
 * Credentials from .env (WOO_URL, WOO_CONSUMER_KEY, WOO_CONSUMER_SECRET).
 */

require('dotenv').config();
const WooCommerceRestApi = require('@woocommerce/woocommerce-rest-api').default;

const url = process.env.WOO_URL?.replace(/\/$/, '') || '';
const key = process.env.WOO_CONSUMER_KEY || '';
const secret = process.env.WOO_CONSUMER_SECRET || '';

if (!url || !key || !secret) {
  console.error('Missing .env: set WOO_URL, WOO_CONSUMER_KEY, WOO_CONSUMER_SECRET');
  process.exit(1);
}

const WooCommerce = new WooCommerceRestApi({
  url,
  consumerKey: key,
  consumerSecret: secret,
  version: 'wc/v3',
});

/**
 * List products (paginated).
 * @param {Object} [opts] - { page: 1, per_page: 10, search: '', status: 'publish' }
 * @returns {Promise<Array>} Products
 */
async function getProducts(opts = {}) {
  const { data } = await WooCommerce.get('products', {
    page: opts.page || 1,
    per_page: opts.per_page ?? 100,
    search: opts.search || '',
    status: opts.status || 'publish',
    ...opts,
  });
  return data;
}

/**
 * Get a single product by ID.
 * @param {number} id - Product ID
 * @returns {Promise<Object>} Product
 */
async function getProduct(id) {
  const { data } = await WooCommerce.get(`products/${id}`);
  return data;
}

/**
 * Get a single product by slug (e.g. from product URL path).
 * @param {string} slug - Product slug
 * @returns {Promise<Object|null>} Product or null if not found
 */
async function getProductBySlug(slug) {
  const products = await getProducts({ slug, per_page: 1 });
  return products[0] || null;
}

/**
 * Update a product (partial update – only send fields you want to change).
 * @param {number} id - Product ID
 * @param {Object} payload - e.g. { name, description, regular_price, sale_price, short_description, ... }
 * @returns {Promise<Object>} Updated product
 */
async function updateProduct(id, payload) {
  const { data } = await WooCommerce.put(`products/${id}`, payload);
  return data;
}

/**
 * Create a new product.
 * @param {Object} payload - e.g. { name, type: 'simple', regular_price, description, ... }
 * @returns {Promise<Object>} Created product
 */
async function createProduct(payload) {
  const { data } = await WooCommerce.post('products', {
    ...payload,
    type: payload.type || 'simple',
  });
  return data;
}

/**
 * Delete a product (move to trash).
 * @param {number} id - Product ID
 * @param {boolean} [force=false] - true = permanent delete
 * @returns {Promise<Object>}
 */
async function deleteProduct(id, force = false) {
  const { data } = await WooCommerce.delete(`products/${id}`, { force: !!force });
  return data;
}

/**
 * List orders (paginated, newest first by default).
 * @param {Object} [opts] - { page: 1, per_page: 10, status, orderby: 'date', order: 'desc' }
 * @returns {Promise<{ orders: Array, total: number|null, totalPages: number|null }>}
 */
async function getOrders(opts = {}) {
  const { data, headers } = await WooCommerce.get('orders', {
    page: opts.page || 1,
    per_page: opts.per_page ?? 10,
    orderby: opts.orderby || 'date',
    order: opts.order || 'desc',
    ...opts,
  });
  return {
    orders: data,
    total: headers['x-wp-total'] ? parseInt(headers['x-wp-total'], 10) : null,
    totalPages: headers['x-wp-totalpages'] ? parseInt(headers['x-wp-totalpages'], 10) : null,
  };
}

/**
 * Get a single order by ID.
 * @param {number} id - Order ID
 * @returns {Promise<Object>} Order
 */
async function getOrder(id) {
  const { data } = await WooCommerce.get(`orders/${id}`);
  return data;
}

/**
 * Get the most recent order.
 * @param {Object} [opts] - Passed to getOrders (e.g. status filter)
 * @returns {Promise<Object|null>} Latest order or null
 */
async function getLatestOrder(opts = {}) {
  const { orders } = await getOrders({ per_page: 1, ...opts });
  return orders[0] || null;
}

module.exports = {
  WooCommerce,
  getProducts,
  getProduct,
  getProductBySlug,
  updateProduct,
  createProduct,
  deleteProduct,
  getOrders,
  getOrder,
  getLatestOrder,
};
