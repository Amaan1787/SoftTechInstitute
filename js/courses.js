// ===== COURSES PAGE INTERACTIONS ===== //

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  initializeAOS();
  initializeParticles();
  initializeFilters();
  initializeTestimonialSwiper();
  initializeCardHoverEffects();
  initializeCTAButtons();
});

// Initialize AOS (Animate On Scroll)
function initializeAOS() {
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 100,
      delay: 100,
    });
  }
}

// Initialize Particles Background
function initializeParticles() {
  if (typeof particlesJS !== "undefined") {
    particlesJS("stgi-particles-bg", {
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: "#667eea",
        },
        shape: {
          type: "circle",
          stroke: {
            width: 0,
            color: "#000000",
          },
        },
        opacity: {
          value: 0.1,
          random: false,
          anim: {
            enable: false,
            speed: 1,
            opacity_min: 0.1,
            sync: false,
          },
        },
        size: {
          value: 3,
          random: true,
          anim: {
            enable: false,
            speed: 40,
            size_min: 0.1,
            sync: false,
          },
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#667eea",
          opacity: 0.1,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200,
          },
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab",
          },
          onclick: {
            enable: true,
            mode: "push",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 140,
            line_linked: {
              opacity: 0.3,
            },
          },
          push: {
            particles_nb: 4,
          },
        },
      },
      retina_detect: true,
    });
  }
}

// Initialize Course Filters
function initializeFilters() {
  const filterBtns = document.querySelectorAll(".stgi-filter-btn");
  const courseCards = document.querySelectorAll(".stgi-course-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      this.classList.add("active");

      const filterValue = this.getAttribute("data-filter");

      // Filter course cards with smooth animation
      courseCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          card.style.display = "block";
          card.style.opacity = "0";
          card.style.transform = "translateY(20px) scale(0.9)";

          // Animate card appearance
          setTimeout(() => {
            card.style.transition =
              "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            card.style.opacity = "1";
            card.style.transform = "translateY(0) scale(1)";
          }, 100);
        } else {
          card.style.transition = "all 0.3s ease";
          card.style.opacity = "0";
          card.style.transform = "translateY(-20px) scale(0.9)";

          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

// Initialize Testimonial Swiper
function initializeTestimonialSwiper() {
  if (typeof Swiper !== "undefined") {
    new Swiper(".stgi-testimonials-swiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
        dynamicBullets: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
      effect: "slide",
      speed: 800,
      grabCursor: true,
    });
  }
}

// Initialize Card Hover Effects
function initializeCardHoverEffects() {
  const courseCards = document.querySelectorAll(".stgi-course-card");

  courseCards.forEach((card) => {
    // Add mousemove effect for card tilt
    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 95;
      const rotateY = (centerX - x) / 95;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)";
    });

    // Preview button functionality
    const previewBtn = card.querySelector(".stgi-preview-btn");
    if (previewBtn) {
      previewBtn.addEventListener("click", function (e) {
        e.preventDefault();
        // Add preview functionality here
        showCoursePreview(card);
      });
    }

    // Enroll button functionality
    const enrollBtn = card.querySelector(".stgi-enroll-btn");
    if (enrollBtn) {
      enrollBtn.addEventListener("click", function (e) {
        e.preventDefault();
        // Add enrollment functionality here
        handleCourseEnrollment(card);
      });
    }
  });
}

