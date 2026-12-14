document.querySelector(".announcement button").addEventListener("click", () => {
  document.querySelector(".announcement").remove();
});

const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const overlay = document.getElementById("overlay");
let count = 0;

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
}
function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = count;
    if (cartItems.querySelector(".empty-cart")) cartItems.innerHTML = "";
    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `<strong>${button.dataset.name}</strong><span>1 ×</span>`;
    cartItems.appendChild(item);
    button.innerHTML = "تمت الإضافة <span>✓</span>";
    setTimeout(() => button.innerHTML = "إضافة للسلة <span>+</span>", 900);
  });
});

document.querySelectorAll(".heart").forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("active");
    heart.textContent = heart.classList.contains("active") ? "♥" : "♡";
  });
});

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filters button.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const searchOverlay = document.getElementById("searchOverlay");
document.getElementById("searchBtn").addEventListener("click", () => searchOverlay.classList.add("open"));
document.getElementById("closeSearch").addEventListener("click", () => searchOverlay.classList.remove("open"));
