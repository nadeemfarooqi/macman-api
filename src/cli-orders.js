#!/usr/bin/env node
/**
 * CLI to read WooCommerce orders.
 * Usage:
 *   node src/cli-orders.js              → latest order (summary)
 *   node src/cli-orders.js list [page] [per_page]  → list orders
 *   node src/cli-orders.js get <id>     → get one order
 *   node src/cli-orders.js latest       → latest order (full JSON)
 */

const { getOrders, getOrder, getLatestOrder } = require('./woo.js');

const cmd = process.argv[2];
const idArg = process.argv[3];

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

async function main() {
  try {
    if (!cmd || cmd === 'latest') {
      const full = cmd === 'latest';
      const order = await getLatestOrder();
      if (!order) {
        console.log(JSON.stringify({ message: 'No orders found' }, null, 2));
        return;
      }
      console.log(JSON.stringify(full ? order : summarizeOrder(order), null, 2));
      return;
    }

    if (cmd === 'list') {
      const page = parseInt(process.argv[3], 10) || 1;
      const perPage = parseInt(process.argv[4], 10) || 10;
      const { orders, total, totalPages } = await getOrders({ page, per_page: perPage });
      console.log(JSON.stringify({
        page,
        per_page: perPage,
        total,
        total_pages: totalPages,
        orders: orders.map(summarizeOrder),
      }, null, 2));
      return;
    }

    if (cmd === 'get') {
      const id = parseInt(idArg, 10);
      if (!id) {
        console.error('Usage: node src/cli-orders.js get <order_id>');
        process.exit(1);
      }
      const order = await getOrder(id);
      console.log(JSON.stringify(order, null, 2));
      return;
    }

    console.error('Unknown command. Use: latest | list [page] [per_page] | get <id>');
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
