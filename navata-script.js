const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const modal = document.getElementById('modal');
const modalClose = document.querySelector('.modal-close');
const scrollShapes = [...document.querySelectorAll('[data-scroll-speed]')];

let previousFocus = null;
let scrollFramePending = false;

const projects = [
  {
    img: 'Baner.png',
    cat: 'Hall Design',
    location: 'Baner',
    title: 'Baner Residence',
    desc: 'A warm, considered living space designed around natural light, comfortable textures, and practical everyday living.'
  },
  {
    img: 'nanded city bedroom.png',
    cat: 'Bedroom Design',
    location: 'Nanded City',
    title: 'Nanded City Bedroom',
    desc: 'A calm bedroom interior with a soft neutral palette, layered lighting, and tailored storage.'
  },
  {
    img: '3 BHK - Sun City road- 2022.png',
    cat: '3 BHK Interior',
    location: 'Sun City Road',
    title: 'Sun City Road Residence',
    desc: 'A cohesive home interior that balances contemporary forms with inviting finishes across a three-bedroom home.'
  },
  {
    img: '24k Opula - Pimple Nilakh.png',
    cat: 'Kitchen Design',
    location: 'Pimple Nilakh',
    title: '24K Opula Kitchen',
    desc: 'A refined kitchen design with clean lines, generous work surfaces, and thoughtful storage.'
  }
];

function closeMobileMenu() {
  if (!mobileMenu || !hamburger) return;
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Open navigation menu');
  document.body.classList.remove('menu-open');
}

function toggleMobileMenu() {
  const isOpen = mobileMenu.classList.toggle('open');
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  document.body.classList.toggle('menu-open', isOpen);
}

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', toggleMobileMenu);

  document.querySelectorAll('.mobile-menu a, nav a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', event => {
    if (mobileMenu.classList.contains('open') &&
        !mobileMenu.contains(event.target) &&
        !hamburger.contains(event.target)) {
      closeMobileMenu();
    }
  });
}

function updateScrollShapes() {
  scrollFramePending = false;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const viewportMidpoint = window.innerHeight / 2;
  scrollShapes.forEach(shape => {
    const parent = shape.parentElement;
    const bounds = parent.getBoundingClientRect();
    if (bounds.bottom < -window.innerHeight * 0.25 || bounds.top > window.innerHeight * 1.25) return;

    const sectionMidpoint = bounds.top + bounds.height / 2;
    const speed = Number(shape.dataset.scrollSpeed) || 0.08;
    const offset = (viewportMidpoint - sectionMidpoint) * speed;
    shape.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
}

function requestScrollShapeUpdate() {
  if (scrollFramePending) return;
  scrollFramePending = true;
  window.requestAnimationFrame(updateScrollShapes);
}

window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 20);
  requestScrollShapeUpdate();
}, { passive: true });

window.addEventListener('resize', requestScrollShapeUpdate, { passive: true });
requestScrollShapeUpdate();

function openModal(index, trigger) {
  const project = projects[index];
  if (!project || !modal) return;

  previousFocus = trigger || document.activeElement;
  document.getElementById('modal-img').src = project.img;
  document.getElementById('modal-img').alt = project.title;
  document.getElementById('modal-cat').textContent = project.cat;
  document.getElementById('modal-location').textContent = project.location;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-desc').textContent = project.desc;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modalClose?.focus();
}

function closeModal() {
  if (!modal || !modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  previousFocus?.focus();
}

function closeModalOutside(event) {
  if (event.target === modal) closeModal();
}

document.querySelectorAll('.portfolio-card[role="button"]').forEach(card => {
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.click();
    }
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMobileMenu();
    closeModal();
  }
});

function handleSubmit(event) {
  event.preventDefault();
  const button = document.getElementById('submitBtn');
  button.textContent = 'Sending...';
  button.disabled = true;

  setTimeout(() => {
    document.getElementById('contactForm').reset();
    button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
    button.disabled = false;
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 4000);
  }, 1200);
}
