/* ==========================================================================
   Portfolio Interactive Behavior (v3)
   - Scroll Reading Progress Bar & Safe Scroll-Reveal Choreography
   - Dark / Light Theme Toggle
   - Hero Interactive Proof Deck Switcher
   - Per-Project Live Video & Screenshot Tab Switcher
   - Playable Slay the Flutter Modal Launcher (lazy iframe)
   - Live CoachFit AI Cost Guard & 15ms Fallback Simulator
   - Engineering ADR Tab Switcher & Image Lightbox
   - Scroll-Spy Active Navigation, Mobile Drawer & Email Copy Toast
   ========================================================================== */

(function () {
  'use strict';

  // 1. Theme Toggle
  const root = document.documentElement;
  const saved = localStorage.getItem('kmg-theme-v3');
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
      localStorage.setItem('kmg-theme-v3', next);
      syncTheme();
    });
  }

  // 2. Top Scroll Progress Bar
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
    progressBar.style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 3. Safe Scroll-Reveal (Disabled automatically for tall full-page screenshots, deep hashes, or reduced-motion)
  const revealEls = document.querySelectorAll('[data-reveal]');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFullPageCapture = window.innerHeight > 1800;

  if (revealEls.length && !reduceMotion && !isFullPageCapture && !window.location.hash && 'IntersectionObserver' in window) {
    document.body.classList.add('reveal-enabled');
    const revIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revIO.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.02 }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('is-visible');
      } else {
        revIO.observe(el);
      }
    });
  }

  // 3b. Tasteful Micro-Motion: Cursor Spotlight + Hero Metric Count-up
  if (!reduceMotion && !isFullPageCapture) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });

    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      if (!target) return;
      const start = performance.now();
      const duration = 700;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toString();
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // 4. Hero Interactive Proof Deck Tabs
  const deckTabs = document.querySelectorAll('.deck-tab');
  const deckPanes = document.querySelectorAll('.deck-pane');
  deckTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.deck;
      deckTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      deckPanes.forEach((p) => p.classList.toggle('active', p.dataset.deckPane === key));
    });
  });

  // 5. Project Media Showcase Tabs (Video <-> Real Screenshots)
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

  // 6. Playable Slay the Flutter Modal Launcher
  const demoModal = document.getElementById('demoModal');
  const demoFrame = document.getElementById('demoModalFrame');
  const demoClose = document.getElementById('demoModalClose');
  const demoPath = document.body.dataset.slayDemo || 'demos/slay/index.html';

  function openDemoModal() {
    if (!demoModal || !demoFrame) return;
    if (demoFrame.getAttribute('src') === 'about:blank') {
      demoFrame.setAttribute('src', demoPath);
    }
    demoModal.hidden = false;
    demoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (demoClose) demoClose.focus();
  }

  function closeDemoModal() {
    if (!demoModal) return;
    demoModal.classList.remove('open');
    demoModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-slay').forEach((btn) => {
    btn.addEventListener('click', openDemoModal);
  });
  if (demoClose) demoClose.addEventListener('click', closeDemoModal);
  if (demoModal) {
    demoModal.addEventListener('click', (e) => {
      if (e.target === demoModal) closeDemoModal();
    });
  }

  // 7. Live CoachFit AI Cost Guard & 15ms Fallback Simulator
  const simBtns = document.querySelectorAll('.sim-btn');
  const simBurstBtn = document.getElementById('simBurstBtn');
  const simResetBtn = document.getElementById('simResetBtn');
  const simBadge = document.getElementById('simBadge');
  const simLatency = document.getElementById('simLatency');
  const simLatBar = document.getElementById('simLatBar');
  const simHash = document.getElementById('simHash');
  const simEngine = document.getElementById('simEngine');
  const sim500 = document.getElementById('sim500');
  const simJson = document.getElementById('simJson');
  const simTrace = document.getElementById('simTrace');
  const meterMinText = document.getElementById('meterMinText');
  const meterMinBar = document.getElementById('meterMinBar');
  const meterSavedText = document.getElementById('meterSavedText');
  const meterSavedBar = document.getElementById('meterSavedBar');

  if (simBtns.length && simBadge && simJson) {
    const state = { minCount: 1, savedCalls: 0 };

    function renderMeters() {
      const clamped = Math.min(10, state.minCount);
      if (meterMinText) meterMinText.textContent = `${state.minCount} / 10`;
      if (meterMinBar) {
        meterMinBar.style.width = `${Math.min(100, (clamped / 10) * 100)}%`;
        meterMinBar.style.background = state.minCount >= 10 ? '#ef4444' : 'var(--accent)';
      }
      if (meterSavedText) meterSavedText.textContent = `${state.savedCalls}회 절감`;
      if (meterSavedBar) meterSavedBar.style.width = `${Math.min(100, state.savedCalls * 20)}%`;
    }

    function runScenario(type) {
      simBtns.forEach((b) => b.classList.toggle('active', b.dataset.sim === type));
      simBadge.className = 'http-badge';

      if (type === 'normal') {
        state.minCount = Math.min(10, state.minCount + 1);
        simBadge.classList.add('is-ok');
        simBadge.textContent = 'HTTP 200 · BEDROCK HAIKU';
        simLatency.textContent = 'latency: 642ms · cost: ~$0.0004';
        if (simLatBar) { simLatBar.style.width = '68%'; simLatBar.style.background = '#4ade80'; }
        simHash.textContent = '8f3a91c4e2…';
        simEngine.textContent = 'claude-3.5-haiku';
        sim500.textContent = '0건 (안정)';
        simJson.textContent = JSON.stringify(
          {
            status: 'ok',
            source: 'bedrock:claude-3.5-haiku',
            cached: false,
            condition: '좋음 · 후면 집중',
            target_muscles: ['latissimus_dorsi', 'rear_deltoid', 'hamstrings'],
            routine: [
              { exercise: '풀업 / 랫풀다운', sets: 4, reps: '8-10' },
              { exercise: '바벨 로우', sets: 4, reps: '10' },
              { exercise: '루마니안 데드리프트', sets: 4, reps: '8' }
            ]
          },
          null,
          2
        );
        simTrace.textContent = `[TRACE] AiRateLimiter pass (${state.minCount}/10) → Cache miss → Bedrock Haiku 200 → CoachingCache.set()`;
      } else if (type === 'cache') {
        state.savedCalls += 1;
        simBadge.classList.add('is-cache');
        simBadge.textContent = 'HTTP 200 · SHA-256 CACHE HIT';
        simLatency.textContent = 'latency: 0.4ms · cost: $0.0000';
        if (simLatBar) { simLatBar.style.width = '4%'; simLatBar.style.background = '#38bdf8'; }
        simHash.textContent = '8f3a91c4 (HIT)';
        simEngine.textContent = 'CoachingCache (RAM)';
        sim500.textContent = '0건 (안정)';
        simJson.textContent = JSON.stringify(
          {
            status: 'ok',
            source: 'cache:sha256_daily_fingerprint',
            cached: true,
            api_calls_avoided: state.savedCalls,
            target_muscles: ['latissimus_dorsi', 'rear_deltoid', 'hamstrings'],
            routine: [
              { exercise: '풀업 / 랫풀다운', sets: 4, reps: '8-10' },
              { exercise: '바벨 로우', sets: 4, reps: '10' },
              { exercise: '루마니안 데드리프트', sets: 4, reps: '8' }
            ]
          },
          null,
          2
        );
        simTrace.textContent = '[TRACE] SHA-256 fingerprint matched today key → Skipped Bedrock API → Returned cached routine in 0.4ms';
      } else if (type === 'ratelimit') {
        state.minCount = 10;
        state.savedCalls += 1;
        simBadge.classList.add('is-limit');
        simBadge.textContent = 'HTTP 429 · TOO MANY REQUESTS';
        simLatency.textContent = 'latency: 0.8ms · cost: $0.0000';
        if (simLatBar) { simLatBar.style.width = '6%'; simLatBar.style.background = '#f87171'; }
        simHash.textContent = 'blocked_before_llm';
        simEngine.textContent = 'AiRateLimiter (Lock)';
        sim500.textContent = '0건 (선제 차단)';
        simJson.textContent = JSON.stringify(
          {
            status: 429,
            error: 'AI_RATE_LIMIT_EXCEEDED',
            detail: '분당 AI 코칭 요청 한도(10회/분)를 초과했습니다. 잠시 후 다시 시도해 주세요.',
            limits: { per_minute: '10/10', per_day_user: '100', per_day_global: '300' },
            retry_after_sec: 42
          },
          null,
          2
        );
        simTrace.textContent = '[TRACE] threading.Lock sliding-window full (10/10 in 60s) → Blocked before Bedrock call (HTTP 429)';
      } else if (type === 'fallback') {
        simBadge.classList.add('is-fallback');
        simBadge.textContent = 'HTTP 200 · RULE-BASED FALLBACK';
        simLatency.textContent = 'latency: 11.8ms (<15ms) · HTTP 500: 0';
        if (simLatBar) { simLatBar.style.width = '14%'; simLatBar.style.background = '#fbbf24'; }
        simHash.textContent = 'fallback_schema_v1';
        simEngine.textContent = 'RuleFallbackEngine';
        sim500.textContent = '0건 (무중단)';
        simJson.textContent = JSON.stringify(
          {
            status: 'ok',
            source: 'fallback:rule_based_engine',
            fallback_reason: 'BedrockTimeoutError / MissingCredentials',
            response_time_ms: 11.8,
            schema_compatible: true,
            target_muscles: ['pectoralis_major', 'anterior_deltoid', 'triceps'],
            routine: [
              { exercise: '푸시업 / 벤치프레스', sets: 3, reps: '10-12' },
              { exercise: '덤벨 숄더프레스', sets: 3, reps: '10' },
              { exercise: '플랭크 코어 안정화', sets: 3, reps: '45sec' }
            ]
          },
          null,
          2
        );
        simTrace.textContent = '[TRACE] Bedrock API exception caught → Defensive parser + RuleFallbackEngine returned identical JSON schema in 11.8ms';
      }

      renderMeters();
    }

    simBtns.forEach((btn) => {
      btn.addEventListener('click', () => runScenario(btn.dataset.sim));
    });

    if (simBurstBtn) {
      simBurstBtn.addEventListener('click', () => {
        state.minCount += 5;
        if (state.minCount >= 10) {
          runScenario('ratelimit');
        } else {
          runScenario('normal');
        }
      });
    }

    if (simResetBtn) {
      simResetBtn.addEventListener('click', () => {
        state.minCount = 0;
        state.savedCalls = 0;
        runScenario('normal');
      });
    }

    renderMeters();
  }

  // 8. Engineering Deep-Dive Tabs
  const engTabs = document.querySelectorAll('.eng-tab');
  const engPanels = document.querySelectorAll('.eng-panel');

  engTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');
      engTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      engPanels.forEach((p) => p.classList.toggle('active', p.id === targetId));
    });
  });

  // 9. Image Lightbox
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

  // 10. Mobile Drawer & Global ESC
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
      if (demoModal && demoModal.classList.contains('open')) closeDemoModal();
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

  // 11. Scroll-Spy Active Nav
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
      { rootMargin: '-30% 0px -58% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => io.observe(s));
  }

  // 12. Copy Email Toast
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
