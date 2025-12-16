// Check if the user is logged in
const user = localStorage.getItem('loggedInUser');
if (!user) {
    window.location.href = 'login.html';  // Redirect to login if no user is logged in
}

const CART_KEY = `cart_${user}`;  // Unique cart key for the user
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];  // Load the cart from localStorage

// Function to update the cart count in the navigation
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").textContent = totalItems;  // Update the cart count
}

// Function to add an item to the cart
function addToCart(button, name, price) {
    // Check if the item is already in the cart
    const idx = cart.findIndex(item => item.name === name);

    if (idx > -1) {
        // If the item is already in the cart, increase its quantity
        cart[idx].qty++;
    } else {
        // If the item is not in the cart, add it as a new item
        cart.push({ name, price, qty: 1 });
    }

    // Save the updated cart to localStorage
    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    // Update the cart count and UI
    updateCartCount();

    // Add the 'added' state to the button for a brief time
    if (button && button.classList) {
        button.classList.add("added");
        setTimeout(() => button.classList.remove("added"), 1200);  // Remove 'added' class after 1.2 seconds
    }
}

// Set up the pistol catalog
const pistols = [
    { name: "Glock 17", price: 45000, img: "guns/Glock17.jpg", desc: "9mm | Semi-automatic" },
    { name: "Glock 19 Gen4", price: 50000, img: "guns/Glock19Gen4.jpg", desc: "9mm | Compact" },
    { name: "SIG Sauer P320", price: 60000, img: "guns/SIGSauerP320.jpg", desc: "9mm | Modular" },
    { name: "SIG Sauer P226", price: 70000, img: "guns/SIGSauerP226.jpg", desc: "9mm | Full-size" },
    { name: "Beretta 92FS M9", price: 55000, img: "guns/Beretta92FSM9.jpg", desc: "9mm | Classic Military" },
    { name: "Smith & Wesson M&P9", price: 48000, img: "guns/SmithWesson_MP9.jpg", desc: "9mm | Polymer Frame" },
    { name: "CZ75", price: 42000, img: "guns/CZ75.jpg", desc: "9mm | Steel Frame" },
    { name: "HK VP9", price: 52000, img: "guns/HecklerKochVP9.jpg", desc: "9mm | Ergonomic Design" },
    { name: "Walther PPQ", price: 58000, img: "guns/WaltherPPQ.jpg", desc: "9mm | Excellent Trigger" },
    { name: "Springfield XD-M", price: 63000, img: "guns/SpringfieldArmoryXD-M.jpg", desc: "9mm | Match-grade" }
];

// Populate the pistol catalog
const container = document.querySelector(".catalog");
pistols.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${i * 0.1}s`;

    // Add the image, name, description, and price to the card
    card.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p class="price">₱${p.price.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</p>
    `;

    // Add the 'Add to Cart' button
    const btn = document.createElement('button');
    btn.className = 'add-btn';
    btn.textContent = 'Add to Cart';
    btn.setAttribute('aria-label', `Add ${p.name} to cart`);

    // Check if the pistol is already in the cart
    const pistolInCart = cart.some(item => item.name === p.name);
    if (pistolInCart) btn.classList.add('added');  // If already in cart, mark as 'added'

    // Add click listener to the button to add the item to the cart
    btn.onclick = () => addToCart(btn, p.name, p.price);
    
    // Append button to card and card to the container
    card.appendChild(btn);
    container.appendChild(card);
});

// Load initial cart count
updateCartCount();
