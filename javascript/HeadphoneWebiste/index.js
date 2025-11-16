// ========== SELECT IMPORTANT ELEMENTS ==========
const cartCount = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-cart");
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

// ========== 1️⃣ ADD TO CART FUNCTIONALITY ==========
let cartItems = 0;

addToCartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    cartItems++;
    cartCount.textContent = cartItems;

    // Small animation feedback
    btn.textContent = "Added!";
    btn.style.background = "#2ecc71";
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.style.background = "";
    }, 1000);
  });
});

// ========== 2️⃣ RESPONSIVE MENU TOGGLE ==========
menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.textContent =
    navbar.classList.contains("active") ? "✕" : "☰";
});

// ========== 3️⃣ SMOOTH SCROLLING ==========
const links = document.querySelectorAll("nav ul li a");

for (const link of links) {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    // Smooth scroll
    window.scrollTo({
      top: targetSection.offsetTop - 70,
      behavior: "smooth",
    });

    // Active link update
    links.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    // Close menu after clicking (for mobile)
    navbar.classList.remove("active");
    menuToggle.textContent = "☰";
  });
}

// ========== 4️⃣ SCROLL ANIMATION EFFECT ==========
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + window.innerHeight - 150;

  sections.forEach((sec) => {
    if (scrollPos > sec.offsetTop) {
      sec.classList.add("visible");
    }
  });
});

// ========== 5️⃣ HERO BUTTON EFFECTS ==========
const primaryBtn = document.querySelector(".btn-primary");
const secondaryBtn = document.querySelector(".btn-secondary");

[primaryBtn, secondaryBtn].forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty("--x", `${x}px`);
    btn.style.setProperty("--y", `${y}px`);
  });
});
