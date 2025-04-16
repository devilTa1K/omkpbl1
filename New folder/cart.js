function addToCart(course, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ course, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(course + " added to cart!");
}

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  const totalText = document.getElementById("total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.innerHTML = "";

  let total = 0;
  cart.forEach(item => {
    cartItems.innerHTML += `
      <div class="course-card">
        <h3>${item.course}</h3>
        <p>₹${item.price}</p>
      </div>
    `;
    total += item.price;
  });

  totalText.innerText = "Total: ₹" + total;
}

function checkout() {
  alert("Thanks for purchasing! 🎉");
  localStorage.removeItem("cart");
  location.reload();
}

// Load cart if on cart.html
if (document.location.pathname.includes("cart.html")) {
  window.onload = loadCart;
}
function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let purchased = JSON.parse(localStorage.getItem("purchased")) || [];
  purchased = purchased.concat(cart);
  localStorage.setItem("purchased", JSON.stringify(purchased));

  alert("🎉 Purchase successful! Go to 'My Courses' to start learning!");
  localStorage.removeItem("cart");
  window.location.href = "mycourses.html";
}
