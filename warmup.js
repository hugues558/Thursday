// Imports from: ../Questions/Q2/Q2.js and ../Questions/Q5/Q5.js
// Used by: index.js
const { createInventoryProduct, baseProduct } = require("../Questions/Q2/Q2");
const { product, formatProductSummary, getPromotionPrice } = require("../Questions/Q5/Q5");

const products = [
  createInventoryProduct(baseProduct, { quantity: 20, minStockLevel: 10 }),
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 4, minStockLevel: 5 },
  { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 10 },
  { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 },
  createInventoryProduct(
    {
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
      inStock: product.inStock
    },
    { quantity: product.quantity, minStockLevel: 10 }
  )
];

function getTotalValue(productItem) {
  return productItem.price * productItem.quantity;
}

function getDiscountedPrice(productItem) {
  return getPromotionPrice(productItem, 0.15);
}

function getStatus(productItem) {
  if (productItem.quantity === 0) {
    return "OUT OF STOCK";
  }

  if (productItem.quantity < productItem.minStockLevel) {
    return "LOW STOCK";
  }

  if (productItem.quantity <= 50) {
    return "Healthy";
  }

  return "Well stocked";
}

let totalInventoryValue = 0;
let lowStockCount = 0;

console.log("=== WARMUP LINKED TO Q2 AND Q5 ===");
console.log(formatProductSummary(product));
console.log(`Promotion price from Q5: ${getPromotionPrice(product)} RWF`);

products.forEach((productItem) => {
  const totalValue = getTotalValue(productItem);
  const discountedPrice = getDiscountedPrice(productItem);
  const status = getStatus(productItem);
  console.log(
    `${productItem.name} (${productItem.category}) - ${productItem.price} RWF - ${status} - Total: ${totalValue} RWF - Discounted: ${discountedPrice} RWF`
  );
});

products.forEach((productItem) => {
  totalInventoryValue += getTotalValue(productItem);

  if (productItem.quantity < productItem.minStockLevel) {
    lowStockCount += 1;
  }
});

console.log("=".repeat(37));
console.log(" KIGALI SHOP - RECEIPT ");
console.log("=".repeat(37));
console.log(`Total products: ${products.length}`);
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Products needing restock: ${lowStockCount}`);
console.log("=".repeat(37));
