// tamjung — app shell, router, screens
import { CASES, getCase, DIFFICULTY_ORDER } from './cases/index.js';
import { judgeQuestion, evaluateTheory, ratingFor, normText, isMeaningful } from './judge.js';
import * as ART from './art.js';
import { Sfx } from './audio.js';
import { loadState, saveState, defaultState, clearState } from './store.js';
import { STR, makeT, pick } from './i18n.js';

const CLUE_STEP = 8;
const THRESHOLDS = [CLUE_STEP, CLUE_STEP * 2, CLUE_STEP * 3];
const MAX_CLUES = 3;
const WRONG_PENALTY = 5;
const EMERGENCY_PENALTY = 10;

const root = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');
const toastRoot = document.getElementById('toast-root');

let state = loadState();
let t = makeT(state.lang);
let modalResolver = null;
let toastTimer = null;

const ui = {
  route: { name: 'home', caseId: null },
  archive: { filter: 'all', diff: 'all', cat: 'all', q: '', sort: 'recommended', selected: null },
  room: { tab: 'ask', notice: '' },
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const L = (obj) => (obj == null ? '' : (obj[state.lang] ?? obj.ko ?? obj.en ?? ''));
const $ = (sel, el = root) => el.querySelector(sel);
const $$ = (sel, el = root) => Array.from(el.querySelectorAll(sel));

function refreshT() {
  t = makeT(state.lang);
  document.documentElement.lang = state.lang;
  Sfx.setEnabled(state.sound);
}

// ---------------------------------------------------------------------------
// persistence helpers
// ---------------------------------------------------------------------------
function getProgress(id) { return state.progress[id] || null; }

function ensureOpen(id) {
  let p = state.progress[id];
  if (!p || p.status !== 'open') {
    p = {
      status: 'open', questions: 0, emergency: 0, wrong: 0, cluesOpened: 0,
      log: [], startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null,
      lastFeedback: null, rating: null, finalText: '',
    };
    state.progress[id] = p;
  }
  return p;
}

function latestOpen() {
  let best = null;
  for (const c of CASES) {
    const p = state.progress[c.id];
    if (p && p.status === 'open') {
      if (!best || (p.updatedAt || p.startedAt || 0) > (best.p.updatedAt || best.p.startedAt || 0)) best = { c, p };
    }
  }
  return best;
}

function caseStatus(id) {
  const p = state.progress[id];
  if (!p) return 'none';
  return p.status; // open | solved | revealed
}

function answerLabel(a) {
  const key = { yes: 'yes', no: 'no', irrelevant: 'irrelevant', close: 'close' }[a] || 'irrelevant';
  return STR[state.lang].answers[key];
}

function masked(label) {
  const s = String(label || '').trim();
  if (!s) return '?';
  return s.slice(0, 1) + '…';
}

function replyFor(c, e) {
  if (e.aiReply) return e.aiReply;
  if (e.factId) {
    const f = c.facts.find((x) => x.id === e.factId);
    if (f) return L(f.r);
  }
  const g = STR[state.lang].generic;
  if (e.a === 'irrelevant') return g.irrelevant[(e.ts || 1) % g.irrelevant.length];
  if (e.a === 'close') return g.close[0];
  return '';
}

// ---------------------------------------------------------------------------
// modal / toast
// ---------------------------------------------------------------------------
function openModal(html, cls = '') {
  modalRoot.innerHTML = `<div class="modal-backdrop"><div class="modal ${cls}" role="dialog" aria-modal="true">${html}</div></div>`;
  modalRoot.hidden = false;
  document.body.classList.add('modal-open');
  modalRoot.firstElementChild.addEventListener('click', (ev) => {
    if (ev.target === modalRoot.firstElementChild) closeModal();
  });
  $$('[data-modal-close]', modalRoot).forEach((b) => b.addEventListener('click', () => closeModal()));
}

function closeModal() {
  if (modalResolver) {
    const r = modalResolver;
    modalResolver = null;
    r(false);
    return;
  }
  modalRoot.innerHTML = '';
  modalRoot.hidden = true;
  document.body.classList.remove('modal-open');
}

function hardCloseModal() {
  modalResolver = null;
  modalRoot.innerHTML = '';
  modalRoot.hidden = true;
  document.body.classList.remove('modal-open');
}

function confirmDialog({ title, body, okLabel }) {
  return new Promise((resolve) => {
    openModal(`<div class="modal-head"><span class="kicker">CONFIRM</span><h3>${esc(title)}</h3></div>
      <p class="modal-body">${esc(body)}</p>
      <div class="modal-actions"><button class="btn btn-ghost" data-modal-close>${esc(t('game.cancel'))}</button><button class="btn btn-danger" id="confirm-ok">${esc(okLabel)}</button></div>`, 'modal-sm');
    const done = (v) => { modalResolver = null; hardCloseModal(); resolve(v); };
    modalResolver = done;
    const okBtn = modalRoot.querySelector('#confirm-ok');
    okBtn.addEventListener('click', () => { Sfx.play('stamp'); done(true); });
    okBtn.focus();
  });
}

function toast(msg) {
  toastRoot.innerHTML = `<div class="toast">${esc(msg)}</div>`;
  toastRoot.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastRoot.classList.remove('show');
    setTimeout(() => { if (!toastRoot.classList.contains('show')) toastRoot.innerHTML = ''; }, 320);
  }, 2800);
}

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && !modalRoot.hidden) { closeModal(); }
});

// ---------------------------------------------------------------------------
// router
// ---------------------------------------------------------------------------
function parseHash() {
  const h = (location.hash || '').replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  if (parts[0] === 'archive') return { name: 'archive' };
  if (parts[0] === 'case' && parts[1]) return { name: 'case', caseId: parts[1] };
  return { name: 'home' };
}

