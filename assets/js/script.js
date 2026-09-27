const body = document.body;
const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const revealItems = document.querySelectorAll('.reveal');
const backToTopButton = document.querySelector('.back-to-top');

const updateHeaderState = () => {
  const isScrolled = window.scrollY > 20;
  body.classList.toggle('scrolled', isScrolled);
  header.classList.toggle('scrolled', isScrolled);
};

const scrollToHome = (event) => {
  if (event) {
    event.preventDefault();
  }

  const target = document.getElementById('home');

  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

const toggleMobileNav = () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
};

const updateBackToTop = () => {
  if (!backToTopButton) return;
  backToTopButton.classList.toggle('visible', window.scrollY > 250);
};

window.addEventListener('scroll', () => {
  updateHeaderState();
  updateBackToTop();
});
updateHeaderState();
updateBackToTop();

navToggle?.addEventListener('click', toggleMobileNav);

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');

    if (link.getAttribute('href') === '#home') {
      scrollToHome();
    }
  });
});

document.querySelectorAll('.brand, a[href="#home"]').forEach((el) => {
  el.addEventListener('click', (event) => {
    scrollToHome(event);
  });
});

backToTopButton?.addEventListener('click', scrollToHome);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll('.year').forEach((el) => {
  const currentYear = new Date().getFullYear();
  if (el.textContent.trim() === '2026') {
    el.textContent = String(currentYear);
  }
});
