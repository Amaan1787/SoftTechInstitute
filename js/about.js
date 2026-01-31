/* ===================================
   ABOUT PAGE - JAVASCRIPT
   All functions prefixed with "about"
   =================================== */

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  console.log("About Page - JavaScript Loaded Successfully! 🎉");

  // Initialize AOS (Animate On Scroll)
  initializeAboutAOS();

  // Initialize animated counters for hero stats
  initializeAboutCounters();

  // Initialize newsletter form
  initializeAboutNewsletter();

  // Add smooth scroll behavior
  initializeAboutSmoothScroll();
});

// ===== INITIALIZE AOS ANIMATION LIBRARY =====
function initializeAboutAOS() {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
      delay: 0,
    });
    console.log("About Page - AOS Initialized ✓");
  } else {
    console.warn("About Page - AOS library not loaded");
  }
}

// ===== ANIMATED COUNTER FOR HERO STATS =====
function initializeAboutCounters() {
  const counterElements = document.querySelectorAll(".about-stat-number");

  // Create Intersection Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetValue = parseInt(target.getAttribute("data-target"));

          animateAboutCounter(target, targetValue);
          observer.unobserve(target); // Stop observing once animated
        }
      });
    },
    {
      threshold: 0.5, // Trigger when 50% visible
    }
  );

  // Observe all counter elements
  counterElements.forEach((counter) => {
    observer.observe(counter);
  });

  console.log(`About Page - ${counterElements.length} Counters Initialized ✓`);
}

// Counter animation function
function animateAboutCounter(element, target) {
  let current = 0;
  const increment = target / 50; // Divide into 50 steps
  const duration = 2000; // 2 seconds
  const stepTime = duration / 50;

  const timer = setInterval(() => {
    current += increment;

    if (current >= target) {
      current = target;
      clearInterval(timer);
    }

    // Format number with commas for thousands
    if (target >= 1000) {
      element.textContent = Math.floor(current).toLocaleString() + "+";
    } else {
      element.textContent = Math.floor(current) + (target >= 90 ? "%" : "");
    }
  }, stepTime);
}

// ===== NEWSLETTER FORM HANDLER =====
function initializeAboutNewsletter() {
  const newsletterForm = document.querySelector(".about-newsletter-form");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const emailInput = newsletterForm.querySelector(
        ".about-newsletter-input"
      );
      const submitBtn = newsletterForm.querySelector(".about-newsletter-btn");
      const email = emailInput.value.trim();

      // Basic email validation
      if (!isValidAboutEmail(email)) {
        showAboutNotification("Please enter a valid email address", "error");
        return;
      }

      // Disable button and show loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

      // Simulate API call (replace with actual API endpoint)
      setTimeout(() => {
        // Success
        showAboutNotification(
          "Successfully subscribed! Check your inbox.",
          "success"
        );
        emailInput.value = "";
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Subscribe';
      }, 1500);
    });

    console.log("About Page - Newsletter Form Initialized ✓");
  }
}

// Email validation helper
function isValidAboutEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show notification helper
function showAboutNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `about-notification about-notification-${type}`;
  notification.textContent = message;

  // Add styles
  Object.assign(notification.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "1rem 1.5rem",
    borderRadius: "8px",
    backgroundColor: type === "success" ? "#10b981" : "#ef4444",
    color: "#ffffff",
    fontWeight: "600",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    zIndex: "10000",
    animation: "slideInRight 0.3s ease-out",
    maxWidth: "400px",
  });

  document.body.appendChild(notification);

  // Remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.3s ease-in";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 4000);
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initializeAboutSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip if it's just '#' or empty
      if (href === "#" || href === "") {
        return;
      }

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const headerHeight = 80; // Adjust based on your header height
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  console.log("About Page - Smooth Scroll Initialized ✓");
}

// ===== ADD SCROLL PROGRESS INDICATOR =====
function initializeAboutScrollProgress() {
  // Create progress bar element
  const progressBar = document.createElement("div");
  progressBar.className = "about-scroll-progress";

  Object.assign(progressBar.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "0%",
    height: "4px",
    background: "linear-gradient(90deg, #667eea, #764ba2)",
    zIndex: "9999",
    transition: "width 0.1s ease",
  });

  document.body.appendChild(progressBar);

  // Update progress on scroll
  window.addEventListener("scroll", function () {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;

    progressBar.style.width = progress + "%";
  });

  console.log("About Page - Scroll Progress Initialized ✓");
}

// Initialize scroll progress (optional)
document.addEventListener("DOMContentLoaded", function () {
  // initializeAboutScrollProgress();
});

// ===== INTERSECTION OBSERVER FOR SECTION ANIMATIONS =====
// function initializeAboutSectionObserver() {
//   const sections = document.querySelectorAll(
//     ".about-mission-section, .about-journey-section, .about-values-section, .about-team-section, .about-why-section"
//   );

//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("about-section-visible");
//         }
//       });
//     },
//     {
//       threshold: 0.1,
//       rootMargin: "0px 0px -50px 0px",
//     }
//   );

//   sections.forEach((section) => {
//     observer.observe(section);
//   });

//   console.log("About Page - Section Observer Initialized ✓");
// }

// Initialize section observer
document.addEventListener("DOMContentLoaded", function () {
  initializeAboutSectionObserver();
});

// ===== CONSOLE LOG SUCCESS MESSAGE =====
console.log(
  "%c🎉 About Page Loaded Successfully!",
  "color: #667eea; font-size: 20px; font-weight: bold;"
);
console.log(
  "%c✓ All animations and interactions are ready",
  "color: #10b981; font-size: 14px;"
);

// ===== HANDLE TEAM CARD HOVER EFFECTS =====
document.addEventListener("DOMContentLoaded", function () {
  const teamCards = document.querySelectorAll(".about-team-card");

  teamCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });
});

// ===== HANDLE VALUE CARD ANIMATIONS =====
document.addEventListener("DOMContentLoaded", function () {
  const valueCards = document.querySelectorAll(".about-value-card");

  valueCards.forEach((card, index) => {
    card.addEventListener("mouseenter", function () {
      // Add pulse effect to icon
      const icon = this.querySelector(".about-value-icon");
      if (icon) {
        icon.style.animation = "about-pulse 0.6s ease";
      }
    });

    card.addEventListener("mouseleave", function () {
      const icon = this.querySelector(".about-value-icon");
      if (icon) {
        icon.style.animation = "";
      }
    });
  });
});

// Add pulse animation keyframes dynamically
const aboutStylesheet = document.createElement("style");
aboutStylesheet.textContent = `
    @keyframes about-pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .about-section-visible {
        opacity: 1;
        transform: translateY(0);
        transition: all 0.6s ease-out;
    }
`;
document.head.appendChild(aboutStylesheet);

// ===== LAZY LOAD OPTIMIZATION =====
document.addEventListener("DOMContentLoaded", function () {
  // Add lazy loading to any images if needed
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
});

// ===== EXPORT FUNCTIONS (if needed) =====
window.aboutPageFunctions = {
  initializeAOS: initializeAboutAOS,
  initializeCounters: initializeAboutCounters,
  initializeNewsletter: initializeAboutNewsletter,
  showNotification: showAboutNotification,
};
