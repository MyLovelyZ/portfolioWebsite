/* ============================================================
   PORTFOLIO WEBSITE - Muhammad Zahir
   Main JavaScript File
   ============================================================ */

"use strict";

// ============================================================
// 1. NAVIGATION - Hamburger Menu & Active State
// ============================================================
const hamburgerBtn = document.getElementById("hamburger-btn");
const mainNav = document.getElementById("main-nav");
const siteHeader = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".nav-link:not(.nav-dicoding)");

// Toggle hamburger menu
hamburgerBtn.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open");
  hamburgerBtn.classList.toggle("open", isOpen);
  hamburgerBtn.setAttribute("aria-expanded", isOpen.toString());
});

// Close menu when a nav link is clicked
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

// Header shadow on scroll
window.addEventListener("scroll", function () {
  if (window.scrollY > 20) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
});

// ============================================================
// 2. ACTIVE NAV LINK - Highlight current section
// ============================================================
const sections = document.querySelectorAll("section[id]");

function updateActiveNavLink() {
  const scrollPos = window.scrollY + 100;

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const correspondingLink = document.getElementById("nav-" + sectionId);

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach(function (link) {
        link.classList.remove("active");
      });
      if (correspondingLink) {
        correspondingLink.classList.add("active");
      }
    }
  });
}

window.addEventListener("scroll", updateActiveNavLink);

// ============================================================
// 3. TYPED TEXT ANIMATION - Hero section
// ============================================================
const typedTextEl = document.getElementById("typed-text");
const phrases = [
  "Web Developer",
  "Frontend Engineer",
  "UI/UX Enthusiast",
  "Problem Solver",
  "Lifelong Learner",
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

function typeText() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typedTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === currentPhrase.length) {
    // Finished typing - pause before deleting
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    // Finished deleting - move to next phrase
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  typingTimeout = setTimeout(typeText, delay);
}

// Start typing animation after a short delay
setTimeout(typeText, 600);

// ============================================================
// 4. PROJECT FILTER
// ============================================================
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // Update active button
    filterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    // Filter project cards
    projectCards.forEach(function (card) {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
        // Animate in
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            card.style.transition = "opacity 0.35s ease, transform 0.35s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });
        });
      } else {
        card.classList.add("hidden");
        card.style.opacity = "";
        card.style.transform = "";
        card.style.transition = "";
      }
    });
  });
});

// ============================================================
// 5. SKILL BARS ANIMATION - Animate on scroll
// ============================================================
const skillBarFills = document.querySelectorAll(".skill-bar-fill");
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;

  const skillsSection = document.getElementById("keahlian");
  if (!skillsSection) return;

  const sectionTop = skillsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight * 0.85) {
    skillsAnimated = true;
    skillBarFills.forEach(function (fill) {
      const targetWidth = fill.getAttribute("data-width") + "%";
      // Small delay to trigger the CSS transition
      setTimeout(function () {
        fill.style.width = targetWidth;
      }, 150);
    });
  }
}

window.addEventListener("scroll", animateSkillBars);
// Check on load in case page loads already scrolled
animateSkillBars();

// ============================================================
// 6. INTERSECTION OBSERVER - Fade-in animations
// ============================================================
const observerOptions = {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-in class to elements
const fadeElements = document.querySelectorAll(
  ".project-card, .stat-item, .tool-badge, .contact-info-item, .skill-bar-item"
);

fadeElements.forEach(function (el, index) {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition =
    "opacity 0.5s ease " + index * 0.07 + "s, transform 0.5s ease " + index * 0.07 + "s";
  observer.observe(el);
});

// Update IntersectionObserver callback to set visible
const styleTag = document.createElement("style");
styleTag.textContent = ".visible { opacity: 1 !important; transform: translateY(0) !important; }";
document.head.appendChild(styleTag);

// ============================================================
// 7. SCROLL TO TOP BUTTON
// ============================================================
const scrollTopBtn = document.createElement("button");
scrollTopBtn.classList.add("scroll-top-btn");
scrollTopBtn.setAttribute("id", "scroll-top-btn");
scrollTopBtn.setAttribute("aria-label", "Kembali ke atas halaman");
scrollTopBtn.setAttribute("title", "Kembali ke atas");
scrollTopBtn.innerHTML = "↑";
document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ============================================================
// 8. CONTACT FORM - Validation & Submission
// ============================================================
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("input-nama").value.trim();
  const email = document.getElementById("input-email").value.trim();
  const pesan = document.getElementById("input-pesan").value.trim();

  // Reset message
  formMessage.className = "form-message";
  formMessage.textContent = "";

  // Validation
  if (!nama) {
    showFormMessage("error", "⚠️ Nama lengkap tidak boleh kosong.");
    document.getElementById("input-nama").focus();
    return;
  }

  if (!email || !isValidEmail(email)) {
    showFormMessage("error", "⚠️ Masukkan alamat email yang valid.");
    document.getElementById("input-email").focus();
    return;
  }

  if (!pesan || pesan.length < 10) {
    showFormMessage("error", "⚠️ Pesan minimal harus 10 karakter.");
    document.getElementById("input-pesan").focus();
    return;
  }

  // Simulate form submission
  const submitBtn = document.getElementById("btn-kirim");
  submitBtn.disabled = true;
  submitBtn.textContent = "Mengirim...";

  setTimeout(function () {
    showFormMessage(
      "success",
      "✅ Pesan berhasil dikirim! Terima kasih, " + nama + ". Saya akan segera membalas."
    );
    contactForm.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = "Kirim Pesan";
  }, 1500);
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(type, message) {
  formMessage.className = "form-message " + type;
  formMessage.textContent = message;

  // Auto hide after 5 seconds
  setTimeout(function () {
    formMessage.className = "form-message";
    formMessage.textContent = "";
  }, 5000);
}

// ============================================================
// 9. SMOOTH ANCHOR LINKS - Account for fixed header
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const headerHeight = siteHeader.offsetHeight;
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });
    }
  });
});

// ============================================================
// 10. PROFILE PHOTO - Hover effect on about section
// ============================================================
const profilePhoto = document.getElementById("profile-photo");
if (profilePhoto) {
  profilePhoto.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.05) rotate(2deg)";
    this.style.transition = "transform 0.3s ease";
  });

  profilePhoto.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1) rotate(0deg)";
  });
}
