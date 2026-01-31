// contact.js
// requires: gsap, ScrollTrigger, AOS (loaded via <script defer> in the page)

document.addEventListener('DOMContentLoaded', () => {
  // 1) Preloader hide
  const pre = document.getElementById('preloader');
  if (pre) {
    setTimeout(() => {
      pre.style.opacity = '0';
      setTimeout(() => pre.remove(), 450);
    }, 600);
  }

  // 2) Init AOS
  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      easing: 'ease-out-cubic',
    });
  }

  // 3) Init GSAP ScrollTrigger (parallax and subtle motion)
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Parallax for hero left & right
    gsap.to('.hero-left', {
      y: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-right', {
      y: 10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Floating decorations gentle motion
    gsap.to('.floating-decor .dot', {
      y: (i) => (i % 2 ? 8 : -6),
      x: (i) => (i % 2 ? -6 : 6),
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Reveal animations for stats numbers
    ScrollTrigger.create({
      trigger: '.stats-card',
      start: 'top 80%',
      onEnter: () => startCounters()
    });
  } // end gsap

  // 4) Animated counters
  function startCounters() {
    const nums = document.querySelectorAll('.stat .num');
    nums.forEach(el => {
      const target = parseInt(el.dataset.target.replace('+','')) || 0;
      const duration = 1600;
      const start = 0;
      const startTime = performance.now();
      function tick(now){
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * (target - start) + start);
        el.textContent = value.toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else {
          // keep suffix if needed
          if (el.dataset.target.includes('+')) el.textContent = `${target.toLocaleString()}+`;
        }
      }
      requestAnimationFrame(tick);
    });
  }

  // 5) FAQ accordion (accessible)
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // close other items (optional single-open behavior)
      document.querySelectorAll('.faq-q').forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        const next = b.nextElementSibling;
        if (next) next.style.maxHeight = null;
      });

      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = btn.nextElementSibling;
      if (!expanded && panel) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else if (panel) {
        panel.style.maxHeight = null;
      }
    });
  });

  // 6) Testimonials drag support for touch (small UX improvement)
  (function enableCarouselDrag(){
    const carousel = document.querySelector('.test-carousel');
    if (!carousel) return;
    let isDown=false, startX, scrollLeft;
    carousel.addEventListener('mousedown', e => { isDown=true; carousel.classList.add('dragging'); startX = e.pageX - carousel.offsetLeft; scrollLeft = carousel.scrollLeft; });
    carousel.addEventListener('mouseleave', ()=> { isDown=false; carousel.classList.remove('dragging'); });
    carousel.addEventListener('mouseup', ()=> { isDown=false; carousel.classList.remove('dragging'); });
    carousel.addEventListener('mousemove', e => {
      if(!isDown) return;
      e.preventDefault();
      const x = e.pageX - carousel.offsetLeft;
      const walk = (x - startX) * 1; // scroll-fast
      carousel.scrollLeft = scrollLeft - walk;
    });
    // touch
    let startTouchX = 0, touchStartScroll = 0;
    carousel.addEventListener('touchstart', e => { startTouchX = e.touches[0].pageX; touchStartScroll = carousel.scrollLeft; });
    carousel.addEventListener('touchmove', e => {
      const x = e.touches[0].pageX; carousel.scrollLeft = touchStartScroll - (x - startTouchX);
    });
  })();

  // 7) Contact form handling (AJAX stub - replace URL with your backend)
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('sendBtn');
  const formNotice = document.getElementById('formNotice');

  if (form) {
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      if (!sendBtn) return;
      sendBtn.disabled = true;
      sendBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending...`;

      // collect form data
      const data = {
        firstName: form.firstName.value.trim(),
        lastName: form.lastName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        course: form.course.value.trim(),
        message: form.message.value.trim()
      };

      // simple front-end validation
      if (!data.email || !data.message) {
        showNotice('Please fill required fields.', true);
        sendBtn.disabled = false;
        sendBtn.innerHTML = `<i class="fas fa-paper-plane"></i> Send Message`;
        return;
      }

      // TODO: Replace with actual POST endpoint:
      // e.g. const res = await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) });
      // For now, simulate network
      setTimeout(() => {
        showNotice('Thanks! Your message has been received. We will get back to you within one business day.', false);
        sendBtn.disabled = false;
        sendBtn.innerHTML = `<i class="fas fa-paper-plane"></i> Send Message`;
        form.reset();
      }, 900);
    });
  }

  function showNotice(msg, isError=false){
    if (!formNotice) return;
    formNotice.hidden = false;
    formNotice.textContent = msg;
    formNotice.style.background = isError ? 'rgba(255,220,220,0.9)' : 'rgba(102,126,234,0.08)';
    formNotice.style.color = isError ? '#a00' : 'var(--accent-2)';
    setTimeout(()=> {
      formNotice.hidden = true;
    }, 6000);
  }

  // 8) Download brochure button (example file link)
  const downloadBtn = document.getElementById('downloadBrochure');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Update path to your brochure PDF file
      const pdf = '/assets/SoftTech-Brochure.pdf';
      window.open(pdf, '_blank');
    });
  }

  // small accessibility: ensure aria-expanded panels that are open have height set on load
  document.querySelectorAll('.faq-q[aria-expanded="true"]').forEach(btn => {
    const panel = btn.nextElementSibling;
    if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
  });
});