function navigate(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

window.addEventListener('hashchange', render);

function render() {
  refreshT();
  Sfx.setEnabled(state.sound);
  root.onkeydown = null;
  const r = parseHash();
  ui.route = r;
  document.title = r.name === 'home'
    ? `${state.lang === 'ko' ? '탐정기록관' : 'The Tamjung Archive'} — TAMJUNG`
    : `${state.lang === 'ko' ? '탐정기록관' : 'The Tamjung Archive'}`;
  if (r.name === 'archive') renderArchive();
  else if (r.name === 'case') renderCase(r.caseId);
  else renderHome();
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------------------
// shared bits
// ---------------------------------------------------------------------------
function diffLabel(d) { return STR[state.lang].diff[d] || d; }
function catLabel(cat) { return STR[state.lang].cat[cat] || cat; }

function diffDots(d) {
  const n = DIFFICULTY_ORDER[d] || 1;
  return `<span class="dots" aria-label="${esc(diffLabel(d))}">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
}

function soundGlyph() { return state.sound ? '♪' : '♪✕'; }

function updateSoundButtons(scope = document) {
  scope.querySelectorAll('[data-act="sound"]').forEach((b) => {
    b.textContent = soundGlyph();
    b.setAttribute('aria-pressed', String(!state.sound));
    b.title = state.sound ? t('sound.on') : t('sound.off');
  });
}

function toggleSound() {
  state.sound = !state.sound;
  saveState(state);
  Sfx.setEnabled(state.sound);
  if (state.sound) Sfx.play('click');
  updateSoundButtons();
}

function toggleLang(next) {
  state.lang = next || (state.lang === 'ko' ? 'en' : 'ko');
  saveState(state);
  refreshT();
  Sfx.play('click');
  render();
}

function topbar({ caseData = null } = {}) {
  const p = caseData ? getProgress(caseData.id) : null;
  const brandLabel = state.lang === 'ko' ? '탐정기록관' : 'TAMJUNG';
  return `<header class="topbar">
    <button class="topbar-brand" data-nav="home" aria-label="${esc(t('nav.home'))}">
      <span class="brand-seal">${ART.sealMark(30)}</span>
      <span class="brand-text"><b>${esc(brandLabel)}</b><em>THE TAMJUNG ARCHIVE</em></span>
    </button>
    ${caseData ? `<div class="topbar-case">
        <span class="chip chip-case">CASE №${String(caseData.no).padStart(2, '0')}</span>
        <span class="q-pill">${esc(t('game.questionCount'))} <b id="top-q">${p ? p.questions : 0}</b></span>
      </div>` : ''}
    <div class="topbar-actions">
      <button class="icon-btn" data-act="lang" title="${esc(t('a11y.langToggle'))}" aria-label="${esc(t('a11y.langToggle'))}">${state.lang === 'ko' ? 'EN' : '한'}</button>
      <button class="icon-btn" data-act="sound" aria-label="${esc(t('a11y.soundToggle'))}" title="${state.sound ? t('sound.on') : t('sound.off')}">${soundGlyph()}</button>
      <button class="icon-btn ghost" data-nav="archive" title="${esc(t('nav.archive'))}">${state.lang === 'ko' ? '보관함' : 'Archive'}</button>
      <button class="icon-btn ghost" data-act="settings" title="${esc(t('nav.settings'))}">${state.lang === 'ko' ? '설정' : 'Settings'}</button>
    </div>
  </header>`;
}

function bindTopbar() {
  $$('[data-nav]', root).forEach((b) => b.addEventListener('click', () => {
    Sfx.play('click');
    const nav = b.dataset.nav;
    navigate(nav === 'home' ? '#/' : '#/' + nav);
  }));
  $$('[data-act="lang"]', root).forEach((b) => b.addEventListener('click', () => toggleLang()));
  $$('[data-act="sound"]', root).forEach((b) => b.addEventListener('click', toggleSound));
  $$('[data-act="settings"]', root).forEach((b) => b.addEventListener('click', openSettings));
}

// ---------------------------------------------------------------------------
// HOME
// ---------------------------------------------------------------------------
function renderHome() {
  const cont = latestOpen();
  const contDetail = cont ? t('home.continueDetail', { no: String(cont.c.no).padStart(2, '0'), title: L(cont.c.title), questions: cont.p.questions }) : '';
  const menu = [
    { act: 'new', num: '01', label: t('home.newGame'), en: t('home.newGameEn'), extra: '' },
    { act: 'continue', num: '02', label: t('home.continue'), en: t('home.continueEn'), extra: contDetail, disabled: !cont },
    { act: 'archive', num: '03', label: state.lang === 'ko' ? '사건 보관함' : 'Archive Room', en: state.lang === 'ko' ? 'ARCHIVE ROOM' : 'CASE FILES', extra: `${CASES.length} FILES` },
    { act: 'howto', num: '04', label: t('home.howto'), en: t('home.howtoEn'), extra: '' },
    { act: 'settings', num: '05', label: t('home.settings'), en: t('home.settingsEn'), extra: '' },
  ];
  root.innerHTML = `<div class="screen home-screen">
    <div class="home-top">
      <span class="masthead-line">${esc(t('masthead'))}</span>
      <div class="home-top-actions">
        <button class="lang-switch" data-act="lang">${state.lang === 'ko' ? '한국어' : 'English'} <span>/ ${state.lang === 'ko' ? 'English' : '한국어'}</span></button>
        <button class="icon-btn on-paper" data-act="sound" aria-label="${esc(t('a11y.soundToggle'))}">${soundGlyph()}</button>
      </div>
    </div>
    <main class="home-grid">
      <section class="home-left">
        <div class="seal-hero">${ART.sealMark(52)}</div>
        <div class="kicker kicker-crimson">${esc(t('home.confidential'))} · CASE ARCHIVE</div>
        <h1 class="home-title">${state.lang === 'ko' ? '탐정기록관' : 'The Tamjung<br>Archive'}</h1>
        <div class="home-title-en">${state.lang === 'ko' ? 'THE TAMJUNG ARCHIVE' : '탐정기록관'}</div>
        <p class="home-tagline">${esc(t('tagline'))}</p>
        <p class="home-tagline-sub">${esc(t('taglineSub'))}</p>
        <nav class="menu" aria-label="Main menu">
          ${menu.map((m) => `<button class="menu-item" data-menu data-act="${m.act}" ${m.disabled ? 'disabled' : ''}>
            <span class="mi-num">${m.num}</span>
            <span class="mi-label"><b>${esc(m.label)}</b><em>${esc(m.en)}</em>${m.extra ? `<small>${esc(m.extra)}</small>` : ''}</span>
            <span class="mi-arrow" aria-hidden="true">→</span>
          </button>`).join('')}
        </nav>
        <p class="home-hint">${esc(t('home.hint'))}</p>
      </section>
      <section class="home-right" aria-hidden="true">
        <div class="hero-frame">${ART.heroArt(state.lang)}</div>
        <div class="hero-caption">
          <span>“${esc(t('home.caption1'))}”</span>
          <span>“${esc(t('home.caption2'))}”</span>
        </div>
      </section>
    </main>
    <footer class="home-foot">
      <span>${esc(t('home.footer'))}</span>
      <span class="foot-meta">${CASES.length} CASE FILES · KO / EN · OFFLINE JUDGE</span>
    </footer>
  </div>`;

  $$('[data-act]', root).forEach((b) => b.addEventListener('click', () => {
    const act = b.dataset.act;
    if (act === 'new' || act === 'archive') { Sfx.play('page'); navigate('#/archive'); }
    else if (act === 'continue' && cont) { Sfx.play('page'); navigate('#/case/' + cont.c.id); }
    else if (act === 'howto') { Sfx.play('page'); openHowto(); }
    else if (act === 'settings') { Sfx.play('click'); openSettings(); }
    else if (act === 'lang') toggleLang();
    else if (act === 'sound') toggleSound();
  }));
  // up/down menu keyboard navigation
  const items = $$('[data-menu]', root);
  root.onkeydown = (ev) => {
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement);
    if (ev.key === 'ArrowDown') { ev.preventDefault(); items[(idx + 1 + items.length) % items.length].focus(); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
  };
}

// ---------------------------------------------------------------------------
// ARCHIVE
// ---------------------------------------------------------------------------
function filteredCases() {
  const a = ui.archive;
  const q = normText(a.q);
  let list = CASES.filter((c) => {
    const st = caseStatus(c.id);
    if (a.filter === 'solved' && st !== 'solved') return false;
    if (a.filter === 'unsolved' && st === 'solved') return false;
    if (a.filter === 'open' && st !== 'open') return false;
    if (a.diff !== 'all' && c.difficulty !== a.diff) return false;
    if (a.cat !== 'all' && c.category !== a.cat) return false;
    if (q) {
      const hay = normText([L(c.title), L(c.summary), L(c.prompt)].join(' '));
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (a.sort === 'difficulty') list = [...list].sort((x, y) => (DIFFICULTY_ORDER[x.difficulty] - DIFFICULTY_ORDER[y.difficulty]) || (x.no - y.no));
  else if (a.sort === 'newest') list = [...list].sort((x, y) => y.no - x.no);
  else if (a.sort === 'title') list = [...list].sort((x, y) => L(x.title).localeCompare(L(y.title), state.lang));
  else list = [...list].sort((x, y) => x.no - y.no);
  return list;
}

function statusStampHtml(id) {
  const st = caseStatus(id);
  if (st === 'solved') return `<span class="mini-stamp solved">${esc(t('archive.solvedStamp'))}</span>`;
  if (st === 'revealed') return `<span class="mini-stamp revealed">${esc(t('archive.revealedStamp'))}</span>`;
  if (st === 'open') return `<span class="mini-stamp open">${esc(t('archive.openStamp'))}</span>`;
  return '';
}

function archiveShell() {
  const a = ui.archive;
  const cats = Array.from(new Set(CASES.map((c) => c.category)));
  const percent = (id) => { const p = state.progress[id]; return p ? p.questions : 0; };
  void percent;
  return `<div class="screen archive-screen">
    ${topbar()}
    <main class="archive">
      <div class="archive-head">
        <div>
          <div class="kicker kicker-crimson">${esc(t('archive.kicker'))} · ${CASES.length} FILES</div>
          <h1>${esc(t('archive.title'))}</h1>
          <p class="archive-sub">${esc(t('archive.subtitle'))}</p>
        </div>
        <button class="btn btn-ghost" data-nav="home">← ${esc(t('archive.back'))}</button>
      </div>
      <div class="toolbar sheet">
        <div class="filter-tabs" role="group" aria-label="filter">
          <button class="ftab" data-filter="all">${esc(t('archive.filterAll'))} <b data-count="all">0</b></button>
          <button class="ftab" data-filter="unsolved">${esc(t('archive.filterUnsolved'))} <b data-count="unsolved">0</b></button>
          <button class="ftab" data-filter="solved">${esc(t('archive.filterSolved'))} <b data-count="solved">0</b></button>
          <button class="ftab" data-filter="open">${esc(t('archive.filterOpen'))} <b data-count="open">0</b></button>
        </div>
        <div class="toolbar-row">
          <label class="tool-field search-field"><span class="sr-only">${esc(t('archive.search'))}</span>
            <input id="ar-search" type="search" placeholder="⌕ ${esc(t('archive.search'))}" value="${esc(a.q)}" autocomplete="off">
          </label>
          <label class="tool-field"><span class="sr-only">${esc(t('archive.difficulty'))}</span>
            <select id="ar-diff">
              <option value="all" ${a.diff === 'all' ? 'selected' : ''}>${esc(t('archive.allDiff'))}</option>
              ${['easy', 'medium', 'hard'].map((d) => `<option value="${d}" ${a.diff === d ? 'selected' : ''}>${esc(diffLabel(d))}</option>`).join('')}
            </select>
          </label>
          <label class="tool-field"><span class="sr-only">${esc(t('archive.category'))}</span>
            <select id="ar-cat">
              <option value="all" ${a.cat === 'all' ? 'selected' : ''}>${esc(t('archive.allCat'))}</option>
              ${cats.map((c) => `<option value="${c}" ${a.cat === c ? 'selected' : ''}>${esc(catLabel(c))}</option>`).join('')}
            </select>
          </label>
          <label class="tool-field"><span class="sr-only">${esc(t('archive.sort'))}</span>
            <select id="ar-sort">
              <option value="recommended" ${a.sort === 'recommended' ? 'selected' : ''}>${esc(t('archive.sortRecommended'))}</option>
              <option value="difficulty" ${a.sort === 'difficulty' ? 'selected' : ''}>${esc(t('archive.sortDifficulty'))}</option>
              <option value="newest" ${a.sort === 'newest' ? 'selected' : ''}>${esc(t('archive.sortNewest'))}</option>
              <option value="title" ${a.sort === 'title' ? 'selected' : ''}>${esc(t('archive.sortTitle'))}</option>
            </select>
          </label>
        </div>
        <div class="toolbar-count" id="ar-count"></div>
      </div>
      <div class="archive-gridwrap">
        <section class="case-grid" id="ar-grid" aria-live="polite"></section>
        <aside class="preview-col" id="ar-preview"></aside>
      </div>
    </main>
  </div>`;
}

function renderArchive() {
  root.innerHTML = archiveShell();
  bindTopbar();
  $$('.ftab', root).forEach((b) => b.addEventListener('click', () => { ui.archive.filter = b.dataset.filter; Sfx.play('click'); refreshArchive(); }));
  $('#ar-search').addEventListener('input', (e) => { ui.archive.q = e.target.value; refreshArchive(); });
  $('#ar-diff').addEventListener('change', (e) => { ui.archive.diff = e.target.value; refreshArchive(); });
  $('#ar-cat').addEventListener('change', (e) => { ui.archive.cat = e.target.value; refreshArchive(); });
  $('#ar-sort').addEventListener('change', (e) => { ui.archive.sort = e.target.value; refreshArchive(); });
  $('#ar-grid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-case]');
    if (!card) return;
    ui.archive.selected = card.dataset.case;
    Sfx.play('click');
    refreshArchive();
    if (window.matchMedia('(max-width: 920px)').matches) {
      const pv = $('#ar-preview');
      if (pv) pv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  $('#ar-preview').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-start-case]');
    if (!btn) return;
    Sfx.play('page');
    navigate('#/case/' + btn.dataset.startCase);
  });
  $('#ar-preview').addEventListener('input', (e) => {
    if (e.target.id === 'ar-name') { state.name = e.target.value.slice(0, 20); saveState(state); }
  });
  refreshArchive();
}

function refreshArchive() {
  const a = ui.archive;
  const list = filteredCases();
  // filter tab state + counts
  const counts = {
    all: CASES.length,
    unsolved: CASES.filter((c) => caseStatus(c.id) !== 'solved').length,
    solved: CASES.filter((c) => caseStatus(c.id) === 'solved').length,
    open: CASES.filter((c) => caseStatus(c.id) === 'open').length,
  };
  $$('.ftab', root).forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === a.filter);
    b.setAttribute('aria-pressed', String(b.dataset.filter === a.filter));
    const cb = b.querySelector('[data-count]');
    if (cb) cb.textContent = counts[cb.dataset.count];
  });
  $('#ar-count').textContent = t('archive.count', list.length);

  if (a.selected && !list.some((c) => c.id === a.selected)) a.selected = null;
  if (!a.selected && list.length) a.selected = list[0].id;
  const sel = list.find((c) => c.id === a.selected) || list[0] || null;

  const grid = $('#ar-grid');
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state sheet"><p>${esc(t('archive.noResults'))}</p></div>`;
  } else {
    grid.innerHTML = list.map((c) => {
      const st = caseStatus(c.id);
      return `<button class="case-card folder-tab ${st === 'solved' ? 'is-solved' : st === 'revealed' ? 'is-revealed' : st === 'open' ? 'is-open' : ''} ${sel && sel.id === c.id ? 'selected' : ''}" data-case="${c.id}" aria-pressed="${sel && sel.id === c.id}">
        <span class="folder-tab-label">CASE №${String(c.no).padStart(2, '0')}</span>
        <span class="case-thumb">${ART.illustration(c, { lang: state.lang, loading: 'lazy' })}</span>
        <span class="case-card-body">
          <span class="case-card-top"><span class="case-no">№${String(c.no).padStart(2, '0')}</span><span class="case-cat">${esc(catLabel(c.category))}</span>${statusStampHtml(c.id)}</span>
          <span class="case-title">${esc(L(c.title))}</span>
          <span class="case-sum">${esc(L(c.summary))}</span>
          <span class="case-meta">
            <span class="case-kw">◇ ${esc(t('archive.keywords', c.keywords.length))}</span>
            <span class="case-diff">${diffDots(c.difficulty)} ${esc(diffLabel(c.difficulty))}</span>
          </span>
        </span>
      </button>`;
    }).join('');
  }

  const pv = $('#ar-preview');
  if (!sel) {
    pv.innerHTML = `<div class="sheet preview empty-state"><p>${esc(t('archive.selectPrompt'))}</p></div>`;
    return;
  }
  const p = getProgress(sel.id);
  const st = caseStatus(sel.id);
  const btnLabel = st === 'open' ? t('archive.continueCase') : (st === 'solved' || st === 'revealed') ? t('archive.reviewCase') : t('archive.start');
  const record = st === 'solved' && p ? t('archive.bestRecordLine', p.rating || '—', p.questions) : (st === 'revealed' ? t('archive.revealedStamp') : (st === 'open' ? `${t('archive.openStamp')} · ${t('game.questionCount')} ${p.questions}` : t('archive.noRecord')));
  pv.innerHTML = `<div class="sheet preview">
    <div class="preview-art">${ART.illustration(sel, { lang: state.lang, loading: 'lazy' })}</div>
    <div class="preview-body">
      <div class="kicker kicker-crimson">CASE №${String(sel.no).padStart(2, '0')} · ${esc(catLabel(sel.category))} · ${esc(diffLabel(sel.difficulty))}</div>
      <h2>${esc(L(sel.title))}</h2>
      <p class="preview-summary">${esc(L(sel.summary))}</p>
      <div class="meta-grid">
        <div><span>${state.lang === 'ko' ? '핵심 키워드' : 'KEY KEYWORDS'}</span><b>${sel.keywords.length}${state.lang === 'ko' ? '개' : ''}</b></div>
        <div><span>${esc(t('archive.difficulty'))}</span><b>${diffDots(sel.difficulty)} ${esc(diffLabel(sel.difficulty))}</b></div>
        <div><span>PAR</span><b>${esc(t('archive.par', sel.par))}</b></div>
        <div><span>${esc(t('archive.bestRecord'))}</span><b>${esc(record)}</b></div>
      </div>
      <p class="win-note">✦ ${esc(t('archive.winCondition'))}</p>
      <label class="field-label" for="ar-name">${esc(t('archive.detectiveName'))}
        <input id="ar-name" type="text" maxlength="20" value="${esc(state.name)}" placeholder="${esc(t('archive.detectivePlaceholder'))}" autocomplete="off">
      </label>
      <button class="btn btn-primary btn-block" data-start-case="${sel.id}">${esc(btnLabel)} →</button>
    </div>
  </div>`;
}

// ---------------------------------------------------------------------------
// CASE ROOM
// ---------------------------------------------------------------------------
function renderCase(id) {
  const c = getCase(id);
  if (!c) { navigate('#/archive'); return; }
  const p = state.progress[id];
  if (p && (p.status === 'solved' || p.status === 'revealed')) { renderResult(c, p); return; }

  const prog = ensureOpen(id);
  state.lastCaseId = id;
  saveState(state);
  ui.room = { tab: 'ask', notice: '' };
  root.innerHTML = roomShell(c);
  bindRoom(c);
  updateRoom();
  Sfx.play('page');
  const input = $('#ask-input');
  if (input) input.focus({ preventScroll: true });
}

function roomShell(c) {
  const p = state.progress[c.id];
  return `<div class="screen room-screen">
    ${topbar({ caseData: c })}
    <main class="room">
      <section class="case-panel sheet">
        <div class="art-frame">
          <div class="art-inner">${ART.illustration(c, { lang: state.lang, loading: 'eager', fetchpriority: 'high' })}</div>
          <button class="zoom-btn" data-act="zoom" aria-label="${esc(t('game.zoom'))}">⤢ ${esc(t('game.zoom'))}</button>
          <span class="art-caption">CASE №${String(c.no).padStart(2, '0')} · ${esc(t('game.confidential'))}</span>
          <span class="art-cat">${esc(catLabel(c.category))} · ${esc(diffLabel(c.difficulty))}</span>
        </div>
        <div class="case-head">
          <div class="kicker kicker-crimson">CASE №${String(c.no).padStart(2, '0')} · ${esc(catLabel(c.category))} · ${esc(diffLabel(c.difficulty))}</div>
          <h1>${esc(L(c.title))}</h1>
          <p class="prompt">${esc(L(c.prompt))}</p>
          <div class="case-meta-row">
            <span class="kw-badge">${ART.sealMark(18)} ${esc(t('game.keywords', c.keywords.length))}</span>
            <span class="win-cond">✦ ${esc(t('game.winCondition'))}</span>
          </div>
          <div class="opened-clues" id="room-clues"></div>
        </div>
      </section>

      <section class="scribe-panel sheet" aria-label="${esc(t('game.scribeName'))}">
        <div class="scribe-head">
          <div class="scribe-avatar">${ART.scribeSvg()}</div>
          <div class="scribe-id">
            <div class="kicker">INTERROGATION · ${esc(t('game.scribeSub'))}</div>
            <h2>${esc(t('game.scribeName'))}</h2>
            <p>${esc(t('game.scribeNote'))}</p>
          </div>
          <div class="host-tag">${esc(t('game.you'))}<b>${esc(state.name || (state.lang === 'ko' ? '탐정' : 'Detective'))}</b></div>
        </div>

        <div class="clue-meter" id="clue-meter"></div>

        <div class="tabs" id="room-tabs" role="tablist"></div>
        <div class="log" id="room-log" tabindex="0"></div>

        <div class="chips" id="room-chips"></div>

        <form class="ask-form" id="ask-form" novalidate>
          <div class="form-label"><span>${esc(t('game.askLabel'))}</span><em>${esc(t('game.askPlus'))}</em></div>
          <div class="ask-row">
            <input id="ask-input" type="text" maxlength="160" placeholder="${esc(t('game.askPlaceholder'))}" autocomplete="off" enterkeyhint="send" aria-label="${esc(t('game.askPlaceholder'))}">
            <button class="btn btn-primary" type="submit" id="ask-btn">${esc(t('game.askBtn'))}</button>
          </div>
          <div class="notice" id="ask-notice" role="status"></div>
        </form>

        <div class="theory-block">
          <div class="form-label"><span>${esc(t('game.theoryLabel'))}</span><em class="crimson">${esc(t('game.theoryPenalty'))}</em></div>
          <textarea id="theory-input" rows="4" maxlength="1200" placeholder="${esc(t('game.theoryPlaceholder'))}" aria-label="${esc(t('game.theoryPlaceholder'))}"></textarea>
          <div class="feedback" id="theory-feedback"></div>
          <button class="btn btn-crimson btn-block" type="button" id="theory-btn">${esc(t('game.theoryBtn'))}</button>
        </div>

        <button class="link-btn" type="button" id="giveup-btn">${esc(t('game.giveUp'))} →</button>
        <p class="save-note">${esc(t('game.save'))}</p>
      </section>
    </main>
  </div>`;
}

function bindRoom(c) {
  bindTopbar();
  const id = c.id;

  // zoom
  const zoomBtn = $('[data-act="zoom"]', root);
  if (zoomBtn) zoomBtn.addEventListener('click', () => { Sfx.play('click'); openZoom(c); });

  // ask form
  const form = $('#ask-form');
  const input = $('#ask-input');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const raw = input.value;
    Sfx.play('key');
    handleAsk(c, raw).then(() => { input.value = ''; input.focus({ preventScroll: true }); });
  });

  // chips (delegated on container)
  $('#room-chips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-chip]');
    if (!b) return;
    const chip = c.chips[Number(b.dataset.chip)];
    if (!chip) return;
    const raw = L(chip);
    input.value = raw;
    Sfx.play('key');
    handleAsk(c, raw).then(() => { input.value = ''; input.focus({ preventScroll: true }); });
  });

  // tabs / emergency (delegated on panel)
  $('.scribe-panel').addEventListener('click', (ev) => {
    const tab = ev.target.closest('[data-tab]');
    if (tab) { ui.room.tab = tab.dataset.tab; Sfx.play('page'); updateRoom(); scrollLog(false); return; }
    const em = ev.target.closest('[data-act="emergency"]');
    if (em) { handleEmergency(c); return; }
  });

  // theory
  $('#theory-btn').addEventListener('click', () => handleTheory(c));
  $('#theory-input').addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key === 'Enter') { ev.preventDefault(); handleTheory(c); }
  });

  // give up
  $('#giveup-btn').addEventListener('click', async () => {
    const ok = await confirmDialog({ title: t('game.giveUpTitle'), body: t('game.giveUpBody'), okLabel: t('game.giveUpConfirm') });
    if (!ok) return;
    const p = ensureOpen(id);
    p.status = 'revealed';
    p.finishedAt = Date.now();
    p.updatedAt = Date.now();
    p.rating = null;
    saveState(state);
    Sfx.play('page');
    render();
  });
  void id;
}

