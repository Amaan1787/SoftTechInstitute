/* ===================================
   HERO CARD FLOATING
=================================== */
function floatHeroCards () {
  const cards = document.querySelectorAll('.hero-card');
  cards.forEach((card, idx) => {
    setInterval(() => {
      const x = (Math.random() - 0.5) * 10;      // −5 px ↔ +5 px
      const y = (Math.random() - 0.5) * 10;
      card.style.transform = `translate(${x}px, ${y}px)`;
    }, 2000 + idx * 500);                        // slight stagger
  });
}

/* ===================================
   BACKGROUND CIRCLE PARALLAX
=================================== */
function parallaxCircles () {
  const circles = document.querySelectorAll('.floating-elements .element');
  window.addEventListener('scroll', () => {      // fires on every scroll tick [web:151]
    const offset = window.pageYOffset;
    circles.forEach((el, i) => {
      const speed = 0.5 + i * 0.2;               // each circle drifts at a different speed
      el.style.transform = `translateY(${offset * speed}px)`;
    });
  }, { passive: true });
}

/* ===================================
   INITIALISE
=================================== */
document.addEventListener('DOMContentLoaded', () => {
  floatHeroCards();      // subtle card wobble
  parallaxCircles();     // soft parallax on background circles
});

console.log('Animations JS loaded — hero effects active ✨');
