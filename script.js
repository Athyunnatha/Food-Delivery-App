let cart = [];
let customerAddress = "";

// Add to Cart
function addToCart(name, price) {
  cart.push({ name, price });
  updateCartCount();
  alert(name + " added to cart!");
}

// Update cart count
function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

// Show Cart
document.getElementById("cart-btn").onclick = function() {
  document.getElementById("cart-modal").style.display = "flex";
  displayCart();
};

function displayCart() {
  let list = document.getElementById("cart-list");
  list.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    list.appendChild(li);
    total += item.price;
  });
  document.getElementById("total").textContent = "Total: ₹" + total;
}

// Close Modals
function closeCart() { document.getElementById("cart-modal").style.display = "none"; }
function closeAddress() { document.getElementById("address-modal").style.display = "none"; }
function closePayment() { document.getElementById("payment-modal").style.display = "none"; }

// Checkout
function goToAddress() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  document.getElementById("cart-modal").style.display = "none";
  document.getElementById("address-modal").style.display = "flex";
}

// Save Address
function saveAddress(event) {
  event.preventDefault();
  const inputs = document.querySelectorAll("#address-form input, #address-form textarea");
  customerAddress = `${inputs[0].value}, Phone: ${inputs[1].value}, Address: ${inputs[2].value}`;
  document.getElementById("address-modal").style.display = "none";
  document.getElementById("payment-modal").style.display = "flex";
}

// Payment
function makePayment(event) {
  event.preventDefault();
  let paymentMethod = document.querySelector('input[name="payment"]:checked').value;
  alert(`Order placed successfully! 🎉\n\nDelivery Address:\n${customerAddress}\n\nPayment Method: ${paymentMethod}`);
  cart = [];
  updateCartCount();
  closePayment();
}