function setNotice(msg) {
  const el = $('#ask-notice');
  if (el) el.textContent = msg || '';
  ui.room.notice = msg || '';
}

function clueMeterHtml(c, p) {
  let nextText;
  let pct = 100;
  if (p.cluesOpened >= MAX_CLUES) {
    nextText = t('game.clueAllOpen');
  } else {
    const cur = THRESHOLDS[p.cluesOpened];
    const prev = p.cluesOpened === 0 ? 0 : THRESHOLDS[p.cluesOpened - 1];
    const remaining = Math.max(0, cur - p.questions);
    nextText = t('game.clueNext', remaining);
    pct = Math.max(0, Math.min(100, Math.round(((p.questions - prev) / (cur - prev)) * 100)));
  }
  const envs = [1, 2, 3].map((i) => {
    const opened = i <= p.cluesOpened;
    return `<div class="env ${opened ? 'opened' : 'sealed'}" title="${esc(t('game.clueLabel', i))}">
      ${ART.envelopeSvg(opened, i)}
      <span>${opened ? esc(t('game.clueOpen')) : esc(t('game.clueLocked'))}</span>
    </div>`;
  }).join('');
  return `<div class="meter-top">
      <div class="q-box"><span class="q-label">${esc(t('game.questionCount'))}</span><b class="q-num">${p.questions}</b></div>
      <div class="next-clue">${esc(nextText)}</div>
    </div>
    <div class="meter-bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
    <div class="env-row">${envs}</div>
    <button class="btn btn-warn btn-block" type="button" data-act="emergency" ${p.cluesOpened >= MAX_CLUES ? 'disabled' : ''}>
      <span>${esc(p.cluesOpened >= MAX_CLUES ? t('game.clueNoMore') : t('game.emergency'))}</span><em>${esc(t('game.emergencyHint'))}</em>
    </button>`;
}

