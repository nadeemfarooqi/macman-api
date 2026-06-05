/**
 * Update product 3317 to match MacMan display assembly template + add Silver variation.
 */
const { updateProduct, WooCommerce } = require('../src/woo.js');
const content = require('../content-a1502-screen-silver.json');

async function main() {
  const productId = 3317;

  await updateProduct(productId, content);
  console.log('Updated parent product', productId);

  const { data: existing } = await WooCommerce.get(`products/${productId}/variations`);

  const variationPayload = {
    regular_price: '450',
    manage_stock: true,
    stock_quantity: 1,
    stock_status: 'instock',
    status: 'publish',
    attributes: [{ id: 2, name: 'Color', option: 'Silver' }],
  };

  if (existing.length > 0) {
    const vid = existing[0].id;
    await WooCommerce.put(`products/${productId}/variations/${vid}`, variationPayload);
    console.log('Updated variation', vid);
  } else {
    const { data: created } = await WooCommerce.post(`products/${productId}/variations`, variationPayload);
    console.log('Created variation', created.id);
  }

  const { data: p } = await WooCommerce.get(`products/${productId}`);
  console.log(JSON.stringify({
    id: p.id,
    name: p.name,
    type: p.type,
    permalink: p.permalink,
    price: p.price,
    attributes: p.attributes?.map((a) => ({ name: a.name, options: a.options })),
  }, null, 2));
}

main().catch((e) => {
  console.error(e.response?.data || e.message);
  process.exit(1);
});
