/* ================= USER CART SETUP ================= */
const user = localStorage.getItem("loggedInUser");
if (!user) window.location.href = "login.html";

const CART_KEY = `cart_${user}`;

/* ================= LOAD CART ================= */
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

/* ================= SAVE CART ================= */
function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

/* ================= UPDATE CART COUNT ================= */
function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    const countSpan = document.getElementById("cart-count");
    if (countSpan) countSpan.textContent = count;
}

/* ================= ADD TO CART ================= */
function addToCart(name, price) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    saveCart();
    loadCartPage();
}

/* ================= LOAD CART PAGE ================= */
function loadCartPage() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    ₱${item.price.toLocaleString()}
                </div>
                <div>
                    <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                    ${item.qty}
                    <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
                </div>
            </div>
        `;
    });

    const totalEl = document.getElementById("total");
    if (totalEl) totalEl.textContent = total.toLocaleString();

    updateCartCount();
}

/* ================= CHANGE QTY ================= */
function changeQty(index, amount) {
    if (!cart[index]) return;
    cart[index].qty += amount;

    if (cart[index].qty <= 0) cart.splice(index, 1);

    saveCart();
    loadCartPage();
}

/* ================= REMOVE ITEM ================= */
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    loadCartPage();
}

/* ================= CHECKOUT ================= */
function goToCheckout() {
    if (cart.length === 0) {
        alert("⚠ Your cart is empty. Please add items before proceeding to checkout.");
        return;
    }
    window.location.href = "checkout.html";
}

/* ================= USER NAV SETUP ================= */
function setupNav() {
    const nav = document.querySelector("nav");

    // User badge
    const badgeLink = document.createElement("a");
    badgeLink.href = "user.html";
    badgeLink.title = "View Profile";
    badgeLink.className = "user-badge-link";

    const badge = document.createElement("span");
    badge.className = "user-badge";

    const circle = document.createElement("div");
    circle.className = "user-circle";
    circle.textContent = user[0].toUpperCase();

    const nameText = document.createElement("span");
    nameText.textContent = user;

    badge.appendChild(circle);
    badge.appendChild(nameText);
    badgeLink.appendChild(badge);
    nav.appendChild(badgeLink);

    // Logout button
    const logoutBtn = document.createElement("a");
    logoutBtn.href = "#";
    logoutBtn.textContent = "Logout";
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
    });
    nav.appendChild(logoutBtn);
}

/* ================= INIT ================= */
window.onload = () => {
    document.getElementById("welcome-msg").textContent = `Welcome, ${user}!`;
    setupNav();
    loadCartPage();

    // Checkout button
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", goToCheckout);
    }
};