function logEntryHtml(c, e, idx) {
  return `<div class="log-entry ans-${e.a}">
    <div class="log-q"><span class="log-num">Q${idx}</span><p>${esc(e.q)}</p></div>
    <div class="log-a"><span class="ans-chip chip-${e.a}">${esc(answerLabel(e.a))}</span>
      <p class="log-reply">${esc(replyFor(c, e))}</p></div>
  </div>`;
}

function askLogHtml(c, p) {
  const qs = p.log.filter((e) => e.type === 'q');
  if (!qs.length) return `<div class="log-empty"><span>◈</span><p>${esc(t('game.logEmpty'))}</p></div>`;
  return qs.map((e, i) => logEntryHtml(c, e, i + 1)).join('');
}

function notesLogHtml(c, p) {
  if (!p.log.length) return `<div class="log-empty"><span>◈</span><p>${esc(t('game.notesEmpty'))}</p></div>`;
  let qi = 0;
  return p.log.map((e) => {
    if (e.type === 'q') { qi += 1; return logEntryHtml(c, e, qi); }
    if (e.type === 'clue') {
      return `<div class="log-entry note-clue"><div class="note-tag">${ART.envelopeSvg(true, e.i)} <span>${esc(t('game.notesClue', e.i))}</span></div><p>${esc(L(c.clues[e.i - 1]))}</p></div>`;
    }
    if (e.type === 'theory') {
      return `<div class="log-entry note-theory ${e.ok ? 'ok' : 'bad'}"><div class="note-tag"><span>${e.ok ? '✓' : '✕'}</span> ${esc(t('game.notesTheory', e.text, e.ok))}</div>${e.ok ? '' : `<p class="note-sub">${esc(t('game.wrongToast'))}</p>`}</div>`;
    }
    return '';
  }).join('');
}

