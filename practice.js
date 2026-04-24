// Imports from: ../Questions/Q2/Q2.js
// Used by: index.js
const {
  baseProduct,
  createInventoryProduct,
  describeBasicProduct,
  calculateTotalValue
} = require("../Questions/Q2/Q2");

// Reuse the product exported from Questions/Q2 so both folders work with the same data.
const shop = [
  createInventoryProduct(baseProduct, { quantity: 20, minStockLevel: 10 }),
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 6, minStockLevel: 5 },
  { name: "Fanta", category: "Beverages", price: 600, quantity: 0, minStockLevel: 10 }
];

console.log("=== LINKED INVENTORY FROM Q2 TO THURSDAY PRACTICE ===");
console.log(describeBasicProduct(baseProduct));
console.log(`Shared product total value: ${calculateTotalValue(baseProduct.price, 20)} RWF`);

// 1. Print the name of the first product.
console.log(shop[0].name);

// 2. Print the price of the last product using .length.
console.log(shop[shop.length - 1].price);

// 3. Update the quantity of the second product to 100.
shop[1].quantity = 100;

// 4. Push a new product object into the array.
console.log(shop.length);
shop.push({ name: "New Product", category: "General", price: 1000, quantity: 50, minStockLevel: 10 });
console.log(shop.length);

// 5. Print the updated second product in full.
console.log(shop[1]);

// Q2 Functions
function describeProduct(product) {
  return `${product.name} - ${product.price} RWF, ${product.quantity} units`;
}

function isAffordable(product, budget) {
  return product.price <= budget;
}

console.log(describeProduct(shop[0]));
console.log(describeProduct(shop[1]));
console.log(describeProduct(shop[2]));

console.log(isAffordable(shop[0], 600));
console.log(isAffordable(shop[1], 2000));
console.log(isAffordable(shop[2], 700));

function isAffordableNoReturn(product, budget) {
  product.price <= budget;
}

console.log(isAffordableNoReturn(shop[0], 600));

// Q3 forEach Accumulation
const sales = [
  { product: shop[0].name, unitsSold: 45, pricePerUnit: shop[0].price },
  { product: shop[1].name, unitsSold: 12, pricePerUnit: shop[1].price },
  { product: shop[2].name, unitsSold: 80, pricePerUnit: shop[2].price },
  { product: "Inyange", unitsSold: 0, pricePerUnit: 300 }
];

let totalRevenue = 0;
let zeroSalesCount = 0;
let topSeller = sales[0];

sales.forEach((sale) => {
  const revenue = sale.unitsSold * sale.pricePerUnit;
  console.log(`${sale.product}: ${revenue} RWF`);
  totalRevenue += revenue;

  if (sale.unitsSold === 0) {
    zeroSalesCount += 1;
  }

  if (revenue > topSeller.unitsSold * topSeller.pricePerUnit) {
    topSeller = sale;
  }
});

console.log(`Total revenue: ${totalRevenue} RWF`);
console.log(`Products with zero sales: ${zeroSalesCount}`);
console.log(`Top seller: ${topSeller.product} (${topSeller.unitsSold * topSeller.pricePerUnit} RWF)`);

// Q4 forEach + Functions
function getRevenue(sale) {
  return sale.unitsSold * sale.pricePerUnit;
}

function getSalesStatus(sale) {
  if (sale.unitsSold === 0) {
    return "No sales";
  }

  if (sale.unitsSold < 20) {
    return "Low";
  }

  if (sale.unitsSold < 60) {
    return "Good";
  }

  return "Excellent";
}

let totalRevenueQ4 = 0;
let excellentCount = 0;

sales.forEach((sale) => {
  const revenue = getRevenue(sale);
  const status = getSalesStatus(sale);
  console.log(`${sale.product} - ${revenue} RWF - ${status}`);
});

sales.forEach((sale) => {
  totalRevenueQ4 += getRevenue(sale);

  if (getSalesStatus(sale) === "Excellent") {
    excellentCount += 1;
  }
});

console.log(`Total revenue: ${totalRevenueQ4} RWF`);
console.log(`Excellent performers: ${excellentCount}`);
