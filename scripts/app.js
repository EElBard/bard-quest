import { SIDE_QUESTS, QUEST_TABS } from '../data/projects.js';
import { HOLLY_CATEGORIES, HOLLY_SHOWCASE } from '../data/holly-portfolio.js';

const STORAGE_KEY = 'color-scheme';

/* ── 1. Two-State Dark Mode Toggle (Modern Web Guidance) ───────────────── */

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

  const applyMeta = (scheme) => {
    meta.content = scheme ?? 'light dark';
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

  const mq = matchMedia('(max-width: 760px)');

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

/* ── 3. Accessible Tabbed Interface + Find-in-Page Sync ────────────────── */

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

  // Sync active tab when native browser Find-in-Page reveals a hidden="until-found" panel
  panels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const matchingTab = tabs.find((t) => t.dataset.panel === panel.id);
      if (matchingTab) selectTab(matchingTab);
    });
  });
}

/* ── 4. Render Ethan's Side Quests (Homepage) ──────────────────────────── */

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderQuestCard(quest) {
  const tagsHtml = quest.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join('');
  const repoHtml = quest.repoUrl
    ? `<a class="quest-repo-link" href="${escapeHtml(quest.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(quest.repoLabel || 'Source')} ↗</a>`
    : '';

  return `
    <article class="quest-card">
      <header class="quest-card-header">
        <div class="quest-meta-row">
          <span class="quest-realm">${escapeHtml(quest.realm)}</span>
          <span class="quest-status quest-status--${escapeHtml(quest.accent)}">${escapeHtml(quest.status)}</span>
        </div>
        <h3 class="quest-title">
          <a class="card-link" href="${escapeHtml(quest.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(quest.title)}
          </a>
          <span class="quest-arrow" aria-hidden="true">↗</span>
        </h3>
        <p class="quest-tagline">${escapeHtml(quest.tagline)}</p>
      </header>
      <p class="quest-desc">${escapeHtml(quest.description)}</p>
      <footer class="quest-footer">
        <ul class="quest-tags" aria-label="Topics">${tagsHtml}</ul>
        ${repoHtml}
      </footer>
    </article>
  `;
}

function renderSideQuests() {
  const container = document.getElementById('quests-tabs');
  if (!container) return;

  const panelNotes = {
    featured:
      'A quick cross-section of the side quests I spend the most evenings on — live realms on bard.quest, open-source tabletop tooling, and a Vegas production build.',
    apps:
      'Standalone web apps built for my own tabletop nights, lifting sessions, and calmer daily reading — two of them living right here on bard.quest subdomains.',
    tabletop:
      'Character builders, GM workbenches, and open-source experiments born out of Stormlight Archive, Mistborn, Daggerheart, and DC20 campaigns.',
    local:
      'Clean, fast static websites built on the side for Las Vegas neighborhood restaurants, tailors, cleaners, and live-event crews.',
  };

  const getItems = (tabId) => {
    if (tabId === 'featured') return SIDE_QUESTS.filter((q) => q.featured);
    return SIDE_QUESTS.filter((q) => q.category === tabId);
  };

  for (const tab of QUEST_TABS) {
    const items = getItems(tab.id);
    const countEl = container.querySelector(`[data-count="${tab.id}"]`);
    if (countEl) countEl.textContent = String(items.length);

    const panel = document.getElementById(`panel-${tab.id}`);
    if (!panel) continue;

    panel.innerHTML = `
      <div class="tabpanel-inner">
        <p class="panel-note">${escapeHtml(panelNotes[tab.id] || '')}</p>
        <div class="quest-grid">
          ${items.map(renderQuestCard).join('')}
        </div>
      </div>
    `;
  }

  initTabs('#quests-tabs');
}

/* ── 5. Render Holly's Portfolio Collections (/holly) ──────────────────── */

