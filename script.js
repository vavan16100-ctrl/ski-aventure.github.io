const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle?.classList.remove('open');
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

const revealElements = document.querySelectorAll('.reveal:not(.hero .reveal)');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealElements.forEach(element => revealObserver.observe(element));

const sections = document.querySelectorAll('main section[id], header[id]');
const navItems = document.querySelectorAll('.nav-links a');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55%', threshold: 0 });
sections.forEach(section => navObserver.observe(section));

const details = document.querySelectorAll('.advice-list details');
details.forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      details.forEach(other => { if (other !== detail) other.open = false; });
    }
  });
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('img');
const closeLightbox = () => {
  lightbox?.classList.remove('open');
  document.body.style.overflow = '';
};

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img')?.alt || 'Photo de montagne';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

const contactForm = document.querySelector('#contactForm');
contactForm?.addEventListener('submit', event => {
  event.preventEvent ? event.preventEvent() : event.preventDefault();
  const status = contactForm.querySelector('.form-status');
  status.textContent = 'Merci ! Votre demande a bien été préparée.';
  contactForm.reset();
});
