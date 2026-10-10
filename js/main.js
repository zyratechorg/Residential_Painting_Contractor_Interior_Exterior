/**
 * THE COLOR ATELIER — GLOBAL APPLICATION SCRIPT
 * Handles navigation, drawer menu (≤ 1024px), animations, icons, and shared helpers.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initThemeToggle();
  initRtlToggle();
  initLucideIcons();
  initAOS();
  initHeaderScroll();
  initActiveNavLink();
  initFAQAccordion();
});

/**
 * Dark / Light Theme Toggle Engine
 */
function initThemeToggle() {
  const themeBtns = document.querySelectorAll('.btn-theme-toggle');
  const savedTheme = localStorage.getItem('atelier_theme') || 'light';
  
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateThemeIcons('dark');
  }

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      if (newTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      
      localStorage.setItem('atelier_theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });
}

function updateThemeIcons(theme) {
  const themeBtns = document.querySelectorAll('.btn-theme-toggle');
  themeBtns.forEach(btn => {
    const icon = btn.querySelector('i');
    if (icon) {
      icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    }
  });
  if (window.lucide) window.lucide.createIcons();
}

/**
 * RTL / LTR Direction Toggle Engine
 */
function initRtlToggle() {
  const rtlBtns = document.querySelectorAll('.btn-rtl-toggle');
  const savedDir = localStorage.getItem('atelier_dir') || 'ltr';

  if (savedDir === 'rtl') {
    document.documentElement.setAttribute('dir', 'rtl');
    updateRtlLabel('LTR');
  }

  rtlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir');
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';

      if (newDir === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
        updateRtlLabel('LTR');
      } else {
        document.documentElement.removeAttribute('dir');
        updateRtlLabel('RTL');
      }

      localStorage.setItem('atelier_dir', newDir);
    });
  });
}

function updateRtlLabel(label) {
  const rtlLabels = document.querySelectorAll('.rtl-btn-text');
  rtlLabels.forEach(el => {
    el.textContent = label;
  });
}

/**
 * Mobile / Tablet Drawer Navigation (Strictly ≤ 1024px)
 */
function initNavigation() {
  const hamburgerBtn = document.getElementById('hamburgerToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-cta-btn');

  if (!hamburgerBtn || !mobileDrawer) return;

  function toggleMenu() {
    const isOpen = mobileDrawer.classList.toggle('open');
    hamburgerBtn.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMenu() {
    mobileDrawer.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', toggleMenu);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      closeMenu();
    }
  });

  // Close on resize if > 1024px
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && mobileDrawer.classList.contains('open')) {
      closeMenu();
    }
  });
}

/**
 * Header Scroll Effect
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/**
 * Highlight Active Navigation Link
 */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/**
 * Lucide Icons Initializer
 */
function initLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * AOS (Animate on Scroll) Initializer
 */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }
}

/**
 * FAQ Accordion Initializer
 */
function initFAQAccordion() {
  const faqHeaders = document.querySelectorAll('.faq-header');
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.closest('.faq-item');
      if (!parent) return;
      const wasActive = parent.classList.contains('active');

      const group = parent.closest('.faq-card-group');
      if (group) {
        group.querySelectorAll('.faq-item').forEach(item => {
          if (item !== parent) item.classList.remove('active');
        });
      }

      parent.classList.toggle('active', !wasActive);
    });
  });
}
