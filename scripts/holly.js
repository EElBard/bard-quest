import {
  HOLLY_CATALOG_TABS,
  HOLLY_CATALOG_ENTRIES,
  HOLLY_EXPERIENCE,
  HOLLY_SHELF_SPINES,
} from '../data/holly-portfolio.js';

const STORAGE_KEY = 'color-scheme';

/* ── 1. Two-State Daytime / Starry Storyroom Theme Toggle ──────────────── */

function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById('theme-toggle');
  if (!meta || !toggleBtn) return;

  const getStored = () => {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  };

  const syncThemeColor = (scheme) => {
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      if (scheme === 'dark') {
        m.content = '#14192b';
      } else if (scheme === 'light') {
        m.content = '#fffaf0';
      } else if (m.dataset.themeDefault) {
        m.content = m.dataset.themeDefault;
      }
    });
  };

  const applyMeta = (scheme) => {
    meta.content = scheme ?? 'light dark';
    syncThemeColor(scheme);
  };

  toggleBtn.addEventListener('click', () => {
    const systemPref = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const currentRendered = getStored() ?? systemPref;
    const target = currentRendered === 'dark' ? 'light' : 'dark';

    try {
      if (target === systemPref) {
        localStorage.removeItem(STORAGE_KEY);
        applyMeta(null);
      } else {
        localStorage.setItem(STORAGE_KEY, target);
        applyMeta(target);
      }
    } catch {
      applyMeta(target);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applyMeta(getStored());
    }
  });
}

/* ── 2. Responsive Mobile Navigation Disclosure ────────────────────────── */

function initMobileNav() {
  const btn = document.getElementById('mobile-nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!btn || !nav) return;

  const mq = matchMedia('(max-width: 880px)');

  const sync = () => {
    if (mq.matches) {
      nav.hidden = btn.getAttribute('aria-expanded') !== 'true';
    } else {
      nav.hidden = false;
      btn.setAttribute('aria-expanded', 'false');
    }
  };

  sync();
  mq.addEventListener('change', sync);

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.hidden = expanded;
  });

  nav.addEventListener('click', (e) => {
    if (mq.matches && e.target.closest('a')) {
      btn.setAttribute('aria-expanded', 'false');
      nav.hidden = true;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mq.matches && btn.getAttribute('aria-expanded') === 'true') {
      btn.setAttribute('aria-expanded', 'false');
      nav.hidden = true;
      btn.focus();
    }
  });
}

/* ── 3. Helpers & Playful Category SVG Icons ───────────────────────────── */

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getCategoryIcon(category) {
  switch (category) {
    case 'programs':
      // Open storybook icon
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a3 3 0 0 1 2 1 3 3 0 0 1 2-1h5.5A2.5 2.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14a3 3 0 0 0-2 1 3 3 0 0 0-2-1H3.5A1.5 1.5 0 0 1 2 18.5z"/><path d="M12 4v16"/></svg>`;
    case 'escape-rooms':
      // Playful puzzle key icon
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="12" r="4.5"/><path d="M12.5 12H21"/><path d="M17.5 12v3"/><path d="M20.5 12v2.5"/></svg>`;
    case 'featured':
      // Sparkle star icon
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z"/><path d="M19 4v3"/><path d="M17.5 5.5h3"/></svg>`;
    default:
      // Festive pennant / flag icon for signature celebrations
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h13l-2.5 4.5L18 13H5"/></svg>`;
  }
}

function getCategoryLabel(category) {
  switch (category) {
    case 'programs':
      return 'Storytimes & Youth';
    case 'escape-rooms':
      return 'Escape Room';
    case 'featured':
      return 'Featured Event';
    default:
      return 'Signature Event';
  }
}

/* ── 4. Render Playful Story-Map Timeline ──────────────────────────────── */

