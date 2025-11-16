// =================================================================
// SDK CONFIGURATION & INITIALIZATION
// This section sets up default content, colors, fonts, and structure
// that can later be customized through an external SDK.
// =================================================================

// Default configuration object for your portfolio
const defaultConfig = {
  name: "Alex Johnson",
  tagline: "Creative Developer & Designer",
  about_title: "About Me",
  about_text:
    "I'm a passionate developer who loves creating beautiful and functional web experiences. With expertise in modern web technologies, I bring ideas to life through clean code and stunning design. My journey in web development started 3 years ago, and I've been constantly learning and evolving ever since.",
  skills_title: "My Skills",
  projects_title: "Featured Projects",
  experience_title: "Work Experience",
  services_title: "Services I Offer",
  testimonials_title: "What Clients Say",
  contact_title: "Get In Touch",
  email_label: "Email",
  location_label: "Location",
  company1: "TechCorp Solutions",
  company2: "Digital Innovations",
  company3: "StartupHub",

  // Theme Colors
  primary_color: "#667eea",
  secondary_color: "#764ba2",
  accent_color: "#f5576c",
  background_color: "#0a0a0a",
  text_color: "#ffffff",

  // Fonts
  font_family: "Segoe UI",
  font_size: 16,
};

// Copy default config into a working config object
let config = { ...defaultConfig };


// =================================================================
// TYPING ANIMATION
// Creates a typing and deleting text animation in the header
// =================================================================

// Array of skills to display one by one with typing effect
const skills = [
  "Frontend Developer",
  "UI/UX Designer",
  "Creative Coder",
  "Problem Solver",
  "Tech Enthusiast",
];

// Variables to control typing behavior
let skillIndex = 0;       // Which skill is currently shown
let charIndex = 0;        // Current letter position
let isDeleting = false;   // Whether we are deleting text
const typingSpeed = 100;  // Speed for typing letters
const deletingSpeed = 50; // Speed for deleting letters
const pauseTime = 2000;   // Wait before deleting next skill

// Function to perform typing effect
function typeSkill() {
  const currentSkill = skills[skillIndex];
  const typingElement = document.getElementById("typing-text");

  // If element not found, stop function
  if (!typingElement) return;

  // Typing letters one by one
  if (!isDeleting) {
    typingElement.textContent = currentSkill.substring(0, charIndex + 1);
    charIndex++;

    // When full word typed, start deleting after pause
    if (charIndex === currentSkill.length) {
      isDeleting = true;
      setTimeout(typeSkill, pauseTime);
      return;
    }
  } else {
    // Deleting letters one by one
    typingElement.textContent = currentSkill.substring(0, charIndex - 1);
    charIndex--;

    // When word completely deleted, move to next skill
    if (charIndex === 0) {
      isDeleting = false;
      skillIndex = (skillIndex + 1) % skills.length;
    }
  }

  // Recursive call with delay depending on typing/deleting
  setTimeout(typeSkill, isDeleting ? deletingSpeed : typingSpeed);
}


// =================================================================
// DYNAMIC CONTENT & STYLE UPDATER
// This updates all text, colors, and fonts dynamically using SDK config
// =================================================================

