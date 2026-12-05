/* ==========================================================================
   Portfolio Interactive Behavior
   - Theme Toggle (Dark/Light with localStorage persistence)
   - Hero System Spec Tab Switcher (ARIA tabs)
   - Interactive Fanned Skill Deck -> Evidence Row Highlighting
   - Quick Preview Modal (with ESC & backdrop close)
   - Engineering Deep-Dive Category Filter
   - Scroll-Spy Active Navigation & Mobile Drawer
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

  // 3. Interactive Fanned Skill Card Deck -> Evidence Highlight
  const deckCards = document.querySelectorAll('.deck-card');
  const stackRows = document.querySelectorAll('.stack-row');

  deckCards.forEach((card) => {
    card.addEventListener('click', () => {
      const targetId = card.dataset.stackTarget;
      deckCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      stackRows.forEach((row) => {
        row.classList.toggle('is-highlighted', row.id === targetId);
      });
    });
  });

  // 4. Quick Preview Modal for Projects
  const PREVIEW_DATA = {
    coachfit: {
      badge: 'CASE 01 · FULL-STACK & AI BACKEND',
      title: 'CoachFit — 하이브리드 AI 피트니스 코칭 플랫폼',
      detailUrl: 'case-study/coachfit.html',
      githubUrl: 'https://github.com/kang3019/coach-fit',
      items: [
        ['PROBLEM', '고정 루틴의 한계 + 상용 LLM 단순 연동 시 과금 폭증·응답 지연·API 장애 전면 중단 문제'],
        ['MY ROLE (강민권 · 122커밋 / PR 96건)', 'ADR-0004 FastAPI 단일 백엔드 통합, Flutter 기간 차트·입력 검증·세션 자동 복구, GitHub Actions OpenSSH 자동 배포, KAICTS 2026 논문 공동 집필'],
        ['ARCHITECTURE & GUARD', 'EC2 t2.micro(1GB RAM) 단일 FastAPI(:8000) + SQLAlchemy(SQLite/PostgreSQL) + AiRateLimiter(10/분·100/일·300/서버) + SHA-256 CoachingCache'],
        ['VERIFIED RESULT', 'KAICTS 2026 구두발표(Oral) 논문 등재 · 정상/캐시/429/장애 4대 시나리오 검증(예외 시 HTTP 500 없이 15ms 이내 스키마 응답)'],
      ],
    },
    slay: {
      badge: 'CASE 02 · CLEAN ARCHITECTURE & TDD',
      title: 'Slay the Flutter — 4계층 아키텍처 덱빌딩 로그라이크',
      detailUrl: 'case-study/slay-the-flutter.html',
      githubUrl: 'https://github.com/kang3019/slay-the-flutter',
      items: [
        ['PROBLEM', '전투·상태이상·유물·12층 DAG 맵 규칙이 UI 위젯과 결합되면 자동화 테스트가 불가능해지는 구조적 문제'],
        ['ARCHITECTURE', 'Presentation → Application(Riverpod) → Domain(Pure Dart, Zero Flutter Import) ← Data(SharedPreferences) 4계층 단방향 분리'],
        ['KEY DECISION (ADR-0005)', 'CustomPaint + computeNodePositions(nodes, size) 순수 함수를 Painter와 GestureDetector의 단일 진실 원천(SSOT)으로 공유'],
        ['VERIFIED RESULT', 'flutter test 446개 전량 통과 · flutter analyze 경고 0건 · 카드 30(60)종·유물 20종·ADR 5건 문서화'],
      ],
    },
    campus: {
      badge: 'CASE 03 · UNITY 6 CORE & EXHIBITION',
      title: '지각 5분전 (CampusRun) — 10/16 축제 부스 전시 3D 아케이드',
      detailUrl: 'case-study/campusrun.html',
      githubUrl: 'https://github.com/kang3019/CampusRun',
      items: [
        ['GOAL', '2026.10.16 신구대 소프트웨어학과 축제 부스 현장 1분 회전율 중심의 직관적 3D 탭 액션 게임'],
        ['MY ROLE (4인 팀 메인 개발자 Core)', '1×1 그리드 홉 이동(GridPlayerController), 절차적 무한 레인 스포너(LaneManager), 충돌 판정·로컬 TOP 5 랭킹 연동, GitHub 통합 총괄'],
        ['OPTIMIZATION', 'GameEvents 정적 이벤트 버스로 결합도 분리 + Vehicle/Track Object Pooling으로 GC 스파이크 제거 및 120fps 타깃 최적화'],
        ['EXHIBITION', '6대 캠퍼스 장애물 기믹(킥보드·셔틀·널판지·지상철·지각생·매의눈) + 로컬 TOP 5 & 현장 화이트보드 듀얼 랭킹 운영'],
      ],
    },
  };

  const modal = document.getElementById('previewModal');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalContent = document.getElementById('modalContent');
  const modalDetailLink = document.getElementById('modalDetailLink');
  const modalGithubLink = document.getElementById('modalGithubLink');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  let lastTrigger = null;

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll('.preview-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = PREVIEW_DATA[btn.dataset.preview];
      if (!data || !modal) return;
      lastTrigger = btn;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalDetailLink.href = data.detailUrl;
      modalGithubLink.href = data.githubUrl;
      modalContent.innerHTML = data.items
        .map(([k, v]) => `<div class="modal-kv"><strong>${k}</strong>${v}</div>`)
        .join('');
      modal.hidden = false;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      modalCloseBtn.focus();
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 5. Engineering Deep-Dive Filter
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

  // 6. Mobile Drawer Menu & Global ESC Handler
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
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('open')) closeModal();
      if (drawer && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        if (menuBtn) {
          menuBtn.setAttribute('aria-expanded', 'false');
          menuBtn.focus();
        }
      }
    }
  });

  // 7. Scroll-Spy for Main Navigation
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

  // 8. Copy Email with Toast Notification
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
