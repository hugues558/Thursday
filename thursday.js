// Imports from: ../Questions/practice.js, ../Questions/Q1/Q1.js, ../Questions/Q3/Q3.js, and ../Questions/Q4/Q4.js
// Used by: index.js
const { basicProduct, getBasicProductDetails } = require("../Questions/practice");
const { product1, product2, getStockStatus, getProductFinancials, compareProducts } = require("../Questions/Q1/Q1");
const { getMathChecks } = require("../Questions/Q3/Q3");
const { getQuantityMessage } = require("../Questions/Q4/Q4");

console.log("=== THURSDAY PRACTICE LINKED TO QUESTIONS ===");
console.log("Shared basic product details:");
getBasicProductDetails(basicProduct).forEach((detail) => console.log(detail));

const inventoryProducts = [product1, product2];

inventoryProducts.forEach((product) => {
  const financials = getProductFinancials(product);
  console.log(`Product: ${product.name} (${product.category})`);
  console.log(`Price: ${product.price} RWF | Quantity: ${product.quantity} units`);
  console.log(`Total stock value: ${financials.totalValue} RWF`);
  console.log(`Discount per unit: ${financials.discountAmount} RWF`);
  console.log(`Discounted price: ${financials.discountedPrice} RWF`);
  console.log(getStockStatus(product));
  console.log(getQuantityMessage(product.quantity));
});

const mathChecks = getMathChecks({
  ...basicProduct,
  productName: basicProduct.productName,
  quantity: basicProduct.quantity,
  price: basicProduct.price
});

console.log("-- BASIC NUMBER CHECKS --");
console.log(mathChecks.isPriceAbove1000);
console.log(mathChecks.isQuantityExactly20);
console.log(mathChecks.isQuantityNotZero);
console.log(`Remainder after splitting 3 ways: ${mathChecks.splitRemainder} RWF`);
console.log(`Price including 10% tax: ${mathChecks.priceWithTax} RWF`);

const summary = compareProducts(product1, product2);

console.log("=== KIGALI SHOP INVENTORY REPORT ===");
console.log(`Total products: ${summary.totalProducts}`);
console.log(`Total inventory value: ${summary.combinedTotalValue} RWF`);
console.log(`Most expensive item: ${summary.mostExpensive.name} (${summary.mostExpensive.price} RWF)`);
console.log(`Products needing restock: ${summary.lowStockCount}`);
console.log("-------------------------------------");
console.log(`Insight: ${summary.insight}`);
