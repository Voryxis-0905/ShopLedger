const assert = require('node:assert/strict');
const test = require('node:test');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  {
    name: 'FIXED BEHAVIOUR: #1001 invoice uses checkout HSN slabs and totals',
    order: {
      items: [
        { name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', price: 140, qty: 2 },
        { name: 'Unpolished Toor Dal 1kg', sku: 'GRN-002', hsn: '0713', price: 165, qty: 2 }
      ],
      coupon: ''
    },
    expected: { subtotal: 610, discount: 0, tax: 66.9, cgst: 33.45, sgst: 33.45, total: 676.9, gstPercents: [18, 5] },
    checkout: { subtotal: 610, discount: 0, tax: 66.9, total: 676.9 }
  },
  {
    name: 'FIXED BEHAVIOUR: #1002 invoice uses checkout discount and HSN slabs',
    order: {
      items: [
        { name: 'Indrayani Basmati Rice 5kg', sku: 'GRN-001', hsn: '1006', price: 640, qty: 1 },
        { name: 'Cold-Pressed Sunflower Oil 1L', sku: 'OIL-001', hsn: '1512', price: 190, qty: 2 }
      ],
      coupon: 'SAVE10'
    },
    expected: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9, gstPercents: [5, 5] },
    checkout: { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9 }
  },
  {
    name: 'FIXED BEHAVIOUR: #1004 invoice applies SAVE10 cap before tax',
    order: {
      items: [
        { name: 'Cold-Pressed Groundnut Oil 5L', sku: 'OIL-002', hsn: '1508', price: 1120, qty: 2 }
      ],
      coupon: 'SAVE10'
    },
    expected: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5, gstPercents: [5] },
    checkout: { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 }
  },
  {
    name: 'CURRENT BEHAVIOUR: #1008 all-18% invoice and checkout totals match',
    order: {
      items: [
        { name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', price: 140, qty: 1 },
        { name: 'Kokum Sherbet Concentrate 750ml', sku: 'BEV-003', hsn: '2106', price: 180, qty: 2 }
      ],
      coupon: ''
    },
    expected: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590, gstPercents: [18, 18] },
    checkout: { subtotal: 500, discount: 0, tax: 90, total: 590 }
  }
];

for (const scenario of cases) {
  test(scenario.name, () => {
    const checkout = pricing.computeTotals(scenario.order.items, scenario.order.coupon);
    const result = invoice.computeInvoiceFigures(scenario.order);

    assert.deepEqual(
      { subtotal: result.subtotal, discount: result.discount, tax: result.tax, cgst: result.cgst, sgst: result.sgst, total: result.total, gstPercents: result.rows.map(row => row.gstPercent) },
      scenario.expected
    );
    assert.deepEqual(
      { subtotal: checkout.subtotal, discount: checkout.discount, tax: checkout.tax, total: checkout.total },
      scenario.checkout
    );
  });
}


test('invoice figures match checkout totals, HSN slabs, and capped pre-tax discounts', () => {
  for (const scenario of cases) {
    const checkout = pricing.computeTotals(scenario.order.items, scenario.order.coupon);
    const result = invoice.computeInvoiceFigures(scenario.order);

    assert.deepEqual(
      { subtotal: result.subtotal, discount: result.discount, tax: result.tax, cgst: result.cgst, sgst: result.sgst, total: result.total },
      { subtotal: checkout.subtotal, discount: checkout.discount, tax: checkout.tax, cgst: checkout.cgst, sgst: checkout.sgst, total: checkout.total }
    );
    assert.deepEqual(
      result.rows.map(row => ({ gstPercent: row.gstPercent, lineTax: row.lineTax })),
      checkout.lines.map(line => ({ gstPercent: line.gstPercent, lineTax: line.tax }))
    );
  }
});