async function onConfigChange(newConfig) {
  const baseFont = newConfig.font_family || defaultConfig.font_family;
  const baseFontStack = "Segoe UI, Tahoma, Geneva, Verdana, sans-serif";
  const customFont = `${baseFont}, ${baseFontStack}`;
  const baseSize = newConfig.font_size || defaultConfig.font_size;

  // Set font family for the whole page
  document.body.style.fontFamily = customFont;

  // Update various sections' text and font sizes
  document.getElementById("name").textContent = newConfig.name || defaultConfig.name;
  document.getElementById("name").style.fontSize = `${baseSize * 2.5}px`;

  document.getElementById("tagline").textContent = newConfig.tagline || defaultConfig.tagline;
  document.getElementById("tagline").style.fontSize = `${baseSize * 1.5}px`;

  document.getElementById("about-title").textContent = newConfig.about_title || defaultConfig.about_title;
  document.getElementById("about-title").style.fontSize = `${baseSize * 2}px`;

  document.getElementById("about-text").textContent = newConfig.about_text || defaultConfig.about_text;
  document.getElementById("about-text").style.fontSize = `${baseSize * 1.2}px`;

  // Similarly updating titles for all sections
  document.getElementById("skills-title").textContent = newConfig.skills_title || defaultConfig.skills_title;
  document.getElementById("skills-title").style.fontSize = `${baseSize * 2}px`;

  document.getElementById("projects-title").textContent = newConfig.projects_title || defaultConfig.projects_title;
  document.getElementById("projects-title").style.fontSize = `${baseSize * 2}px`;

  document.getElementById("experience-title").textContent = newConfig.experience_title || defaultConfig.experience_title;
  document.getElementById("experience-title").style.fontSize = `${baseSize * 2}px`;

  document.getElementById("services-title").textContent = newConfig.services_title || defaultConfig.services_title;
  document.getElementById("services-title").style.fontSize = `${baseSize * 2}px`;

  document.getElementById("testimonials-title").textContent = newConfig.testimonials_title || defaultConfig.testimonials_title;
  document.getElementById("testimonials-title").style.fontSize = `${baseSize * 2}px`;

  document.getElementById("contact-title").textContent = newConfig.contact_title || defaultConfig.contact_title;
  document.getElementById("contact-title").style.fontSize = `${baseSize * 2}px`;

  // Update company and label names
  document.getElementById("company1").textContent = newConfig.company1 || defaultConfig.company1;
  document.getElementById("company2").textContent = newConfig.company2 || defaultConfig.company2;
  document.getElementById("company3").textContent = newConfig.company3 || defaultConfig.company3;

  document.getElementById("email-label").textContent = newConfig.email_label || defaultConfig.email_label;
  document.getElementById("location-label").textContent = newConfig.location_label || defaultConfig.location_label;

  // Get color variables
  const primaryColor = newConfig.primary_color || defaultConfig.primary_color;
  const secondaryColor = newConfig.secondary_color || defaultConfig.secondary_color;
  const accentColor = newConfig.accent_color || defaultConfig.accent_color;
  const backgroundColor = newConfig.background_color || defaultConfig.background_color;
  const textColor = newConfig.text_color || defaultConfig.text_color;

  // Apply colors to page
  document.body.style.color = textColor;
  document.querySelector(".gradient-bg").style.background =
    `linear-gradient(135deg, ${backgroundColor} 0%, #1a1a2e 50%, #16213e 100%)`;

  // Apply gradient color to headers
  const headers = document.querySelectorAll(".card h2, .header h1");
  headers.forEach((header) => {
    header.style.background = `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`;
    header.style.webkitBackgroundClip = "text";
    header.style.webkitTextFillColor = "transparent";
    header.style.backgroundClip = "text";
  });

  // Apply gradient color to typing text
  document.querySelector(".typing-text").style.background =
    `linear-gradient(135deg, ${accentColor} 0%, ${secondaryColor} 100%)`;
  document.querySelector(".typing-text").style.webkitBackgroundClip = "text";
  document.querySelector(".typing-text").style.webkitTextFillColor = "transparent";
  document.querySelector(".typing-text").style.backgroundClip = "text";

  // Cursor color
  document.querySelector(".cursor").style.background = accentColor;

  // Accent color for contact headers
  const contactHeaders = document.querySelectorAll(".contact-item h3");
  contactHeaders.forEach((header) => {
    header.style.color = accentColor;
  });
}

// If SDK exists, initialize it and connect configuration
if (window.elementSdk) {
  window.elementSdk.init({
    defaultConfig,
    onConfigChange,
    mapToCapabilities: (cfg) => ({
      // Mapping logic (custom SDK logic here)
    }),
    mapToEditPanelValues: (cfg) =>
      new Map([
        // Edit panel mapping logic
      ]),
  });

  config = window.elementSdk.config;
}