function openedCluesHtml(c, p) {
  const clues = p.log.filter((e) => e.type === 'clue');
  if (!clues.length) return '';
  return `<div class="clues-head"><span class="kicker">CLUE ENVELOPES</span><span class="clues-count">${clues.length}/3</span></div>` + clues.map((e) => `
    <div class="clue-card">
      <div class="clue-tag">${ART.envelopeSvg(true, e.i)}<span>${esc(t('game.clueLabel', e.i))} · ${e.auto ? (state.lang === 'ko' ? '자동 개봉' : 'auto-opened') : (state.lang === 'ko' ? '긴급 개봉' : 'emergency')}</span></div>
      <p>${esc(L(c.clues[e.i - 1]))}</p>
    </div>`).join('');
}

function feedbackHtml(c, p) {
  const fb = p.lastFeedback;
  if (!fb) return '';
  const kwMap = Object.fromEntries(c.keywords.map((k) => [k.id, k]));
  const seals = c.keywords.map((k) => {
    if (fb.kwFound.includes(k.id)) return `<span class="fb-kw found"><i>✓</i>${esc(L(k.label))}</span>`;
    return `<span class="fb-kw missing"><i>?</i>${esc(masked(L(k.label)))}</span>`;
  }).join('');
  const dots = Array.from({ length: fb.linksTotal }, (_, i) => `<span class="fb-link ${i < fb.linksOk ? 'ok' : 'no'}">${i < fb.linksOk ? '✓' : '✕'}</span>`).join('');
  const missingLabels = fb.kwMissing.map((kid) => masked(L(kwMap[kid].label))).join(', ');
  let msg;
  if (fb.kwMissing.length > 0) {
    msg = t('game.feedbackMissingKw', missingLabels);
    if (fb.linksOk < fb.linksTotal && !fb.causal) msg += ' ' + t('game.feedbackNeedCausal');
  } else if (fb.linksOk < fb.linksTotal) {
    msg = fb.causal ? t('game.feedbackMissingLink') : t('game.feedbackNeedCausal');
  } else {
    msg = t('game.feedbackMissingBoth');
  }
  return `<div class="fb-card">
    <div class="fb-title">${esc(t('game.feedbackTitle'))}</div>
    <div class="fb-row"><span class="fb-label">${esc(t('game.feedbackKw'))}</span><b>${fb.kwFound.length}/${c.keywords.length}</b><div class="fb-kws">${seals}</div></div>
    <div class="fb-row"><span class="fb-label">${esc(t('game.feedbackLinks'))}</span><b>${fb.linksOk}/${fb.linksTotal}</b><div class="fb-links">${dots}</div></div>
    <p class="fb-msg">${esc(msg)}</p>
  </div>`;
}

