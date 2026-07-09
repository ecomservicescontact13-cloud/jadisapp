/* =========================================================
   JADIS — Landing Page Interactions
   ========================================================= */

(function () {
  'use strict';

  // ── 1. Icons ──
  if (window.lucide) {
    lucide.createIcons();
  }

  // ── 2. Theme toggle ──
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const storedTheme = localStorage.getItem('jadis-theme');

  function applyTheme(theme) {
    if (theme === 'dark') {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
    }
  }

  if (storedTheme) {
    applyTheme(storedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = html.getAttribute('data-theme') === 'dark';
      const next = isDark ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('jadis-theme', next);
      // Re-render icons to swap sun/moon
      if (window.lucide) {
        lucide.createIcons();
      }
    });
  }

  // ── 3. Header background on scroll ──
  const header = document.getElementById('main-header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ── 4. Scroll reveal ──
  const revealElements = document.querySelectorAll('.reveal');
  const noReveal = window.location.search.includes('noreveal=1');

  if (noReveal) {
    revealElements.forEach((el) => el.classList.add('visible'));
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // ── 5. Modal ──
  window.openModal = function () {
    const modal = document.getElementById('email-modal');
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const emailInput = document.getElementById('modal-email');
    if (emailInput) setTimeout(() => emailInput.focus(), 100);
  };

  window.closeModal = function () {
    const modal = document.getElementById('email-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  const modalBackdrop = document.getElementById('email-modal');
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ── 6. Form handling ──
  window.handleJoin = function (event) {
    event.preventDefault();
    const form = event.target;
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput ? emailInput.value.trim() : '';

    if (!email) return;

    // Simuler l'envoi
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="animate-spin inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full"></span>';

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        // Si dans la modale, afficher le succès
        const modalSuccess = document.getElementById('modal-success');
        const modalForm = document.getElementById('modal-form');
        if (modalForm && form.id === 'modal-form' && modalSuccess) {
          modalForm.classList.add('hidden');
          modalSuccess.classList.remove('hidden');
        }

        // Réinitialiser
        form.reset();

        // Notifier dans la console (remplacer par un appel API réel)
        console.log('[JADIS] Nouvelle inscription :', email);
      }, 1200);
    }
  };

  // ── 7. Falling petals (jardin vivant) ──
  const petalsContainer = document.getElementById('petals');
  if (petalsContainer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const colors = ['#3a8f6d', '#5aaa8a', '#fb6f9a', '#fda4bb', '#d0a47f'];
    const petalCount = 18;

    function createPetal() {
      const petal = document.createElement('div');
      petal.classList.add('petal');
      const size = Math.random() * 8 + 6;
      const left = Math.random() * 100;
      const duration = Math.random() * 12 + 10;
      const delay = Math.random() * 8;
      const color = colors[Math.floor(Math.random() * colors.length)];

      petal.style.width = `${size}px`;
      petal.style.height = `${size}px`;
      petal.style.left = `${left}%`;
      petal.style.backgroundColor = color;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `-${delay}s`;
      petalsContainer.appendChild(petal);
    }

    for (let i = 0; i < petalCount; i++) {
      createPetal();
    }
  }

  // ── 8. Smooth anchor offset for fixed header ──
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });
})();