function getCollectionIcon(category) {
  if (category === 'programs') {
    return `<svg class="showcase-cover-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>`;
  }
  if (category === 'events') {
    return `<svg class="showcase-cover-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.4 5.2L20 9l-4.1 3.9L17 19l-5-2.8L7 19l1.1-6.1L4 9l5.6-.8L12 3z"/></svg>`;
  }
  return `<svg class="showcase-cover-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20c4.5-3 7-6.8 7-11a7 7 0 0 0-14 0c0 4.2 2.5 8 7 11Z"/><path d="M12 20V10"/><path d="M12 13l3-2.5"/><path d="M12 15l-3-2.5"/></svg>`;
}

function renderHollyCard(entry) {
  const coverHtml = entry.image
    ? `<div class="showcase-cover"><img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.title)}" loading="lazy" /></div>`
    : `<div class="showcase-cover">
         ${getCollectionIcon(entry.category)}
         <span class="showcase-cover-label">${escapeHtml(entry.folio)} · Photo Slot</span>
       </div>`;

  const highlightsHtml = entry.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join('');

  const linkHtml = entry.link
    ? `<p style="margin-top:auto;padding-top:0.5rem;"><a class="inline-link" href="${escapeHtml(entry.link)}" target="_blank" rel="noopener noreferrer">View project details ↗</a></p>`
    : '';

  return `
    <article class="showcase-card">
      ${coverHtml}
      <div class="showcase-body">
        <div class="showcase-meta">
          <span class="showcase-folio">${escapeHtml(entry.folio)}</span>
          <span class="showcase-status">${escapeHtml(entry.status)}</span>
        </div>
        <h3>${escapeHtml(entry.title)}</h3>
        <p class="showcase-audience">${escapeHtml(entry.audience)}</p>
        <p class="showcase-summary">${escapeHtml(entry.summary)}</p>
        <ul class="showcase-highlights">${highlightsHtml}</ul>
        ${linkHtml}
      </div>
    </article>
  `;
}

function renderHollyPortfolio() {
  const container = document.getElementById('holly-tabs');
  if (!container) return;

  const getItems = (catId) => {
    if (catId === 'all') return HOLLY_SHOWCASE;
    return HOLLY_SHOWCASE.filter((item) => item.category === catId);
  };

  for (const cat of HOLLY_CATEGORIES) {
    const items = getItems(cat.id);
    const countEl = container.querySelector(`[data-count="${cat.id}"]`);
    if (countEl) countEl.textContent = String(items.length);

    const panel = document.getElementById(`holly-panel-${cat.id}`);
    if (!panel) continue;

    panel.innerHTML = `
      <div class="tabpanel-inner">
        <div class="showcase-grid">
          ${items.map(renderHollyCard).join('')}
        </div>
      </div>
    `;
  }

  initTabs('#holly-tabs');
}

/* ── 6. Spring Faire Wedding Countdown (March 25, 2027) ────────────────── */

function initWeddingCountdown() {
  const el = document.getElementById('wedding-countdown');
  if (!el) return;

  const weddingDate = new Date('2027-03-25T16:30:00-07:00');
  const now = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffDays = Math.ceil((weddingDate.getTime() - now.getTime()) / msPerDay);

  if (diffDays > 1) {
    el.textContent = `${diffDays} days until the Spring Faire`;
  } else if (diffDays === 1) {
    el.textContent = 'Tomorrow — Spring Faire Wedding';
  } else if (diffDays === 0) {
    el.textContent = 'Today is the Spring Faire!';
  } else {
    el.textContent = 'Married March 25, 2027 · Las Vegas';
  }
}

/* ── 7. Scroll-Driven Reveal Fallback (when view() is unsupported) ─────── */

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
    { threshold: 0.12 }
  );

  targets.forEach((el) => {
    el.classList.add('is-reveal-pending');
    observer.observe(el);
  });
}

/* ── 8. Local Preview Link Helper (localhost only) ─────────────────────── */

function initLocalPreviewLinks() {
  if (location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

  const map = {
    'https://bard.quest': '/',
    'https://bard.quest/': '/',
    'https://ethan.bard.quest': '/ethan',
    'https://ethan.bard.quest/': '/ethan',
    'https://holly.bard.quest': '/holly',
    'https://holly.bard.quest/': '/holly',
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
renderSideQuests();
renderHollyPortfolio();
initWeddingCountdown();
initRevealFallback();
