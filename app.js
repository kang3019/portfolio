/* ==========================================================================
   Portfolio Interactive Behavior
   - Theme Toggle (Dark/Light with localStorage persistence)
   - Hero System Spec Tab Switcher (ARIA tabs + keyboard support)
   - Engineering Deep-Dive Category Filter
   - Scroll-Spy Active Navigation Highlight
   - Mobile Navigation Drawer
   - Email Copy with Accessible Toast Feedback
   ========================================================================== */

(function () {
  'use strict';

  // 1. Theme Persistence & Toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('kmg-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  const themeBtn = document.getElementById('themeToggle');
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-label', isLight ? '다크 모드로 전환' : '라이트 모드로 전환');
    themeBtn.title = isLight ? '다크 모드로 전환' : '라이트 모드로 전환';
    themeBtn.innerHTML = isLight
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  }
  syncThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('kmg-portfolio-theme', next);
      syncThemeIcon();
    });
  }

  // 2. Hero Spec Panel Tabs
  const specTabs = document.querySelectorAll('.spec-tab');
  const specPanes = document.querySelectorAll('.spec-pane');

  specTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      specTabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
      specPanes.forEach((p) => p.classList.remove('active'));
      tab.setAttribute('aria-selected', 'true');
      const pane = document.getElementById(targetId);
      if (pane) pane.classList.add('active');
    });
  });

  // 3. Engineering Deep-Dive Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const engCards = document.querySelectorAll('.eng-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      engCards.forEach((card) => {
        const cardCat = card.dataset.category || '';
        const visible = category === 'all' || cardCat.includes(category);
        card.classList.toggle('hidden', !visible);
      });
    });
  });

  // 4. Mobile Drawer Menu
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // 5. Scroll-Spy for Main Navigation
  const sections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 6. Copy Email with Toast Notification
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'kang834130@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`이메일 주소(${email})가 복사되었습니다.`);
      } catch {
        showToast(`이메일: ${email}`);
      }
    });
  }
})();