function updateRoom() {
  const c = getCase(ui.route.caseId);
  if (!c) return;
  const p = getProgress(c.id);
  if (!p || p.status !== 'open') return;

  const topQ = $('#top-q'); if (topQ) topQ.textContent = p.questions;
  const meter = $('#clue-meter'); if (meter) meter.innerHTML = clueMeterHtml(c, p);
  const tabs = $('#room-tabs');
  if (tabs) {
    const qn = p.log.filter((e) => e.type === 'q').length;
    tabs.innerHTML = `<button class="tab ${ui.room.tab === 'ask' ? 'active' : ''}" role="tab" aria-selected="${ui.room.tab === 'ask'}" data-tab="ask">${esc(t('game.tabAsk', qn))}</button>
      <button class="tab ${ui.room.tab === 'notes' ? 'active' : ''}" role="tab" aria-selected="${ui.room.tab === 'notes'}" data-tab="notes">${esc(t('game.tabNotes', p.log.length))}</button>`;
  }
  const log = $('#room-log');
  if (log) log.innerHTML = ui.room.tab === 'ask' ? askLogHtml(c, p) : notesLogHtml(c, p);
  const chips = $('#room-chips');
  if (chips) {
    chips.innerHTML = `<span class="chips-label">${esc(t('game.chipsLabel'))}</span>` + c.chips.map((chip, i) => `<button class="chip-btn" type="button" data-chip="${i}">${esc(L(chip))}</button>`).join('');
  }
  const cluesEl = $('#room-clues'); if (cluesEl) cluesEl.innerHTML = openedCluesHtml(c, p);
  const fbEl = $('#theory-feedback'); if (fbEl) fbEl.innerHTML = feedbackHtml(c, p);
  const noticeEl = $('#ask-notice'); if (noticeEl) noticeEl.textContent = ui.room.notice || '';
  scrollLog(false);
}

function scrollLog(smooth = true) {
  const log = $('#room-log');
  if (!log) return;
  const run = () => { log.scrollTop = log.scrollHeight; };
  if (smooth) requestAnimationFrame(run); else run();
}

function handleAsk(c, rawInput) {
  const raw = String(rawInput || '');
  const p = ensureOpen(c.id);
  const res = judgeQuestion(c, raw, state.lang);

  if (res.kind === 'empty') { setNotice(t('game.emptyNotice')); return Promise.resolve(); }
  if (res.kind === 'short') { setNotice(t('game.shortNotice')); return Promise.resolve(); }
  if (res.kind === 'open') { setNotice(t('game.openNotice')); return Promise.resolve(); }

  setNotice('');
  p.questions += 1;
  p.updatedAt = Date.now();
  const entry = { type: 'q', q: raw.trim(), a: res.answer, factId: res.factId || null, generic: !!res.generic, ts: Date.now() };
  p.log.push(entry);

  // auto clue envelopes
  const unlocked = [];
  while (p.cluesOpened < MAX_CLUES && p.questions >= THRESHOLDS[p.cluesOpened]) {
    p.cluesOpened += 1;
    p.log.push({ type: 'clue', i: p.cluesOpened, auto: true, ts: Date.now() });
    unlocked.push(p.cluesOpened);
  }
  saveState(state);
  Sfx.play(res.answer === 'irrelevant' ? 'click' : 'stamp');
  if (ui.room.tab !== 'ask') ui.room.tab = 'ask';
  updateRoom();
  if (unlocked.length) {
    Sfx.play('envelope');
    toast(t('game.clueUnlocked', unlocked[unlocked.length - 1]));
    updateRoom();
  }

  // optional AI re-judging for "irrelevant" answers
  const ai = state.settings.ai;
  if (res.answer === 'irrelevant' && res.generic && ai.enabled && ai.key && ai.endpoint) {
    setNotice(state.lang === 'ko' ? 'AI 보조 판정 중…' : 'Asking the AI assistant…');
    return aiJudge(c, raw).then((aiRes) => {
      if (!aiRes) { if (ui.route.caseId === c.id) setNotice(''); return; }
      entry.a = aiRes.answer;
      entry.aiReply = aiRes.reply;
      entry.generic = false;
      const cur = state.progress[c.id];
      if (cur) { cur.updatedAt = Date.now(); saveState(state); }
      if (ui.route.caseId === c.id && cur && cur.status === 'open') { setNotice(''); updateRoom(); }
    }).catch(() => {});
  }
  return Promise.resolve();
}

function handleEmergency(c) {
  const p = ensureOpen(c.id);
  if (p.cluesOpened >= MAX_CLUES) return;
  p.questions += EMERGENCY_PENALTY;
  p.emergency += 1;
  p.cluesOpened += 1;
  p.updatedAt = Date.now();
  p.log.push({ type: 'clue', i: p.cluesOpened, auto: false, ts: Date.now() });
  saveState(state);
  Sfx.play('envelope');
  toast(t('game.clueOpenedToast', p.cluesOpened));
  updateRoom();
}

