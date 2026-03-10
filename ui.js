// ═══════════════════════════════════════════
//   TIRIKCHILIK.COM — Shared UI Module
// ═══════════════════════════════════════════

// ── SVG ICONS ──────────────────────────────
const ICONS = {
  briefcase: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
  building:  `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><path d="M2 22h20"/><path d="M10 6h.01M14 6h.01M10 10h.01M14 10h.01M10 14h.01M14 14h.01"/></svg>`,
  dollar:    `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  user:      `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  search:    `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>`,
  phone:     `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12.1 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 5.86 5.86l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail:      `<svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  pin:       `<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
  upload:    `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  check:     `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
  plus:      `<svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  arrow_r:   `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`,
  close:     `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  lightning: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  brain:     `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>`,
  chart:     `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>`,
  camera:    `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  star:      `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  bell:      `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  refresh:   `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  clock:     `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  code:      `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  home_icon: `<svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
};

// ── TOPBAR HTML ────────────────────────────
function renderTopbar() {
  return `
  <div class="topbar">
    <div class="container">
      <div class="topbar-inner">
        <div class="topbar-left">
          <span class="tb-item">${ICONS.phone} <a href="tel:+998712000000" data-t="tb_phone"></a></span>
          <span class="tb-item">${ICONS.mail} <a href="mailto:info@tirikchilik.com" data-t="tb_email"></a></span>
        </div>
        <div class="topbar-right">
          <div class="lang-switcher">
            <button class="lang-btn" data-lang="uz">🇺🇿 UZ</button>
            <button class="lang-btn" data-lang="ru">🇷🇺 RU</button>
            <button class="lang-btn" data-lang="en">🇬🇧 EN</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// ── NAV HTML ───────────────────────────────
function renderNav(activePage) {
  const pages = {
    home:     'index.html',
    jobs:     'jobs.html',
    employer: 'employer.html',
    worker:   'worker.html',
  };
  return `
  <nav class="main-nav">
    <div class="nav-row">
      <div class="container">
        <div class="nav-inner">
          <a href="index.html" class="logo">
            <div class="logo-pulse"></div>
            Tirikchilik<span style="color:var(--emerald);">.com</span>
          </a>
          <div class="nav-search">
            ${ICONS.search}
            <input type="text" data-ph="nav_search_ph" id="globalSearch">
          </div>
          <div class="nav-links">
            <a href="jobs.html" class="nav-link ${activePage==='jobs'?'active':''}">${ICONS.briefcase} <span data-t="nav_browse"></span></a>
            <a href="#companies" class="nav-link">${ICONS.building} <span data-t="nav_companies"></span></a>
            <a href="#" class="nav-link">${ICONS.dollar} <span data-t="nav_salary"></span></a>
          </div>
          <div class="nav-actions">
            <button class="btn-outline" onclick="openModal('signin')" data-t="nav_signin"></button>
            <button class="btn-primary" onclick="openModal('register')" data-t="nav_register"></button>
          </div>
        </div>
      </div>
    </div>
    <div class="tab-bar">
      <div class="container">
        <div class="tab-bar-inner">
          <button class="tab-item ${activePage==='home'?'active':''}" onclick="location.href='index.html'">
            ${ICONS.home_icon} <span data-t="tab_home"></span>
          </button>
          <button class="tab-item ${activePage==='employer'?'active':''}" onclick="location.href='employer.html'">
            ${ICONS.briefcase} <span data-t="tab_employer"></span>
            <span class="tab-badge badge-green">Pro</span>
          </button>
          <button class="tab-item ${activePage==='worker'?'active':''}" onclick="location.href='worker.html'">
            ${ICONS.user} <span data-t="tab_worker"></span>
            <span class="tab-badge badge-yellow">CV</span>
          </button>
        </div>
      </div>
    </div>
  </nav>`;
}

// ── FOOTER HTML ────────────────────────────
function renderFooter() {
  return `
  <footer>
    <div class="container">
      <div class="footer-inner">
        <div>
          <div class="logo" style="margin-bottom:6px;">
            <div class="logo-pulse"></div>
            Tirikchilik<span style="color:var(--emerald);">.com</span>
          </div>
          <p class="footer-copy" data-t="footer_copy"></p>
        </div>
        <div class="footer-links">
          <a href="#" class="footer-link" data-t="footer_privacy"></a>
          <a href="#" class="footer-link" data-t="footer_terms"></a>
          <a href="employer.html" class="footer-link" data-t="footer_employers"></a>
          <a href="#" class="footer-link" data-t="footer_contact"></a>
          <a href="#" class="footer-link" data-t="footer_help"></a>
        </div>
      </div>
    </div>
  </footer>`;
}

// ── MODAL HTML ─────────────────────────────
function renderModals() {
  return `
  <div class="modal-overlay" id="signinModal">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('signin')">${ICONS.close}</button>
      <div class="modal-title" data-t="signin_title"></div>
      <div class="modal-sub" data-t="signin_sub"></div>
      <div class="form-group" style="margin-bottom:16px;">
        <label data-t="tb_email">Email</label>
        <input type="email" data-ph="tb_email" id="si-email">
      </div>
      <div class="form-group" style="margin-bottom:24px;">
        <label data-t="lbl_password"></label>
        <input type="password" data-ph="ph_password" id="si-pass">
      </div>
      <button class="submit-btn" onclick="doSignin()">${ICONS.user} <span data-t="signin_btn"></span></button>
      <p style="text-align:center;margin-top:16px;font-size:0.83rem;color:var(--gray);">
        <span data-t="no_account"></span>
        <a href="#" style="color:var(--emerald);margin-left:4px;" onclick="switchModal('signin','register')" data-t="register_link"></a>
      </p>
    </div>
  </div>

  <div class="modal-overlay" id="registerModal">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('register')">${ICONS.close}</button>
      <div class="modal-title" data-t="register_title"></div>
      <div class="modal-sub" data-t="register_sub"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px;">
        <div class="form-group">
          <label data-t="lbl_name"></label>
          <input type="text" data-ph="ph_name" id="reg-name">
        </div>
        <div class="form-group">
          <label data-t="lbl_surname"></label>
          <input type="text" data-ph="ph_surname" id="reg-sur">
        </div>
      </div>
      <div class="form-group" style="margin-bottom:14px;">
        <label>Email</label>
        <input type="email" data-ph="tb_email" id="reg-email">
      </div>
      <div class="form-group" style="margin-bottom:24px;">
        <label data-t="lbl_password"></label>
        <input type="password" data-ph="ph_password" id="reg-pass">
      </div>
      <button class="submit-btn" onclick="doRegister()">${ICONS.user} <span data-t="register_btn"></span></button>
      <p style="text-align:center;margin-top:16px;font-size:0.83rem;color:var(--gray);">
        <span data-t="have_account"></span>
        <a href="#" style="color:var(--emerald);margin-left:4px;" onclick="switchModal('register','signin')" data-t="signin_link"></a>
      </p>
    </div>
  </div>

  <div class="toast" id="toastEl">
    ${ICONS.check} <span id="toastMsg"></span>
  </div>`;
}

// ── MODAL LOGIC ────────────────────────────
function openModal(name) {
  document.getElementById(name + 'Modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(name) {
  document.getElementById(name + 'Modal').classList.remove('open');
  document.body.style.overflow = '';
}
function switchModal(from, to) {
  closeModal(from); openModal(to); return false;
}
function doSignin() {
  closeModal('signin');
  showToast(t('toast_saved'));
}
function doRegister() {
  closeModal('register');
  showToast(t('toast_saved'));
}

// Close on overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── TOAST ──────────────────────────────────
function showToast(msg) {
  const el = document.getElementById('toastEl');
  document.getElementById('toastMsg').textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3500);
}

// ── APPLY ──────────────────────────────────
function applyJob(btn) {
  btn.textContent = '✓';
  btn.style.background = 'var(--emerald)';
  btn.style.color = 'var(--navy)';
  btn.disabled = true;
  showToast(t('toast_applied'));
}

// ── TRANSLATION APPLIER ────────────────────
function applyTranslations() {
  // data-t: set textContent
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.dataset.t;
    const val = TRANSLATIONS[getLang()][key];
    if (val !== undefined) el.textContent = val;
  });
  // data-ph: set placeholder
  document.querySelectorAll('[data-ph]').forEach(el => {
    const key = el.dataset.ph;
    const val = TRANSLATIONS[getLang()][key];
    if (val !== undefined) el.placeholder = val;
  });
}

// ── INIT ───────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  applyTranslations();

  // Global search
  const gs = document.getElementById('globalSearch');
  if (gs) {
    gs.addEventListener('keydown', e => {
      if (e.key === 'Enter' && gs.value.trim()) {
        location.href = `jobs.html?q=${encodeURIComponent(gs.value.trim())}`;
      }
    });
  }
});
