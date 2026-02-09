// Inventory setup
let inventory = [
  {
    sku: "SKU-001",
    name: "Soccer Ball",
    price: 29.99,
    stock: 15
  },
  {
    sku: "SKU-002",
    name: "Cleats",
    price: 79.99,
    stock: 8
  },
  {
    sku: "SKU-003",
    name: "Jersey",
    price: 59.99,
    stock: 12
  },
  {
    sku: "SKU-004",
    name: "Shin Guards",
    price: 24.99,
    stock: 4
  }
];
inventory.forEach(product => {
  console.log(
    `${product.sku} | ${product.name} | $${product.price} | Stock: ${product.stock}`
  );
});
inventory.push({
  sku: "SKU-005",
  name: "Soccer Socks",
  price: 9.99,
  stock: 20
});
let removedProduct = inventory.pop();
console.log("Removed product:", removedProduct.name);
// Update price (sale)
inventory[1].price = 69.99;

// Update stock (restock)
inventory[3].stock += 10;
// Orders setup
let orders = [
  {
    orderId: "ORD-001",
    items: [
      { sku: "SKU-001", qty: 2 },
      { sku: "SKU-003", qty: 1 }
    ]
  },
  {
    orderId: "ORD-002",
    items: [
      { sku: "SKU-002", qty: 1 },
      { sku: "SKU-004", qty: 2 }
    ]
  }
];
function processOrder(order) {
  let total = 0;

  // First pass: check stock
  for (let item of order.items) {
    let product = inventory.find(p => p.sku === item.sku);

    if (!product || product.stock < item.qty) {
      return `Order ${order.orderId} failed: insufficient stock for ${item.sku}`;
    }
  }

  // Second pass: deduct stock and calculate total
  for (let item of order.items) {
    let product = inventory.find(p => p.sku === item.sku);
    product.stock -= item.qty;
    total += product.price * item.qty;
  }

  return `Order ${order.orderId} processed. Total: $${total.toFixed(2)}`;
}
orders.forEach(order => {
  console.log(processOrder(order));
});
let totalInventoryValue = inventory.reduce((sum, product) => {
  return sum + product.price * product.stock;
}, 0);

console.log("Total Inventory Value: $", totalInventoryValue.toFixed(2));
let lowStockItems = inventory.filter(product => product.stock <= 5);
console.log("Low Stock Items:", lowStockItems);
let priceList = inventory.map(product => {
  return `${product.sku} — $${product.price}`;
});

console.log("Price List:", priceList);