function renderExperienceLedger() {
  const list = document.getElementById('experience-ledger');
  if (!list) return;

  const tones = ['mint', 'sky', 'coral'];
  const icons = [
    getCategoryIcon('programs'),
    getCategoryIcon('featured'),
    getCategoryIcon('signature'),
  ];

  list.innerHTML = HOLLY_EXPERIENCE.map((item, idx) => {
    const tone = tones[idx % tones.length];
    const icon = icons[idx % icons.length];
    const bullets = item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    return `
      <li class="story-stop">
        <span class="stop-node stop-node--${tone}" aria-hidden="true">${icon}</span>
        <div class="stop-card">
          <span class="stop-period">${escapeHtml(item.period)}</span>
          <h3>${escapeHtml(item.role)}</h3>
          <p class="stop-org">${escapeHtml(item.organization)}</p>
          <ul class="stop-bullets">${bullets}</ul>
        </div>
      </li>
    `;
  }).join('');
}

/* ── 5. Render Playful Program Quest Cards & Sticker Tabs ──────────────── */

function renderCatalogSlip(entry) {
  const photoHtml = entry.image
    ? `
      <figure class="quest-photo">
        <img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.imageAlt || entry.title)}" loading="lazy" width="720" height="450">
      </figure>
    `
    : '';

  const titleAttr = entry.titleLang ? ` lang="${escapeHtml(entry.titleLang)}"` : '';
  const detailsHtml = entry.details?.length
    ? `
      <details class="quest-notes">
        <summary>Program Notes &amp; Highlights</summary>
        <ul class="quest-notes-list">
          ${entry.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
        </ul>
      </details>
    `
    : '';

  return `
    <article class="quest-card">
      <header class="quest-ribbon quest-ribbon--${escapeHtml(entry.category)}">
        <span class="quest-ribbon-left">
          ${getCategoryIcon(entry.category)}
          <span>${escapeHtml(getCategoryLabel(entry.category))}</span>
        </span>
        <span class="quest-stamp">${escapeHtml(entry.stamp)}</span>
      </header>
      ${photoHtml}
      <div class="quest-body">
        <div class="quest-title-group">
          <h3 class="quest-title"${titleAttr}>${escapeHtml(entry.title)}</h3>
          <p class="quest-subtitle">${escapeHtml(entry.subtitle)}</p>
        </div>
        <dl class="quest-meta">
          <div class="quest-meta-row">
            <dt>Date</dt>
            <dd>${escapeHtml(entry.date)}</dd>
          </div>
          <div class="quest-meta-row">
            <dt>Branch</dt>
            <dd>${escapeHtml(entry.branch)}</dd>
          </div>
          <div class="quest-meta-row">
            <dt>Ages</dt>
            <dd>${escapeHtml(entry.audience)}</dd>
          </div>
          <div class="quest-meta-row">
            <dt>Role</dt>
            <dd>${escapeHtml(entry.role)}</dd>
          </div>
        </dl>
        <p class="quest-summary">${escapeHtml(entry.summary)}</p>
        ${detailsHtml}
      </div>
    </article>
  `;
}

function initTabs(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  const tablist = root.querySelector('[role="tablist"]');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
  if (!tabs.length || !panels.length) return;

  const selectTab = (nextTab, { focus = false } = {}) => {
    const targetId = nextTab.dataset.panel;

    for (const tab of tabs) {
      const isSelected = tab === nextTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    }

    for (const panel of panels) {
      const isMatch = panel.id === targetId;
      if (isMatch) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'until-found');
      }
    }

    nextTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (focus) nextTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));

    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        selectTab(tabs[nextIndex], { focus: true });
      }
    });
  });

  // Sync active tab if browser Find-in-Page reveals a hidden="until-found" panel
  panels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const matchingTab = tabs.find((t) => t.dataset.panel === panel.id);
      if (matchingTab) selectTab(matchingTab);
    });
  });
}

