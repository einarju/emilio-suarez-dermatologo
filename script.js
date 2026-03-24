/* ============================================================
   Dr. Emilio Suárez Martín — Dermatólogo Madrid
   Main Script
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     NAVBAR — scroll state
  ---------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();


  /* ----------------------------------------------------------
     MOBILE MENU
  ---------------------------------------------------------- */
  const burgerBtn  = document.getElementById('burgerBtn');
  const navPanel   = document.getElementById('navPanel');
  const navOverlay = document.getElementById('navOverlay');
  const panelLinks = document.querySelectorAll('.panel-link');

  function openMenu() {
    navPanel.classList.add('open');
    navOverlay.classList.add('visible');
    navOverlay.style.display = 'block';
    burgerBtn.classList.add('open');
    burgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navPanel.classList.remove('open');
    navOverlay.classList.remove('visible');
    burgerBtn.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Hide overlay after transition ends
    navOverlay.addEventListener('transitionend', function handler() {
      navOverlay.style.display = '';
      navOverlay.removeEventListener('transitionend', handler);
    });
  }

  burgerBtn.addEventListener('click', function () {
    if (navPanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close when any panel link is clicked
  panelLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close when overlay is clicked
  navOverlay.addEventListener('click', closeMenu);

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navPanel.classList.contains('open')) {
      closeMenu();
    }
  });


  /* ----------------------------------------------------------
     SMOOTH SCROLL for all anchor links
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navbarHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 8;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* ----------------------------------------------------------
     SCROLL ANIMATIONS — Intersection Observer
  ---------------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all immediately
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }


  /* ----------------------------------------------------------
     ACTIVE NAV LINK — highlight on scroll
  ---------------------------------------------------------- */
  const sections   = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('#navLinksDesktop a[href^="#"]');

  function setActiveLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 60;

    sections.forEach(function (section) {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        const id = section.getAttribute('id');
        desktopLinks.forEach(function (link) {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active-link');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

})();
