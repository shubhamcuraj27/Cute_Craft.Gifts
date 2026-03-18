/**
 * Cute Craft Gifts — Main Script
 * - WhatsApp ordering
 * - Sticky navbar
 * - Mobile hamburger menu
 * - Scroll-triggered fade-in animations
 * - Scroll-to-top button
 */

/* ================================================================
   WhatsApp Order Integration
================================================================ */

/**
 * Opens WhatsApp with a pre-filled order message.
 * @param {string} productName - Name of the selected product.
 * @param {string} price       - Price of the selected product (e.g. "₹499").
 */
function orderOnWhatsApp(productName, price) {
  var phoneNumber = "919876543210"; // Replace with actual WhatsApp number (country code + number)

  var message =
    "🛍️ *New Order — Cute Craft Gifts*\n\n" +
    "📦 *Product:* " + productName + "\n" +
    "💰 *Price:* " + price + "\n" +
    "🔢 *Quantity:* 1\n\n" +
    "💳 *Payment Mode:* (COD / UPI — please specify)\n\n" +
    "👤 *Name:* (please fill)\n" +
    "📍 *Address:* (please fill)\n\n" +
    "---\n" +
    "Hi! I would like to place an order for *" + productName + "* priced at *" + price + "*. " +
    "Kindly guide me with the next steps. 🌸";

  var encodedMessage = encodeURIComponent(message);
  var waURL = "https://wa.me/" + phoneNumber + "?text=" + encodedMessage;

  window.open(waURL, "_blank", "noopener,noreferrer");
}

/* ================================================================
   Navbar — sticky scroll behaviour
================================================================ */
var navbar = document.getElementById("navbar");

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", handleNavbarScroll, { passive: true });

/* ================================================================
   Mobile Hamburger Menu
================================================================ */
var hamburger = document.getElementById("hamburger");
var navLinks  = document.getElementById("navLinks");

function toggleMenu() {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
  var isOpen = navLinks.classList.contains("open");
  hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

hamburger.addEventListener("click", toggleMenu);

// Close menu when a nav link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

// Close menu on outside click
document.addEventListener("click", function (e) {
  if (
    !navbar.contains(e.target) &&
    navLinks.classList.contains("open")
  ) {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }
});

/* ================================================================
   Scroll-to-Top Button
================================================================ */
var scrollTopBtn = document.getElementById("scrollTop");

function handleScrollTopVisibility() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
}

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", handleScrollTopVisibility, { passive: true });

/* ================================================================
   Intersection Observer — fade-in on scroll
================================================================ */
var fadeElements = document.querySelectorAll(".fade-in, .fade-in-right");

var observerOptions = {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
};

var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      // Stagger cards within a grid for a nicer effect
      var delay = 0;
      var parent = entry.target.parentElement;
      if (parent) {
        var siblings = Array.from(parent.querySelectorAll(".fade-in, .fade-in-right"));
        var position = siblings.indexOf(entry.target);
        if (position > -1) {
          delay = position * 80;
        }
      }
      setTimeout(function () {
        entry.target.classList.add("visible");
      }, delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(function (el) {
  fadeObserver.observe(el);
});

/* ================================================================
   Smooth active link highlighting on scroll
================================================================ */
var sections = document.querySelectorAll("section[id], footer[id]");
var navAnchors = document.querySelectorAll(".nav-links a");

var sectionObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navAnchors.forEach(function (a) {
          a.style.color = "";
          if (a.getAttribute("href") === "#" + entry.target.id) {
            a.style.color = "var(--pink-dark)";
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(function (section) {
  sectionObserver.observe(section);
});
