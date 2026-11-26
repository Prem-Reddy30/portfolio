/* ===== MENU SHOW / HIDE ===== */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu) {
      navMenu.classList.remove('show');
    }
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

/* ===== SCROLL SECTIONS ACTIVE LINK & HEADER SHADOW ===== */
const sections = document.querySelectorAll('section[id]');
const header = document.getElementById('header');

const scrollActive = () => {
  const scrollY = window.scrollY;

  if (header) {
    header.classList.toggle('is-scrolled', scrollY > 12);
  }

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 90;
    const sectionId = current.getAttribute('id');
    const navLink = document.querySelector(`.nav__menu a[href="#${sectionId}"]`);

    if (!navLink) return;

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLink.classList.add('active-link');
    } else {
      navLink.classList.remove('active-link');
    }
  });
};

window.addEventListener('scroll', scrollActive, { passive: true });
scrollActive();

/* ===== SKILL BAR FILL ANIMATION ===== */
const skillBars = document.querySelectorAll('.skills__bar');
if (skillBars.length > 0 && 'IntersectionObserver' in window) {
  skillBars.forEach((bar) => {
    bar.dataset.targetWidth = bar.style.width || '0%';
    bar.style.width = '0%';
  });

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = bar.dataset.targetWidth;
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.25 }
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));
}

/* ===== SCROLL REVEAL ANIMATION ===== */
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({
    origin: 'bottom',
    distance: '28px',
    duration: 750,
    delay: 100,
    reset: false,
  });

  sr.reveal('.home__data, .home__img-wrap', { interval: 120 });
  sr.reveal('.about__img, .about__content, .timeline-card', { interval: 120 });
  sr.reveal('.skills__data, .skill-group, .research-card', { interval: 90 });
  sr.reveal('.featured-card, .project-card, .profile-card, .info-panel', { interval: 90 });
}

/* ===== GOOGLE SHEETS FORM SUBMISSION ===== */
const scriptURL =
  'https://script.google.com/macros/s/AKfycbyP_33w6EAuh0JG_XQEHhncB-JYZPu0cKSp8CsG1_Tj708AzisCCP8g9hE7-4EQcC0/exec';
const form = document.forms['submit-to-google-sheet'];
const successMessage = document.getElementById('success-message');
const errorMessage = document.getElementById('error-message');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : 'Send Message';

    if (submitBtn) {
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
    }

    if (successMessage) successMessage.hidden = true;
    if (errorMessage) errorMessage.hidden = true;

    fetch(scriptURL, {
      method: 'POST',
      body: new FormData(form),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        if (successMessage) successMessage.hidden = false;
        form.reset();
      })
      .catch((error) => {
        console.error('Error!', error.message);
        if (errorMessage) errorMessage.hidden = false;
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      });
  });
}
