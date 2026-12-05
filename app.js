/* ==========================================================================
   Portfolio Interactive Behavior
   - Dark/Light Theme Toggle
   - Per-Project Live Video & Screenshot Tab Switcher
   - Engineering Deep-Dive Tab Switcher
   - Image Lightbox Zoom (click any screenshot, ESC to close)
   - Scroll-Spy Active Navigation & Mobile Drawer
   - Email Copy with Toast Notification
   ========================================================================== */

(function () {
  'use strict';

  // 1. Theme Toggle
  const root = document.documentElement;
  const saved = localStorage.getItem('kmg-theme-v2');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }

  const themeBtn = document.getElementById('themeToggle');
  function syncTheme() {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-label', isLight ? '다크 모드로 전환' : '라이트 모드로 전환');
    themeBtn.title = isLight ? '다크 모드로 전환' : '라이트 모드로 전환';
    themeBtn.innerHTML = isLight
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  }
  syncTheme();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('kmg-theme-v2', next);
      syncTheme();
    });
  }

  // 2. Project Media Showcase Tabs (Video <-> Real Screenshots)
  document.querySelectorAll('.media-stage').forEach((stage) => {
    const tabs = stage.querySelectorAll('.media-tab');
    const panes = stage.querySelectorAll('.media-pane');
    const video = stage.querySelector('video');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.target;
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        panes.forEach((p) => {
          const isMatch = p.dataset.pane === target;
          p.classList.toggle('active', isMatch);
        });
        if (video) {
          if (target === 'video') {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      });
    });
  });

  // 3. Engineering Deep-Dive Tabs
  const engTabs = document.querySelectorAll('.eng-tab');
  const engPanels = document.querySelectorAll('.eng-panel');

  engTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      engTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      engPanels.forEach((p) => p.classList.toggle('active', p.id === targetId));
    });
  });

  // 4. Image Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.zoomable').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 5. Mobile Drawer & Global ESC
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('open')) closeLightbox();
      if (drawer && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        if (menuBtn) {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.focus();
        }
      }
    }
  });

  // 6. Scroll-Spy Active Nav
  const sections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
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
      { rootMargin: '-32% 0px -58% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => io.observe(s));
  }

  // 7. Copy Email Toast
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let timer = null;

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'kang834130@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {}
      if (toast) {
        toast.textContent = `이메일 주소(${email})가 복사되었습니다.`;
        toast.classList.add('show');
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove('show'), 2300);
      }
    });
  }
})();