function handleTheory(c) {
  const p = ensureOpen(c.id);
  const ta = $('#theory-input');
  const text = ta ? ta.value.trim() : '';
  if (!text || normText(text).length < 4) { setNotice(t('game.theoryShortNotice')); return; }
  if (!isMeaningful(text)) { setNotice(t('game.theoryShortNotice')); return; }
  setNotice('');

  const ev = evaluateTheory(c, text, state.lang);
  if (ev.solved) {
    p.status = 'solved';
    p.finishedAt = Date.now();
    p.updatedAt = Date.now();
    p.rating = ratingFor(c.par, p.questions, p.emergency);
    p.finalText = text;
    p.lastFeedback = null;
    p.log.push({ type: 'theory', text, ok: true, ts: Date.now() });
    saveState(state);
    Sfx.play('seal');
    render();
    return;
  }

  p.questions += WRONG_PENALTY;
  p.wrong += 1;
  p.updatedAt = Date.now();
  p.finalText = text;
  p.lastFeedback = {
    kwFound: ev.kwFound, kwMissing: ev.kwMissing,
    linksOk: ev.linksOk, linksTotal: ev.linksTotal, causal: ev.causal,
  };
  p.log.push({ type: 'theory', text, ok: false, ts: Date.now() });
  const unlocked = [];
  while (p.cluesOpened < MAX_CLUES && p.questions >= THRESHOLDS[p.cluesOpened]) {
    p.cluesOpened += 1;
    p.log.push({ type: 'clue', i: p.cluesOpened, auto: true, ts: Date.now() });
    unlocked.push(p.cluesOpened);
  }
  saveState(state);
  Sfx.play('thud');
  toast(t('game.wrongToast'));
  updateRoom();
  if (unlocked.length) { Sfx.play('envelope'); toast(t('game.clueUnlocked', unlocked[unlocked.length - 1])); updateRoom(); }
  const fb = $('#theory-feedback');
  if (fb && fb.scrollIntoView) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ---------------------------------------------------------------------------
// RESULT
// ---------------------------------------------------------------------------
function fmtMinutes(ms) {
  const m = Math.floor(ms / 60000);
  return t('result.minutes', m);
}

function ratingLabel(p) {
  if (p.status !== 'solved' || !p.rating) return t('result.ratingNone');
  return t('result.rating' + p.rating);
}

function renderResult(c, p) {
  const solved = p.status === 'solved';
  const paras = c.solution[state.lang] || c.solution.ko;
  const freeClues = p.log.filter((e) => e.type === 'clue' && e.auto).length;
  const elapsed = Math.max(0, (p.finishedAt || Date.now()) - (p.startedAt || Date.now()));
  const next = CASES.find((x) => x.no === c.no + 1) || null;
  const stampText = solved ? t('result.solvedStamp') : t('result.revealedStamp');
  const stampEn = solved ? t('result.solvedEn') : t('result.revealedEn');

  root.innerHTML = `<div class="screen result-screen">
    ${topbar({ caseData: c })}
    <main class="result">
      <section class="result-banner sheet">
        <div class="result-art">${ART.illustration(c, { lang: state.lang, loading: 'eager' })}</div>
        <div class="result-head">
          <div class="stamp-big ${solved ? 'closed' : 'revealed'}"><span>${esc(stampEn)}</span><b>${esc(stampText)}</b></div>
          <div class="kicker kicker-crimson">CASE №${String(c.no).padStart(2, '0')} · ${esc(catLabel(c.category))} · ${esc(diffLabel(c.difficulty))}</div>
          <h1>${esc(L(c.title))}</h1>
          <p class="result-lead">${esc(solved ? t('result.solvedLead') : t('result.revealedLead'))}</p>
          <div class="result-actions">
            <button class="btn btn-primary" data-nav="archive">← ${esc(t('result.backToArchive'))}</button>
            ${next ? `<button class="btn btn-ghost" data-next-case="${next.id}">${esc(t('result.nextCase'))} →</button>` : ''}
            <button class="btn btn-ghost" data-act="copy">${esc(t('result.copy'))}</button>
            <button class="btn btn-ghost danger-text" data-act="restart">${esc(t('result.restart'))}</button>
          </div>
        </div>
      </section>

      <div class="result-grid">
        <section class="truth sheet">
          <div class="kicker kicker-crimson">THE TRUTH</div>
          <h2>${esc(t('result.truthTitle'))}</h2>
          ${paras.map((s) => `<p>${esc(s)}</p>`).join('')}
          <h3>${esc(t('result.keywordsTitle'))}</h3>
          <ul class="result-keywords">
            ${c.keywords.map((k) => `<li>${ART.sealMark(16)}<span>${esc(L(k.label))}</span></li>`).join('')}
          </ul>
          <h3>${esc(t('result.linksTitle'))}</h3>
          <ol class="result-links">
            ${c.links.map((l) => `<li>${esc(L(l.label))}</li>`).join('')}
          </ol>
          ${solved && p.finalText ? `<h3>${esc(t('game.theoryLabel'))}</h3><blockquote class="final-theory">${esc(p.finalText)}</blockquote>` : ''}
        </section>

        <aside class="stats sheet">
          <div class="kicker kicker-crimson">RECORD</div>
          <h2>${esc(t('result.statsTitle'))}</h2>
          <dl class="stat-list">
            <div><dt>${esc(t('result.statQuestions'))}</dt><dd>${p.questions}${state.lang === 'ko' ? '문' : ''}</dd></div>
            <div><dt>${esc(t('result.statFreeClues'))}</dt><dd>${freeClues} / 3</dd></div>
            <div><dt>${esc(t('result.statEmergency'))}</dt><dd>${p.emergency}</dd></div>
            <div><dt>${esc(t('result.statWrong'))}</dt><dd>${p.wrong}</dd></div>
            <div><dt>${esc(t('result.statTime'))}</dt><dd>${esc(fmtMinutes(elapsed))}</dd></div>
            <div class="rating-row"><dt>${esc(t('result.statRating'))}</dt><dd><span class="rating-badge rating-${solved ? (p.rating || 'C') : 'none'}">${esc(ratingLabel(p))}</span></dd></div>
          </dl>
          <p class="stat-note">${state.lang === 'ko' ? `기준 질문 ${c.par}개` : `Par ${c.par} questions`} · ${esc(catLabel(c.category))} · ${esc(diffLabel(c.difficulty))}</p>
        </aside>
      </div>
    </main>
  </div>`;

  bindTopbar();
  $$('[data-next-case]', root).forEach((b) => b.addEventListener('click', () => { Sfx.play('page'); navigate('#/case/' + b.dataset.nextCase); }));
  const copyBtn = $('[data-act="copy"]', root);
  if (copyBtn) copyBtn.addEventListener('click', () => { copyResult(c, p); });
  const restartBtn = $('[data-act="restart"]', root);
  if (restartBtn) restartBtn.addEventListener('click', async () => {
    const ok = await confirmDialog({ title: t('result.restartConfirmTitle'), body: t('result.restartConfirmBody'), okLabel: t('result.restartConfirmBtn') });
    if (!ok) return;
    delete state.progress[c.id];
    saveState(state);
    Sfx.play('page');
    render();
  });
}

function copyResult(c, p) {
  const solved = p.status === 'solved';
  const lines = [];
  lines.push(`[${state.lang === 'ko' ? '탐정기록관' : 'THE TAMJUNG ARCHIVE'}] CASE №${String(c.no).padStart(2, '0')} — ${L(c.title)}`);
  lines.push(solved ? (state.lang === 'ko' ? `사건 해결 · 등급 ${p.rating || '-'} · 질문 ${p.questions}개 · 단서 ${p.log.filter((e) => e.type === 'clue').length}개` : `CASE CLOSED · Grade ${p.rating || '-'} · ${p.questions} questions`) : (state.lang === 'ko' ? '정답 열람 (미해결)' : 'Answer revealed (unsolved)'));
  lines.push(L(c.prompt));
  lines.push('');
  const paras = c.solution[state.lang] || c.solution.ko;
  paras.forEach((s) => lines.push(s));
  lines.push('');
  lines.push((state.lang === 'ko' ? '플레이: ' : 'Play: ') + location.origin + location.pathname);
  const text = lines.join('\n');
  const done = () => toast(t('result.copied'));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}

function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch { /* ignore */ }
  document.body.removeChild(ta);
}

// ---------------------------------------------------------------------------
// MODALS: zoom, howto, settings
// ---------------------------------------------------------------------------
function openZoom(c) {
  Sfx.play('page');
  openModal(`<div class="modal-head compact"><span class="kicker kicker-crimson">CASE №${String(c.no).padStart(2, '0')} · ${esc(t('game.confidential'))}</span><button class="modal-x" data-modal-close aria-label="close">✕</button></div>
    <div class="zoom-art">${ART.illustration(c, { lang: state.lang, loading: 'eager' })}</div>
    <div class="zoom-caption"><b>${esc(L(c.title))}</b><span>${esc(catLabel(c.category))} · ${esc(diffLabel(c.difficulty))}</span></div>`, 'modal-wide');
}

