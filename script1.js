// Product data
const products = [
  { id: 1, name: "Smartphone", price: 499, image: "https://via.placeholder.com/200x150?text=Smartphone" },
  { id: 2, name: "Laptop", price: 899, image: "https://via.placeholder.com/200x150?text=Laptop" },
  { id: 3, name: "Headphones", price: 99, image: "https://via.placeholder.com/200x150?text=Headphones" },
  { id: 4, name: "Watch", price: 149, image: "https://via.placeholder.com/200x150?text=Watch" },
  { id: 5, name: "Camera", price: 299, image: "https://via.placeholder.com/200x150?text=Camera" },
];

let cart = [];

// Display products
const productList = document.getElementById("productList");
function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}
displayProducts(products);

// Search Filter
const searchBox = document.getElementById("searchBox");
searchBox.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
  displayProducts(filtered);
});

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Update Cart
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function updateCart() {
  cartCount.textContent = cart.length;
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - $${item.price} <button onclick="removeFromCart(${index})">X</button>`;
    cartItems.appendChild(li);
  });
  cartTotal.textContent = `Total: $${total}`;
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Toggle Cart Display
const cartButton = document.getElementById("cartButton");
const cartSection = document.getElementById("cartSection");
cartButton.addEventListener("click", () => {
  cartSection.classList.toggle("hidden");
});

// Checkout Simulation
const checkoutButton = document.getElementById("checkoutButton");
const checkoutForm = document.getElementById("checkoutForm");
checkoutButton.addEventListener("click", () => {
  cartSection.classList.add("hidden");
  checkoutForm.classList.remove("hidden");
});

// Handle Form Submit
const checkout = document.getElementById("checkout");
checkout.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Order placed successfully!");
  cart = [];
  updateCart();
  checkout.reset();
  checkoutForm.classList.add("hidden");
});