// =================================================================
// TESTIMONIAL SLIDER FUNCTIONALITY
// =================================================================

let currentTestimonialIndex = 1;

// Function to show a specific testimonial by index
function showTestimonial(n) {
  const testimonials = document.querySelectorAll(".testimonial");
  const dots = document.querySelectorAll(".dot");

  // Loop around if index goes out of range
  if (n > testimonials.length) currentTestimonialIndex = 1;
  if (n < 1) currentTestimonialIndex = testimonials.length;

  // Remove active class from all, then add to current
  testimonials.forEach((testimonial) => testimonial.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  testimonials[currentTestimonialIndex - 1].classList.add("active");
  dots[currentTestimonialIndex - 1].classList.add("active");
}

// For clicking on dots
function currentTestimonial(n) {
  showTestimonial((currentTestimonialIndex = n));
}

// For automatically moving to next testimonial
function nextTestimonial() {
  showTestimonial((currentTestimonialIndex += 1));
}

// Make function accessible in HTML (for onclick)
window.currentTestimonial = currentTestimonial;


// =================================================================
// EVENT LISTENERS & INITIALIZATION
// =================================================================

// Run only when DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // --- Auto-slide testimonials every 5 seconds ---
  setInterval(nextTestimonial, 5000);

  // --- Smooth scrolling for navbar links ---
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });

        // Update active link
        document.querySelectorAll(".nav-links a").forEach((navLink) => {
          navLink.classList.remove("active");
        });
        this.classList.add("active");
      }
    });
  });

  // --- Change navbar style when scrolling ---
  window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Highlight current section link
    const sections = document.querySelectorAll("section[id], header[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  // --- Mobile menu toggle ---
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links li");

  // Set index for animation delay
  navItems.forEach((item, index) => {
    item.style.setProperty("--i", index);
  });

  // Toggle open/close menu
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    mobileMenuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
    document.body.style.overflow = navLinks.classList.contains("active") ? "hidden" : "";
  });

  // Close menu when clicking a link
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("active");
      mobileMenuBtn.textContent = "☰";
      document.body.style.overflow = "";
    });
  });

  // Close menu when clicking outside of it
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains("active")) {
      navLinks.classList.remove("active");
      mobileMenuBtn.textContent = "☰";
      document.body.style.overflow = "";
    }
  });

  // --- Initialize features ---
  typeSkill();       // Start typing animation
  onConfigChange(config); // Apply initial config
});


// =================================================================
// THIRD-PARTY SCRIPT (e.g., Cloudflare security check)
// This IIFE (Immediately Invoked Function) injects a hidden iframe
// and loads Cloudflare's challenge script.
// =================================================================

(function () {
  function c() {
    // Find iframe
    var a = document.querySelector('iframe[height="1"]');
    if (a) {
      var b = a.contentDocument || a.contentWindow.document;
      if (b) {
        var d = b.createElement("script");
        d.innerHTML =
          "window.__CF$cv$params={r:'998a766595127a1e',t:'MTc2MjE1ODEzMi4wMDAwMDA='};" +
          "var a=document.createElement('script');" +
          "a.nonce='';" +
          "a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';" +
          "document.getElementsByTagName('head')[0].appendChild(a);";
        b.getElementsByTagName("head")[0].appendChild(d);
      }
    }
  }

  // Create and add hidden iframe to body
  if (document.body) {
    var a = document.createElement("iframe");
    a.height = 1;
    a.width = 1;
    a.style.position = "absolute";
    a.style.top = 0;
    a.style.left = 0;
    a.style.border = "none";
    a.style.visibility = "hidden";
    document.body.appendChild(a);

    // Wait until page loads before running
    if ("loading" !== document.readyState) c();
    else if (window.addEventListener)
      document.addEventListener("DOMContentLoaded", c);
    else {
      var e = document.onreadystatechange || function () {};
      document.onreadystatechange = function (b) {
        e(b);
        if ("loading" !== document.readyState) {
          document.onreadystatechange = e;
          c();
        }
      };
    }
  }
})();
