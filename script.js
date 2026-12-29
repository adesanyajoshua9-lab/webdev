const cart = [];
const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const cartBackdrop = document.getElementById("cartBackdrop");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const toast = document.getElementById("toast");

function setCartOpen(isOpen) {
  cartOverlay.classList.toggle("open", isOpen);
  cartOverlay.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("locked", isOpen);
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartSubtotal.textContent = `$${cart.reduce((total, item) => total + item.price, 0)}`;
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is waiting for something special.</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div><h3>${item.name}</h3><p>Quantity: 1</p><button class="remove-item" data-index="${index}">Remove</button></div>
      <strong>$${item.price}</strong>
    </div>`).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    cart.push({ name:button.dataset.name, price:Number(button.dataset.price) });
    renderCart();
    showToast(`${button.dataset.name} added to cart`);
  });
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

cartButton.addEventListener("click", () => setCartOpen(true));
closeCart.addEventListener("click", () => setCartOpen(false));
cartBackdrop.addEventListener("click", () => setCartOpen(false));

document.getElementById("checkoutButton").addEventListener("click", () => {
  showToast(cart.length ? "Checkout demo — your cart is ready" : "Your cart is empty");
});

const filters = document.getElementById("filters");
filters.addEventListener("click", event => {
  const filter = event.target.closest(".filter");
  if (!filter) return;
  filters.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  filter.classList.add("active");
  document.querySelectorAll(".product-card").forEach(card => {
    card.classList.toggle("hidden", filter.dataset.filter !== "all" && card.dataset.category !== filter.dataset.filter);
  });
});

document.getElementById("showAll").addEventListener("click", () => {
  filters.querySelector('[data-filter="all"]').click();
  showToast("Showing the full collection");
});

const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
function setSearchOpen(isOpen) {
  searchOverlay.classList.toggle("open", isOpen);
  searchOverlay.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("locked", isOpen);
  if (isOpen) window.setTimeout(() => searchInput.focus(), 100);
}
document.getElementById("searchButton").addEventListener("click", () => setSearchOpen(true));
document.getElementById("closeSearch").addEventListener("click", () => setSearchOpen(false));
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const query = searchInput.value.trim().toLowerCase();
  setSearchOpen(false);
  if (!query) return;
  const match = [...document.querySelectorAll(".product-card")].find(card => card.textContent.toLowerCase().includes(query));
  if (match) {
    match.scrollIntoView({ behavior:"smooth", block:"center" });
    showToast(`Found: ${match.querySelector("h3").textContent}`);
  } else {
    showToast("No exact match — try another search");
  }
});

const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
menuButton.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
});
mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
}));

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("email");
  document.getElementById("newsletterMessage").textContent = `Thank you — updates are headed to ${email.value}.`;
  email.value = "";
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  setCartOpen(false);
  setSearchOpen(false);
});

renderCart();