// Show Course Preview (placeholder function)
function showCoursePreview(card) {
  const courseName = card.querySelector(".stgi-course-title").textContent;

  // Create preview modal (you can customize this)
  const modal = document.createElement("div");
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

  modal.innerHTML = `
        <div style="background: white; padding: 3rem; border-radius: 1rem; max-width: 500px; text-align: center; transform: scale(0.8); transition: transform 0.3s ease;">
            <h3 style="margin-bottom: 1rem; color: #111827;">Course Preview</h3>
            <p style="color: #6b7280; margin-bottom: 2rem;">Preview for "${courseName}" will be available soon!</p>
            <button onclick="this.parentElement.parentElement.remove()" 
                style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                       color: white; border: none; padding: 1rem 2rem; border-radius: 50px; 
                       cursor: pointer; font-weight: 600;">
                Close
            </button>
        </div>
    `;

  document.body.appendChild(modal);

  // Animate modal appearance
  setTimeout(() => {
    modal.style.opacity = "1";
    modal.querySelector("div").style.transform = "scale(1)";
  }, 10);

  // Close on outside click
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// Handle Course Enrollment (placeholder function)
function handleCourseEnrollment(card) {
  const courseName = card.querySelector(".stgi-course-title").textContent;
  const coursePrice = card.querySelector(".stgi-price-current").textContent;

  // Create enrollment modal
  const modal = document.createElement("div");
  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

  modal.innerHTML = `
        <div style="background: white; padding: 3rem; border-radius: 1rem; max-width: 500px; text-align: center; transform: scale(0.8); transition: transform 0.3s ease;">
            <h3 style="margin-bottom: 1rem; color: #111827;">Enroll in Course</h3>
            <p style="color: #6b7280; margin-bottom: 1rem;">${courseName}</p>
            <p style="font-size: 1.5rem; font-weight: 700; color: #667eea; margin-bottom: 2rem;">${coursePrice}</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                    style="background: #e5e7eb; color: #6b7280; border: none; padding: 1rem 2rem; border-radius: 50px; cursor: pointer; font-weight: 600;">
                    Cancel
                </button>
                <button onclick="alert('Enrollment feature coming soon!'); this.parentElement.parentElement.parentElement.remove();" 
                    style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem 2rem; border-radius: 50px; cursor: pointer; font-weight: 600;">
                    Enroll Now
                </button>
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  // Animate modal appearance
  setTimeout(() => {
    modal.style.opacity = "1";
    modal.querySelector("div").style.transform = "scale(1)";
  }, 10);

  // Close on outside click
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// Initialize CTA Buttons
function initializeCTAButtons() {
  const ctaButtons = document.querySelectorAll(".stgi-cta-btn");

  ctaButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      if (this.classList.contains("stgi-cta-primary")) {
        // Scroll to courses section
        document.querySelector(".stgi-courses-section").scrollIntoView({
          behavior: "smooth",
        });
      } else if (this.classList.contains("stgi-cta-secondary")) {
        // Redirect to contact page
        window.location.href = "contact.html";
      }
    });
  });
}

// Add scroll-triggered animations for stats
// Add scroll-triggered animations for stats - FIXED
function animateStats() {
  const stats = document.querySelectorAll(".stgi-stat-number");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalValue = target.textContent;

        let current = 0;
        let increment;
        let maxValue;

        // Handle different formats
        if (finalValue.includes("/")) {
          // For ratings like 4.9/5
          maxValue = parseFloat(finalValue); // Gets 4.9
          increment = maxValue / 50;
        } else {
          // For other numbers
          maxValue = parseInt(finalValue.replace(/[^\d]/g, ""));
          increment = maxValue / 50;
        }

        const timer = setInterval(() => {
          current += increment;
          if (current >= maxValue) {
            current = maxValue;
            clearInterval(timer);
          }

          // Update display based on format
          if (finalValue.includes("%")) {
            target.textContent = Math.floor(current) + "%";
          } else if (finalValue.includes("+")) {
            target.textContent = Math.floor(current).toLocaleString() + "+";
          } else if (finalValue.includes("/")) {
            target.textContent = current.toFixed(1) + "/5";
          } else {
            target.textContent = Math.floor(current).toLocaleString();
          }
        }, 30);

        observer.unobserve(target);
      }
    });
  });

  stats.forEach((stat) => observer.observe(stat));
}

// Initialize stats animation
document.addEventListener("DOMContentLoaded", function () {
  setTimeout(animateStats, 1000);
});

// Add smooth scrolling for internal links
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});
