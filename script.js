const menuData = [
  {
    id: 9,
    name: "Spicy Chicken Kottu",
    category: "mains",
    price: 1200,
    image: "Image/kottu.jpg",
    description: "Chopped flatbread stir-fried with spiced roast chicken, eggs, and vegetables."
  },
  {
    id: 2,
    name: "Smoky Double Smash Burger",
    category: "burgers",
    price: 1500,
    image: "Image/OIP.jpg",
    description: "Two seared patties, aged cheddar, caramelized onions, and house chili mayo."
  },
  {
    id: 3,
    name: "Garlic Butter Prawn Rice",
    category: "mains",
    price: 1900,
    image: "Image/Garlc.jpg",
    description: "Fragrant basmati rice topped with pan-seared garlic herb prawns."
  },
  {
    id: 4,
    name: "Crispy Peri-Peri Burger",
    category: "burgers",
    price: 2000,
    image: "Image/Peri-Peri Burger.jpg",
    description: "Crunchy spiced chicken fillet with fresh slaw on a toasted brioche bun."
  },
  {
    id: 5,
    name: "Fresh Mango Passion Cooler",
    category: "drinks",
    price: 700,
    image: "Image/mango.jpg",
    description: "Chilled tropical mango and passionfruit blend with mint leaves."
  },
  {
    id: 6,
    name: "Iced Caramel Espresso",
    category: "drinks",
    price: 750,
    image: "Image/Cofe.jpg",
    description: "Double-shot espresso shaken over ice with cold milk and caramel drizzle."
  }
];

let cart = [];

const menuGrid = document.getElementById("menuGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Render Menu Cards
function renderMenu(category = "all") {
  const filtered =
    category === "all"
      ? menuData
      : menuData.filter((item) => item.category === category);

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <div class="menu-card">
        <div>
          <img src="${item.image}" alt="${item.name}" class="food-img" />
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
        <div class="card-bottom">
          <span class="price">Rs.${item.price.toFixed(2)}</span>
          <button class="btn primary-btn" onclick="addToCart(${item.id})">Add +</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Add Item to Cart
function addToCart(id) {
  const item = menuData.find((food) => food.id === id);
  if (!item) return;

  cart.push(item);
  updateCartUI();
}

// Update Cart UI
function updateCartUI() {
  cartCountEl.textContent = cart.length;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<li>Your cart is empty.</li>";
    cartTotalEl.textContent = "0.00";
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item, index) => `
      <li>
        <span>${item.name}</span>
        <span>
          Rs.${item.price.toFixed(2)}
          <button onclick="removeFromCart(${index})" style="margin-left:8px;border:none;background:none;color:#dc2626;cursor:pointer;">✕</button>
        </span>
      </li>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalEl.textContent = total.toFixed(2);
}

// Remove Item from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Category Filter Listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

// Mobile Nav Toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Cart Modal Controls
cartBtn.addEventListener("click", () => {
  updateCartUI();
  cartModal.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartModal.classList.remove("open");
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) return;
  alert("Thank you! Your food order has been placed.");
  cart = [];
  updateCartUI();
  cartModal.classList.remove("open");
});

// Contact Form Submission
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "Thanks! We received your request and will reply shortly.";
  contactForm.reset();
});

// Initial Render
renderMenu();