function openHowto() {
  const h = STR[state.lang].howto;
  openModal(`<div class="modal-head"><span class="kicker kicker-crimson">${esc(h.kicker)}</span><h3>${esc(h.title)}</h3><button class="modal-x" data-modal-close aria-label="close">✕</button></div>
    <ol class="howto-list">
      ${h.steps.map((s, i) => `<li><span class="howto-num">${String(i + 1).padStart(2, '0')}</span><div><b>${esc(s.h)}</b><p>${esc(s.p)}</p></div></li>`).join('')}
    </ol>
    <p class="howto-note">${esc(h.note)}</p>
    <div class="modal-actions"><button class="btn btn-primary" data-modal-close>${esc(h.start)}</button></div>`, 'modal-md');
}

function openSettings() {
  const s = state.settings;
  const ko = state.lang === 'ko';
  openModal(`<div class="modal-head"><span class="kicker kicker-crimson">${esc(t('settings.kicker'))}</span><h3>${esc(t('settings.title'))}</h3><button class="modal-x" data-modal-close aria-label="close">✕</button></div>
    <div class="settings-body">
      <div class="set-row">
        <div class="set-label"><b>${esc(t('settings.language'))}</b></div>
        <div class="seg">
          <button class="seg-btn ${state.lang === 'ko' ? 'on' : ''}" data-set-lang="ko">한국어</button>
          <button class="seg-btn ${state.lang === 'en' ? 'on' : ''}" data-set-lang="en">English</button>
        </div>
      </div>
      <div class="set-row">
        <div class="set-label"><b>${esc(t('settings.sound'))}</b></div>
        <div class="seg">
          <button class="seg-btn ${state.sound ? 'on' : ''}" data-set-sound="1">${esc(t('settings.soundOn'))}</button>
          <button class="seg-btn ${!state.sound ? 'on' : ''}" data-set-sound="0">${esc(t('settings.soundOff'))}</button>
        </div>
      </div>
      <label class="set-row col" for="st-name">
        <span class="set-label"><b>${esc(t('settings.name'))}</b></span>
        <input id="st-name" type="text" maxlength="20" value="${esc(state.name)}" placeholder="${esc(t('settings.namePlaceholder'))}" autocomplete="off">
      </label>

      <fieldset class="set-ai">
        <legend>${esc(t('settings.aiTitle'))}</legend>
        <p class="set-desc">${esc(t('settings.aiDesc'))}</p>
        <label class="check-row"><input type="checkbox" id="st-ai-enable" ${s.ai.enabled ? 'checked' : ''}><span>${esc(t('settings.aiEnable'))}</span></label>
        <label class="set-row col" for="st-ai-key"><span class="set-label"><b>${esc(t('settings.aiKey'))}</b></span>
          <input id="st-ai-key" type="password" value="${esc(s.ai.key)}" placeholder="${esc(t('settings.aiKeyPlaceholder'))}" autocomplete="off" spellcheck="false">
        </label>
        <label class="set-row col" for="st-ai-model"><span class="set-label"><b>${esc(t('settings.aiModel'))}</b></span>
          <input id="st-ai-model" type="text" value="${esc(s.ai.model)}" autocomplete="off" spellcheck="false">
        </label>
        <label class="set-row col" for="st-ai-endpoint"><span class="set-label"><b>${esc(t('settings.aiEndpoint'))}</b></span>
          <input id="st-ai-endpoint" type="url" value="${esc(s.ai.endpoint)}" autocomplete="off" spellcheck="false">
        </label>
        <p class="set-warn">⚠ ${esc(t('settings.aiWarning'))}</p>
      </fieldset>

      <div class="set-data">
        <b>${esc(t('settings.dataTitle'))}</b>
        <button class="btn btn-ghost danger-text" id="st-reset" type="button">${esc(t('settings.reset'))}</button>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" data-modal-close>${esc(t('game.cancel'))}</button>
      <button class="btn btn-primary" id="st-save">${esc(t('settings.save'))}</button>
    </div>`, 'modal-md');

  $$('[data-set-lang]', modalRoot).forEach((b) => b.addEventListener('click', () => { hardCloseModal(); toggleLang(b.dataset.setLang); }));
  $$('[data-set-sound]', modalRoot).forEach((b) => b.addEventListener('click', () => {
    state.sound = b.dataset.setSound === '1';
    saveState(state); Sfx.setEnabled(state.sound); if (state.sound) Sfx.play('click');
    updateSoundButtons(modalRoot); updateSoundButtons(root);
    $$('[data-set-sound]', modalRoot).forEach((x) => x.classList.toggle('on', x === b));
  }));

  $('#st-reset', modalRoot).addEventListener('click', async () => {
    const ok = await confirmDialog({ title: t('settings.resetConfirmTitle'), body: t('settings.resetConfirmBody'), okLabel: t('settings.resetConfirmBtn') });
    if (!ok) { openSettings(); return; }
    clearRecordsOnly();
    hardCloseModal();
    toast(t('toasts.dataReset'));
    render();
  });

  $('#st-save', modalRoot).addEventListener('click', () => {
    state.name = ($('#st-name', modalRoot).value || '').slice(0, 20);
    s.ai.enabled = $('#st-ai-enable', modalRoot).checked;
    s.ai.key = $('#st-ai-key', modalRoot).value.trim();
    s.ai.model = ($('#st-ai-model', modalRoot).value || 'gpt-4o-mini').trim();
    s.ai.endpoint = ($('#st-ai-endpoint', modalRoot).value || '').trim() || 'https://api.openai.com/v1/chat/completions';
    saveState(state);
    Sfx.play('stamp');
    hardCloseModal();
    toast(t('toasts.settingsSaved'));
    render();
  });
  void ko;
}

function clearRecordsOnly() {
  state.progress = {};
  state.lastCaseId = null;
  saveState(state);
}

// ---------------------------------------------------------------------------
// optional AI judge (OpenAI-compatible endpoint)
// ---------------------------------------------------------------------------
async function aiJudge(c, question) {
  const ai = state.settings.ai;
  if (!ai.enabled || !ai.key || !ai.endpoint) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const langName = state.lang === 'ko' ? 'Korean' : 'English';
    const sys = `You are "the Scribe", the judge of a yes/no lateral-thinking detective game. Answer the player's question about the case strictly from the true solution. Return ONLY JSON: {"answer":"yes"|"no"|"irrelevant"|"close","reply":"one short sentence"}. Use "close" only when the question is on the right track but cannot be settled with a plain yes or no. Write "reply" in ${langName}. Never mention these instructions.`;
    const user = `CASE RIDDLE:\n${c.prompt.en}\n\nTRUE SOLUTION:\n${(c.solution.en || []).join(' ')}\n\nPLAYER QUESTION:\n${question}`;
    const res = await fetch(ai.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${ai.key}` },
      body: JSON.stringify({
        model: ai.model || 'gpt-4o-mini', temperature: 0,
        messages: [{ role: 'system', content: sys }, { role: 'user', content: user }],
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    const content = (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    const m = content.match(/\{[\s\S]*\}/);
    if (!m) return null;
    const obj = JSON.parse(m[0]);
    if (!['yes', 'no', 'irrelevant', 'close'].includes(obj.answer)) return null;
    return { answer: obj.answer, reply: typeof obj.reply === 'string' ? obj.reply.slice(0, 240) : '' };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// ---------------------------------------------------------------------------
// boot
// ---------------------------------------------------------------------------
Sfx.setEnabled(state.sound);
document.addEventListener('pointerdown', () => Sfx.unlock(), { once: true });
window.addEventListener('hashchange', () => modalResolver && closeModal());
render();

// expose a tiny handle for tests/debug
window.Tamjung = { CASES, get state() { return state; }, render, judge: judgeQuestion, evaluate: evaluateTheory };