function renderCatalogDrawer() {
  const container = document.getElementById('holly-catalog');
  if (!container) return;

  const getItems = (tabId) => {
    if (tabId === 'all') return HOLLY_CATALOG_ENTRIES;
    return HOLLY_CATALOG_ENTRIES.filter((entry) => entry.category === tabId);
  };

  for (const tab of HOLLY_CATALOG_TABS) {
    const items = getItems(tab.id);
    const countEl = container.querySelector(`[data-count="${tab.id}"]`);
    if (countEl) countEl.textContent = String(items.length);

    const panel = document.getElementById(`catalog-panel-${tab.id}`);
    if (!panel) continue;

    panel.innerHTML = `
      <div class="panel-wrap">
        <div class="drawer-banner">
          <span class="drawer-banner-pill drawer-banner-pill--${escapeHtml(tab.id)}">${escapeHtml(tab.label)}</span>
          <p class="drawer-banner-note">${escapeHtml(tab.note)}</p>
        </div>
        <div class="quest-grid">
          ${items.map(renderCatalogSlip).join('')}
        </div>
      </div>
    `;
  }

  initTabs('#holly-catalog');
}

/* ── 6. Render Playful Picture-Book Shelf Spines ───────────────────────── */

function renderShelfSpines() {
  const shelf = document.getElementById('collection-spines');
  if (!shelf) return;

  const clothMap = {
    forest: 'mint',
    oxblood: 'coral',
    ochre: 'butter',
    slate: 'sky',
  };
  const tilts = ['picture-spine--tilted', '', 'picture-spine--tilted-alt', '', 'picture-spine--tilted'];

  shelf.innerHTML = HOLLY_SHELF_SPINES.map((spine, idx) => {
    const tone = idx === 4 ? 'lilac' : clothMap[spine.cloth] || 'mint';
    const tilt = tilts[idx % tilts.length];
    return `
      <li class="picture-spine picture-spine--${tone} ${tilt}">
        <span class="spine-call">${escapeHtml(spine.call)}</span>
        <span class="spine-copy">
          <span class="spine-title">${escapeHtml(spine.title)}</span>
          <span class="spine-sub">${escapeHtml(spine.subtitle)}</span>
        </span>
      </li>
    `;
  }).join('');
}

/* ── 7. Print Dossier Action ───────────────────────────────────────────── */

function initPrintButton() {
  const printBtn = document.getElementById('print-dossier-btn');
  if (!printBtn) return;

  printBtn.addEventListener('click', () => {
    const closedDetails = Array.from(document.querySelectorAll('.quest-notes:not([open])'));
    closedDetails.forEach((d) => {
      d.open = true;
    });

    const restore = () => {
      closedDetails.forEach((d) => {
        d.open = false;
      });
      window.removeEventListener('afterprint', restore);
    };

    window.addEventListener('afterprint', restore);
    window.print();
  });
}

/* ── 8. Scroll-Driven Reveal Fallback ──────────────────────────────────── */

function initRevealFallback() {
  if (
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)') ||
    !matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    return;
  }

  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-reveal-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 }
  );

  targets.forEach((el) => {
    el.classList.add('is-reveal-pending');
    observer.observe(el);
  });
}

/* ── 9. Local Preview Link Helper (localhost only) ─────────────────────── */

function initLocalPreviewLinks() {
  if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

  const map = {
    'https://bard.quest': '/home.html',
    'https://bard.quest/': '/home.html',
    'https://ethan.bard.quest': '/ethan.html',
    'https://ethan.bard.quest/': '/ethan.html',
    'https://holly.bard.quest': '/holly.html',
    'https://holly.bard.quest/': '/holly.html',
  };

  document.querySelectorAll('a[href]').forEach((a) => {
    const raw = a.getAttribute('href');
    if (raw && Object.hasOwn(map, raw)) {
      a.setAttribute('href', map[raw]);
    }
  });
}

/* ── Boot ──────────────────────────────────────────────────────────────── */

initLocalPreviewLinks();
initThemeToggle();
initMobileNav();
renderExperienceLedger();
renderCatalogDrawer();
renderShelfSpines();
initPrintButton();
initRevealFallback();
