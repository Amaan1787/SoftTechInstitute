/* ===================================
   HERO CARD FLOATING
=================================== */
function floatHeroCards() {
  const cards = document.querySelectorAll(".hero-card");
  cards.forEach((card, idx) => {
    setInterval(() => {
      const x = (Math.random() - 0.5) * 10; // −5 px ↔ +5 px
      const y = (Math.random() - 0.5) * 10;
      card.style.transform = `translate(${x}px, ${y}px)`;
    }, 2000 + idx * 500); // slight stagger
  });
}

/* ===================================
   BACKGROUND CIRCLE PARALLAX
=================================== */
function parallaxCircles() {
  const circles = document.querySelectorAll(".floating-elements .element");
  window.addEventListener(
    "scroll",
    () => {
      // fires on every scroll tick [web:151]
      const offset = window.pageYOffset;
      circles.forEach((el, i) => {
        const speed = 0.5 + i * 0.2; // each circle drifts at a different speed
        el.style.transform = `translateY(${offset * speed}px)`;
      });
    },
    { passive: true }
  );
}

/* ===================================
   INITIALISE
=================================== */
document.addEventListener("DOMContentLoaded", () => {
  floatHeroCards(); // subtle card wobble
  parallaxCircles(); // soft parallax on background circles
});

console.log("Animations JS loaded — hero effects active ✨");

// footer
const newsletter = document.querySelector(".newsletter");
if (newsletter) {
  newsletter.style.opacity = "0";
  newsletter.style.transform = "translateY(40px)";
  new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        e.target.style.transition = "opacity .6s,transform .6s";
        e.target.style.opacity = "1";
        e.target.style.transform = "none";
      }
    },
    { threshold: 0.2 }
  ).observe(newsletter);
}

/* ===== JavaScript Code ===== */
/* Add this to your JS file or in a <script> tag */

document.addEventListener("DOMContentLoaded", function () {
  const heroTitle = document.querySelector(".hero-title");

  if (heroTitle) {
    // Get the text content
    const text = heroTitle.textContent.trim();

    // Clear the h1
    heroTitle.innerHTML = "";

    // Split into individual characters
    const characters = text.split("");

    characters.forEach((char) => {
      const span = document.createElement("span");

      // Handle spaces
      if (char === " ") {
        span.className = "space";
        span.innerHTML = "&nbsp;";
      } else {
        span.className = "letter";
        span.textContent = char;
      }

      heroTitle.appendChild(span);
    });

    // Animate each letter with delay
    const letterElements = heroTitle.querySelectorAll(".letter");
    letterElements.forEach((letter, index) => {
      setTimeout(() => {
        letter.classList.add("animate");
      }, index * 50); // 50ms delay between each letter (adjust for speed)
    });
  }
});

// contact page
