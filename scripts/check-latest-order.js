#!/usr/bin/env node
/**
 * Hourly automation: fetch latest MacMan order and report if it changed.
 * Requires WOO_URL, WOO_CONSUMER_KEY, WOO_CONSUMER_SECRET in .env or environment.
 */

const fs = require('fs');
const path = require('path');
const { getLatestOrder, getOrders } = require('../src/woo.js');

const STATE_FILE = path.join(__dirname, '..', 'latest-10-orders.json');
const SNAPSHOT_COUNT = 10;

function summarizeOrder(order) {
  const items = (order.line_items || [])
    .map((item) => `${item.quantity}x ${item.name}`)
    .join(', ');
  const customer = [order.billing?.first_name, order.billing?.last_name]
    .filter(Boolean)
    .join(' ');
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    date_created: order.date_created,
    total: `${order.currency || 'AED'} ${order.total}`,
    payment_method: order.payment_method_title || order.payment_method,
    customer: customer || order.billing?.email || '—',
    email: order.billing?.email,
    phone: order.billing?.phone,
    items: items || '—',
  };
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch {
    return { last_order_id: null, checked_at: null, orders: [] };
  }
}

function writeState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

async function main() {
  const previous = readState();
  const latest = await getLatestOrder();

  if (!latest) {
    console.log('No orders found on macman.ae.');
    return;
  }

  const summary = summarizeOrder(latest);
  const isNew = previous.last_order_id !== null && latest.id !== previous.last_order_id;

  const { orders } = await getOrders({ per_page: SNAPSHOT_COUNT });
  const state = {
    last_order_id: latest.id,
    checked_at: new Date().toISOString(),
    orders: orders.map(summarizeOrder),
  };
  writeState(state);

  console.log('=== MacMan Latest Order ===');
  console.log(`Order #${summary.number} (ID ${summary.id})`);
  console.log(`Status: ${summary.status}`);
  console.log(`Date: ${summary.date_created}`);
  console.log(`Total: ${summary.total}`);
  console.log(`Customer: ${summary.customer}`);
  if (summary.email) console.log(`Email: ${summary.email}`);
  if (summary.phone) console.log(`Phone: ${summary.phone}`);
  console.log(`Payment: ${summary.payment_method || '—'}`);
  console.log(`Items: ${summary.items}`);

  if (previous.last_order_id === null) {
    console.log('\nFirst check — baseline saved.');
  } else if (isNew) {
    console.log(`\n*** NEW ORDER since last check (was #${previous.last_order_id}) ***`);
  } else {
    console.log('\nNo new orders since last check.');
  }
}

main().catch((err) => {
  const msg = err.response?.data?.message || err.message;
  const code = err.response?.data?.code || err.code;
  console.error(code ? `[${code}] ${msg}` : msg);
  process.exit(1);
});
