// Resolve local image paths from this script so root and nested pages both work.
const imageRoot = new URL('../', document.currentScript.src);
function resolveImage(path) {
  const value = String(path || '');
  const local = value.replace(/^(\.\.?\/)+/, '');
  return local.startsWith('images/') ? new URL(local, imageRoot).href : value;
}

/* ===== EASYLODGING SET 4 (PAGES 10–12) — WISHLISTS, LIVE CURRENCY, PROFILE & PERSISTENT REVIEWS ===== */
const CURRENCIES = {
  PKR: { symbol: 'PKR ', rate: 1, label: 'PKR — Pakistani Rupee' },
  USD: { symbol: '$', rate: 1 / 278, label: 'USD — US Dollar' },
  EUR: { symbol: '€', rate: 1 / 302, label: 'EUR — Euro' },
  GBP: { symbol: '£', rate: 1 / 354, label: 'GBP — British Pound' },
  AED: { symbol: 'AED ', rate: 1 / 75.7, label: 'AED — UAE Dirham' }
};
const CURRENCY_ORDER = ['PKR', 'USD', 'EUR', 'GBP', 'AED'];

const DEFAULT_COLLECTIONS = [
  { id: 'col-1', name: 'Weekend Getaways', img: 'images/collection-1.jpg' },
  { id: 'col-2', name: 'Luxury & Spa', img: 'images/collection-2.jpg' }
];

const DEFAULT_SAVED_STAYS = [
  {
    id: 's1',
    name: 'The Grand Skyline Hotel',
    city: 'Islamabad · Blue Area',
    rating: '4.9 ★ (312)',
    ratePKR: 28500,
    collectionId: 'col-1',
    img: 'images/hotel-1.jpg',
    room: 'Deluxe King Room'
  },
  {
    id: 's2',
    name: 'Emerald Palm Resort & Pool',
    city: 'Karachi · Clifton Seafront',
    rating: '4.9 ★ (276)',
    ratePKR: 42000,
    collectionId: 'col-2',
    img: 'images/hotel-2.jpg',
    room: 'Seafront Pool Villa'
  },
  {
    id: 's3',
    name: 'Haveli Royal Heritage Suites',
    city: 'Lahore · Gulberg Boulevard',
    rating: '4.8 ★ (194)',
    ratePKR: 24500,
    collectionId: 'col-1',
    img: 'images/hotel-3.jpg',
    room: 'Heritage Courtyard Suite'
  },
  {
    id: 's4',
    name: 'Crestline Executive Tower',
    city: 'Islamabad · F-6 Margalla View',
    rating: '4.9 ★ (248)',
    ratePKR: 37500,
    collectionId: 'col-2',
    img: 'images/hotel-4.jpg',
    room: 'Executive Panorama Suite'
  },
  {
    id: 's5',
    name: 'Pinecrest Alpine Lodge',
    city: 'Hunza Valley · Karimabad',
    rating: '4.8 ★ (163)',
    ratePKR: 26000,
    collectionId: 'col-1',
    img: 'images/hotel-5.jpg',
    room: 'Mountain View Chalet'
  },
  {
    id: 's6',
    name: 'Serene Horizon Boutique Spa',
    city: 'Murree · Bhurban Ridge',
    rating: '4.7 ★ (141)',
    ratePKR: 31000,
    collectionId: 'col-2',
    img: 'images/hotel-6.jpg',
    room: 'Ridge Spa Suite'
  }
];

const DEFAULT_PROFILE = {
  fullName: 'Ali Raza',
  email: 'ali.raza@example.com',
  memberSince: 'March 2024',
  currency: 'PKR',
  roomPref: 'King Bed · Non-Smoking'
};

const DEFAULT_REVIEWS = [
  {
    id: 'r1',
    author: 'Hamza Tariq',
    hotel: 'The Grand Skyline Hotel',
    rating: 5,
    date: 'October 2026',
    text: 'Spotless rooms, super fast check-in, and the Margalla Hills view from the balcony was unforgettable. Breakfast buffet had plenty of fresh local and continental options.',
    helpful: 14,
    isUser: false
  },
  {
    id: 'r2',
    author: 'Ayesha Siddiqui',
    hotel: 'Emerald Palm Resort & Pool',
    rating: 5,
    date: 'September 2026',
    text: 'Booked this through EasyLodging for our family weekend. The poolside service was warm and attentive, and our suite matched the photos 100%.',
    helpful: 9,
    isUser: false
  },
  {
    id: 'r3',
    author: 'Bilal Mehmood',
    hotel: 'Haveli Royal Heritage Suites',
    rating: 4,
    date: 'August 2026',
    text: 'Great central location in Lahore with beautiful architecture and very quiet rooms at night. Parking was easy; would definitely stay again on my next work trip.',
    helpful: 6,
    isUser: false
  },
  {
    id: 'r4',
    author: 'Zainab Farooq',
    hotel: 'Pinecrest Alpine Lodge',
    rating: 5,
    date: 'July 2026',
    text: 'Waking up to the valley mist and hot chai on the terrace was magical. Cozy heated rooms, polite staff, and transparent pricing with zero hidden fees.',
    helpful: 11,
    isUser: false
  }
];

/* ===== STORAGE HELPERS ===== */
function getProfile() {
  try {
    const p = JSON.parse(localStorage.getItem('el_set4_profile') || 'null');
    return p ? { ...DEFAULT_PROFILE, ...p } : { ...DEFAULT_PROFILE };
  } catch { return { ...DEFAULT_PROFILE }; }
}
function saveProfile(profile) {
  localStorage.setItem('el_set4_profile', JSON.stringify(profile));
  localStorage.setItem('el_currency', profile.currency);
  syncNavbarCurrency();
}
function getCurrency() {
  const c = localStorage.getItem('el_currency') || getProfile().currency || 'PKR';
  return CURRENCIES[c] ? c : 'PKR';
}
function setCurrencyGlobal(code) {
  if (!CURRENCIES[code]) return;
  const p = getProfile();
  p.currency = code;
  saveProfile(p);
  window.dispatchEvent(new CustomEvent('currencyChanged', { detail: code }));
}
function formatMoney(amountPKR, currencyCode) {
  const code = currencyCode || getCurrency();
  const cfg = CURRENCIES[code] || CURRENCIES.PKR;
  const converted = amountPKR * cfg.rate;
  if (code === 'PKR') return `${cfg.symbol}${Math.round(converted).toLocaleString('en-PK')}`;
  return `${cfg.symbol}${Math.round(converted).toLocaleString('en-US')}`;
}

function getCollections() {
  try {
    const raw = JSON.parse(localStorage.getItem('el_set4_collections') || 'null');
    if (Array.isArray(raw) && raw.length) return raw;
  } catch {}
  localStorage.setItem('el_set4_collections', JSON.stringify(DEFAULT_COLLECTIONS));
  return [...DEFAULT_COLLECTIONS];
}
function saveCollections(list) {
  localStorage.setItem('el_set4_collections', JSON.stringify(list));
}

function getSavedStays() {
  try {
    const raw = JSON.parse(localStorage.getItem('el_set4_stays') || 'null');
    if (Array.isArray(raw)) return raw;
  } catch {}
  localStorage.setItem('el_set4_stays', JSON.stringify(DEFAULT_SAVED_STAYS));
  return [...DEFAULT_SAVED_STAYS];
}
function saveSavedStays(list) {
  localStorage.setItem('el_set4_stays', JSON.stringify(list));
}

function getReviews() {
  try {
    const raw = JSON.parse(localStorage.getItem('el_set4_reviews') || 'null');
    if (Array.isArray(raw) && raw.length) return raw;
  } catch {}
  localStorage.setItem('el_set4_reviews', JSON.stringify(DEFAULT_REVIEWS));
  return [...DEFAULT_REVIEWS];
}
function saveReviews(list) {
  localStorage.setItem('el_set4_reviews', JSON.stringify(list));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

/* ===== SHARED CHROME: THEME, NAVBAR, CURRENCY BUTTON, SIGN IN ===== */
function syncNavbarCurrency() {
  const code = getCurrency();
  document.querySelectorAll('[data-curr-label]').forEach((el) => { el.textContent = code; });
}

function initSharedChrome() {
  // Theme
  const savedTheme = localStorage.getItem('el_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.innerHTML = savedTheme === 'dark' ? '☀️ <span class="hide-xs">Day</span>' : '🌙 <span class="hide-xs">Night</span>';
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('el_theme', next);
      document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
        b.innerHTML = next === 'dark' ? '☀️ <span class="hide-xs">Day</span>' : '🌙 <span class="hide-xs">Night</span>';
      });
    });
  });

  // Mobile Menu
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navCenter = document.getElementById('navCenter');
  if (menuBtn && navCenter) {
    menuBtn.addEventListener('click', () => navCenter.classList.toggle('mobile-open'));
  }

  // Quick Currency Cycle Button in Navbar & Mobile Bar
  syncNavbarCurrency();
  document.querySelectorAll('[data-cycle-currency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cur = getCurrency();
      const next = CURRENCY_ORDER[(CURRENCY_ORDER.indexOf(cur) + 1) % CURRENCY_ORDER.length];
      setCurrencyGlobal(next);
      showToast(`💱 Currency switched to ${next} — All rates updated`);
    });
  });

  // Sign in Modal
  const loginModal = document.getElementById('loginModal');
  const loginForm = document.getElementById('loginForm');
  const renderUser = () => {
    const p = getProfile();
    document.querySelectorAll('[data-login-trigger]').forEach((el) => {
      if (el.classList.contains('login-btn')) {
        el.textContent = `👤 ${p.fullName.split(' ')[0]}`;
      }
    });
  };
  renderUser();

  document.querySelectorAll('[data-login-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = getProfile();
      const n = document.getElementById('loginName');
      const e = document.getElementById('loginEmail');
      if (n) n.value = p.fullName;
      if (e) e.value = p.email;
      loginModal && loginModal.classList.add('open');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => btn.closest('.backdrop')?.classList.remove('open'));
  });
  document.querySelectorAll('.backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => { if (e.target === bg) bg.classList.remove('open'); });
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('loginName').value.trim();
      const email = document.getElementById('loginEmail').value.trim();
      if (!name || !email) return;
      const p = getProfile();
      p.fullName = name;
      p.email = email;
      saveProfile(p);
      renderUser();
      loginModal.classList.remove('open');
      showToast(`✓ Signed in as ${name}`);
      if (document.body.dataset.page === 'profile') window.location.reload();
    });
  }
}

/* ===== PAGE 10: SAVED STAYS & WISHLISTS ===== */
function initSavedPage() {
  let activeCollection = 'ALL';
  let selectedCoverImg = 'images/collection-1.jpg';

  const chipsBar = document.getElementById('collectionChips');
  const collectionsGrid = document.getElementById('collectionsGrid');
  const staysGrid = document.getElementById('savedStaysGrid');
  const newListModal = document.getElementById('newListModal');
  const bookModal = document.getElementById('bookStayModal');
  let activeBookStay = null;

  function renderAll() {
    const collections = getCollections();
    const stays = getSavedStays();
    const curr = getCurrency();

    // 1. Collection Filter Buttons (All Saved + Collections + "+ New List")
    chipsBar.innerHTML = `
      <button type="button" class="chip-btn ${activeCollection === 'ALL' ? 'active' : ''}" data-filter="ALL">
        All Saved <span class="chip-count">${stays.length}</span>
      </button>
      ${collections.map((c) => {
        const cnt = stays.filter((s) => s.collectionId === c.id).length;
        return `<button type="button" class="chip-btn ${activeCollection === c.id ? 'active' : ''}" data-filter="${c.id}">
          ${c.name} <span class="chip-count">${cnt}</span>
        </button>`;
      }).join('')}
      <button type="button" class="chip-btn new-list-btn" id="openNewListBtn">+ New List</button>
    `;

    // 2. Visual Collection Cards with Hotel Pictures
    collectionsGrid.innerHTML = collections.map((c) => {
      const cnt = stays.filter((s) => s.collectionId === c.id).length;
      return `
        <button type="button" class="collection-card ${activeCollection === c.id ? 'active' : ''}" data-filter="${c.id}">
          <div class="img-frame img-collection">
            <img src="${resolveImage(c.img)}" alt="${c.name}" />
          </div>
          <div class="collection-body">
            <h3>${c.name}</h3>
            <p>${cnt} saved stay${cnt === 1 ? '' : 's'}</p>
          </div>
        </button>`;
    }).join('');

    // Wire filter clicks
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCollection = btn.dataset.filter;
        renderAll();
      });
    });

    document.getElementById('openNewListBtn')?.addEventListener('click', () => {
      document.getElementById('newListName').value = '';
      newListModal.classList.add('open');
    });

    // 3. Saved Hotel Photo Cards
    const filtered = activeCollection === 'ALL'
      ? stays
      : stays.filter((s) => s.collectionId === activeCollection);

    if (!filtered.length) {
      staysGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 style="margin-bottom:6px;">No saved stays in this list yet</h3>
          <p style="margin-bottom:14px;">Move any hotel into this list or restore all sample stays.</p>
          <button type="button" class="btn btn-primary btn-sm" id="restoreStaysBtn">Restore Sample Stays</button>
        </div>`;
      document.getElementById('restoreStaysBtn')?.addEventListener('click', () => {
        saveSavedStays([...DEFAULT_SAVED_STAYS]);
        activeCollection = 'ALL';
        renderAll();
        showToast('✓ Sample saved stays restored');
      });
      return;
    }

    staysGrid.innerHTML = filtered.map((s) => {
      const col = collections.find((c) => c.id === s.collectionId);
      return `
        <article class="hotel-card">
          <div class="img-frame img-hotel">
            <img src="${resolveImage(s.img)}" alt="${s.name}" />
          </div>
          <div class="hotel-card-body">
            <div class="hotel-card-top">
              <h3>${s.name}</h3>
              <span class="badge-list">${col ? col.name : 'Saved'}</span>
            </div>
            <div class="hotel-meta">📍 ${s.city} · ${s.rating}</div>
            <div class="hotel-price">${formatMoney(s.ratePKR, curr)} <small>/ night</small></div>
            <select class="move-select" data-move-stay="${s.id}" aria-label="Assign to collection">
              ${collections.map((c) => `<option value="${c.id}" ${c.id === s.collectionId ? 'selected' : ''}>List: ${c.name}</option>`).join('')}
            </select>
            <div class="hotel-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-book-stay="${s.id}">Book Now</button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-remove-stay="${s.id}">Remove</button>
            </div>
          </div>
        </article>`;
    }).join('');

    // Wire Move to List
    staysGrid.querySelectorAll('[data-move-stay]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const list = getSavedStays();
        const item = list.find((x) => x.id === sel.dataset.moveStay);
        if (item) {
          item.collectionId = sel.value;
          saveSavedStays(list);
          renderAll();
          showToast(`✓ Moved "${item.name}" to updated list`);
        }
      });
    });

    // Wire Remove Stay
    staysGrid.querySelectorAll('[data-remove-stay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getSavedStays();
        const removed = list.find((x) => x.id === btn.dataset.removeStay);
        saveSavedStays(list.filter((x) => x.id !== btn.dataset.removeStay));
        renderAll();
        if (removed) showToast(`Removed "${removed.name}" from Saved Stays`);
      });
    });

    // Wire Book Now (Property Details & Instant Booking Modal)
    staysGrid.querySelectorAll('[data-book-stay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBookStay = stays.find((x) => x.id === btn.dataset.bookStay);
        if (!activeBookStay) return;
        document.getElementById('bookImg').src = resolveImage(activeBookStay.img);
        document.getElementById('bookHotelName').textContent = activeBookStay.name;
        document.getElementById('bookHotelMeta').textContent = `${activeBookStay.city} · ${activeBookStay.rating} · ${activeBookStay.room}`;
        updateBookModalTotal();
        bookModal.classList.add('open');
      });
    });
  }

  function updateBookModalTotal() {
    if (!activeBookStay) return;
    const nights = Number(document.getElementById('bookNights').value || 2);
    document.getElementById('bookTotalVal').textContent = formatMoney(activeBookStay.ratePKR * nights);
  }

  document.getElementById('bookNights')?.addEventListener('change', updateBookModalTotal);
  document.getElementById('confirmQuickBookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!activeBookStay) return;
    const ref = 'EL-' + Math.floor(90000 + Math.random() * 9999);
    bookModal.classList.remove('open');
    showToast(`✓ Booked ${activeBookStay.name} (Ref: ${ref})`);
  });

  // Cover photo picker in "+ New List" modal
  document.querySelectorAll('.cover-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cover-opt').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedCoverImg = btn.dataset.cover;
    });
  });

  // Create New List submit
  document.getElementById('newListForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('newListName').value.trim();
    if (!name) return;
    const cols = getCollections();
    const newId = 'col-' + Date.now();
    cols.push({ id: newId, name, img: selectedCoverImg });
    saveCollections(cols);
    activeCollection = newId;
    newListModal.classList.remove('open');
    renderAll();
    showToast(`✓ Created new list "${name}"`);
  });

  document.getElementById('restoreAllTopBtn')?.addEventListener('click', () => {
    saveSavedStays([...DEFAULT_SAVED_STAYS]);
    renderAll();
    showToast('✓ All 6 hotel stays restored');
  });

  window.addEventListener('currencyChanged', renderAll);
  renderAll();
}

/* ===== PAGE 11: TRAVELER PROFILE & PREFERENCES ===== */
function initProfilePage() {
  const form = document.getElementById('profileForm');
  const fullNameInput = document.getElementById('profFullName');
  const emailInput = document.getElementById('profEmail');
  const currencySelect = document.getElementById('profCurrency');
  const roomSelect = document.getElementById('profRoomPref');

  function renderProfileUI() {
    const p = getProfile();
    const curr = getCurrency();

    document.getElementById('cardFullName').textContent = p.fullName;
    document.getElementById('cardEmail').textContent = p.email;
    document.getElementById('cardMemberSince').textContent = `Member since ${p.memberSince}`;

    fullNameInput.value = p.fullName;
    emailInput.value = p.email;
    currencySelect.value = curr;
    roomSelect.value = p.roomPref;

    document.querySelectorAll('.curr-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.curr === curr);
    });
    document.getElementById('liveRateSample').textContent = `${formatMoney(28500, curr)} / night`;
    document.getElementById('liveCurrNote').textContent = `Rates across EasyLodging are now shown in ${curr}`;
  }

  // Instant automatic currency change via Currency Buttons
  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCurrencyGlobal(btn.dataset.curr);
      renderProfileUI();
      showToast(`✓ Currency changed to ${btn.dataset.curr} — Rates updated automatically`);
    });
  });

  // Instant automatic currency change via Dropdown
  currencySelect.addEventListener('change', () => {
    setCurrencyGlobal(currencySelect.value);
    renderProfileUI();
    showToast(`✓ Currency changed to ${currencySelect.value} — Rates updated automatically`);
  });

  // Save Preferences Form (State 2)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const p = getProfile();
    p.fullName = fullNameInput.value.trim() || DEFAULT_PROFILE.fullName;
    p.email = emailInput.value.trim() || DEFAULT_PROFILE.email;
    p.currency = currencySelect.value;
    p.roomPref = roomSelect.value;
    saveProfile(p);
    renderProfileUI();
    showToast(`✓ Preferences saved — Rates now shown in ${p.currency}`);
  });

  document.getElementById('resetProfileBtn')?.addEventListener('click', () => {
    saveProfile({ ...DEFAULT_PROFILE });
    renderProfileUI();
    showToast('Profile & preferences reset to defaults');
  });

  // Account side menu buttons
  document.querySelectorAll('[data-scroll-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.profile-menu .menu-item').forEach((m) => m.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.scrollSection);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  window.addEventListener('currencyChanged', renderProfileUI);
  renderProfileUI();
}

/* ===== PAGE 12: REVIEWS & RATINGS (PERMANENTLY SAVED IN LOCALSTORAGE) ===== */
function initReviewsPage() {
  let selectedStars = 5;
  let activeFilter = 'ALL';
  const starLabels = { 1: '1 / 5 — Poor', 2: '2 / 5 — Fair', 3: '3 / 5 — Good', 4: '4 / 5 — Very Good', 5: '5 / 5 — Excellent' };

  const starBtns = document.querySelectorAll('.star-btn');
  const starLabelEl = document.getElementById('starLabel');
  const reviewerNameInput = document.getElementById('reviewerName');
  const reviewHotelSelect = document.getElementById('reviewHotel');
  const reviewTextInput = document.getElementById('reviewText');
  const reviewsListEl = document.getElementById('reviewsList');

  // Pre-fill reviewer name from profile
  reviewerNameInput.value = getProfile().fullName;

  function paintStars(count, isHover = false) {
    starBtns.forEach((btn) => {
      const val = Number(btn.dataset.star);
      btn.classList.toggle(isHover ? 'hovered' : 'filled', val <= count);
      if (!isHover) btn.classList.remove('hovered');
    });
    starLabelEl.textContent = starLabels[count] || '';
  }

  starBtns.forEach((btn) => {
    const val = Number(btn.dataset.star);
    btn.addEventListener('mouseenter', () => paintStars(val, true));
    btn.addEventListener('mouseleave', () => paintStars(selectedStars, false));
    btn.addEventListener('click', () => {
      selectedStars = val;
      paintStars(selectedStars, false);
    });
  });
  paintStars(selectedStars, false);

  function renderReviews() {
    const reviews = getReviews();
    const total = reviews.length;
    const avg = total ? (reviews.reduce((sum, r) => sum + Number(r.rating), 0) / total) : 0;

    document.getElementById('overallScore').textContent = avg.toFixed(1);
    document.getElementById('overallCount').textContent = `${total} review${total === 1 ? '' : 's'}`;
    document.getElementById('overallStars').textContent = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));

    const filtered = activeFilter === 'ALL'
      ? reviews
      : reviews.filter((r) => activeFilter === '5' ? r.rating === 5 : (activeFilter === '4' ? r.rating === 4 : r.rating <= 3));

    if (!filtered.length) {
      reviewsListEl.innerHTML = `<div class="empty-state">No reviews match this star filter yet.</div>`;
      return;
    }

    reviewsListEl.innerHTML = filtered.map((r) => {
      const initials = r.author.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
      const starsStr = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
      return `
        <article class="review-card">
          <div class="review-head">
            <div class="reviewer-id">
              <div class="reviewer-avatar">
                ${r.isUser ? `<img src="${resolveImage('images/profile-boy.jpg')}" alt="${r.author}" />` : initials}
              </div>
              <div>
                <strong>${r.author}</strong>
                <div style="font-size:0.82rem;color:var(--text-muted);">${r.hotel} · ${r.date}</div>
              </div>
            </div>
            <div class="rating-stars-gold" aria-label="${r.rating} out of 5 stars">${starsStr}</div>
          </div>
          <p class="review-text">${r.text}</p>
          <div class="review-foot">
            <span>Verified EasyLodging Guest</span>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="btn btn-outline btn-sm" data-helpful="${r.id}">👍 Helpful (${r.helpful || 0})</button>
              ${r.isUser ? `<button type="button" class="btn btn-danger-outline btn-sm" data-del-review="${r.id}">Delete</button>` : ''}
            </div>
          </div>
        </article>`;
    }).join('');

    reviewsListEl.querySelectorAll('[data-helpful]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getReviews();
        const target = list.find((x) => x.id === btn.dataset.helpful);
        if (target) {
          target.helpful = (target.helpful || 0) + 1;
          saveReviews(list);
          renderReviews();
        }
      });
    });

    reviewsListEl.querySelectorAll('[data-del-review]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getReviews().filter((x) => x.id !== btn.dataset.delReview);
        saveReviews(list);
        renderReviews();
        showToast('Review deleted');
      });
    });
  }

  // Filter chips
  document.querySelectorAll('[data-rev-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-rev-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.revFilter;
      renderReviews();
    });
  });

  // Submit Review (Saves permanently to localStorage!)
  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const author = reviewerNameInput.value.trim() || getProfile().fullName;
    const hotel = reviewHotelSelect.value;
    const text = reviewTextInput.value.trim();
    if (!text) return;

    const now = new Date();
    const monthYear = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    const list = getReviews();
    list.unshift({
      id: 'r-' + Date.now(),
      author,
      hotel,
      rating: selectedStars,
      date: monthYear,
      text,
      helpful: 0,
      isUser: true
    });
    saveReviews(list);
    reviewTextInput.value = '';
    selectedStars = 5;
    paintStars(5, false);
    activeFilter = 'ALL';
    document.querySelectorAll('[data-rev-filter]').forEach((b) => b.classList.toggle('active', b.dataset.revFilter === 'ALL'));
    renderReviews();
    showToast('✓ Review submitted — Thanks for sharing your stay');
  });

  renderReviews();
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();
  const page = document.body.dataset.page;
  if (page === 'saved') initSavedPage();
  if (page === 'profile') initProfilePage();
  if (page === 'reviews') initReviewsPage();
});

/* ===== PAGE 4: HOSPITALITY DIRECTORY & HOTEL SUB-PAGES (STAFF, GUARD & CHEF) ===== */
const HOTEL_HOSPITALITY_PROFILES = {
  s1: {
    subpage: 'hotel-1.html',
    cityFilter: 'Islamabad',
    staff: [
      { img: 'images/staff-dining-attendant.avif', name: 'Ayesha Malik — Lead Dining Room Attendant', desc: 'Fine-dining table setting, silver service, and attentive VIP guest hospitality.' },
      { img: 'images/staff-concierge-tray.webp', name: 'Tariq & Said — Floor Supervisor & Tray Service', desc: 'Personalized floor supervision, prompt room service, and courteous lounge care.' },
      { img: 'images/staff-team-briefing.webp', name: 'Morning Shift Hospitality & Service Team', desc: 'Daily quality briefing ensuring seamless coordination between dining hall and kitchen.' }
    ],
    guard: [
      { img: 'images/guard-security.jpg', name: 'Chief Security Officer — Main Entrance & Lobby Guard', desc: '24/7 uniformed perimeter security, CNIC/Passport guest verification, and valet gate patrol.' }
    ],
    chef: [
      { img: 'images/chef-executive.avif', name: 'Master Chef Kenji — Executive Culinary Head', desc: 'Live preparation counter, fresh sashimi, and signature international gourmet dishes.' },
      { img: 'images/chef-special-menu.jpg', name: 'Chef’s Special Foods À La Carte Menu', desc: 'Signature noodle bowls, crispy platters, glazed chicken specialties, and house sauces.', isMenu: true }
    ]
  },
  s2: {
    subpage: 'hotel-2.html',
    cityFilter: 'Karachi',
    staff: [
      { img: 'images/staff-restaurant-hall.webp', name: 'Sunlit Seafront Restaurant Service Brigade', desc: 'All-day oceanfront dining hosts providing warm table-side guest hospitality.' },
      { img: 'images/staff-bistro-server.jpg', name: 'Sara Ahmed — Coastal Bistro & Terrace Server', desc: 'Morning espresso, à la carte breakfast service, and personalized guest assistance.' },
      { img: 'images/staff-concierge-tray.webp', name: 'Poolside & Suite Tray Service Attendants', desc: 'Dedicated poolside refreshment service and private villa dining delivery.' }
    ],
    guard: [
      { img: 'images/guard-security.jpg', name: 'Clifton Seafront Gate & Poolside Security Guard', desc: '24-hour uniformed resort security, private beach access control, and CCTV monitoring.' }
    ],
    chef: [
      { img: 'images/chef-executive.avif', name: 'Executive Resort Master Chef', desc: 'Fresh coastal seafood, live carving station, and tailored family & corporate menus.' },
      { img: 'images/chef-weekly-menu.jpg', name: 'Weekly Pakistani & Continental Feast Menu', desc: 'Daily rotating Chicken Biryani, Kabab Masala, Pulao, and traditional specialties.', isMenu: true }
    ]
  },
  s3: {
    subpage: 'hotel-3.html',
    cityFilter: 'Lahore',
    staff: [
      { img: 'images/staff-evening-host.jpg', name: 'Kamran Shah — Evening Lounge & Courtyard Host', desc: 'Dedicated evening order taking, private courtyard dining, and concierge care.' },
      { img: 'images/staff-team-briefing.webp', name: 'Heritage Suites Hospitality Crew', desc: 'Coordinated banquet, housekeeping, and guest relations brigade.' },
      { img: 'images/staff-dining-attendant.avif', name: 'Royal Dining Room Table Attendant', desc: 'Formal table presentation and attentive evening dinner service.' }
    ],
    guard: [
      { img: 'images/guard-security.jpg', name: 'Gulberg Courtyard Heritage Security Guard', desc: 'Round-the-clock uniformed gate watch, secure underground parking, and guest escort.' }
    ],
    chef: [
      { img: 'images/chef-executive.avif', name: 'Head Culinary Master Chef', desc: 'Artisanal kitchen leadership blending Lahori heritage recipes with modern plating.' },
      { img: 'images/chef-weekly-menu.jpg', name: 'Royal Weekly Desi & Economy Menu', desc: 'Chicken Kofta Masala, Beef Nihari, Aloo Gobi, and freshly baked tandoor breads.', isMenu: true }
    ]
  },
  s4: {
    subpage: 'hotel-4.html',
    cityFilter: 'Islamabad',
    staff: [
      { img: 'images/staff-concierge-tray.webp', name: 'Executive Floor Butler & Tray Service', desc: 'Prompt in-suite dining and corporate executive lounge hospitality.' },
      { img: 'images/staff-dining-attendant.avif', name: 'Skyline Panorama Dining Attendant', desc: 'Formal table setup and business luncheon service.' },
      { img: 'images/staff-restaurant-hall.webp', name: 'Margalla View Dining Hall Staff', desc: 'Daytime executive dining and international delegation hospitality.' }
    ],
    guard: [
      { img: 'images/guard-security.jpg', name: 'F-6 Executive Tower Security Guard', desc: 'Strict access control, baggage screening, and 24/7 uniformed security detail.' }
    ],
    chef: [
      { img: 'images/chef-executive.avif', name: 'Executive Tower Culinary Chef', desc: 'Precision culinary craft for business travelers and diplomatic guests.' },
      { img: 'images/chef-special-menu.jpg', name: 'Executive Tower Special Foods Card', desc: 'Express gourmet platters, crispy specialties, and chef-crafted bowls.', isMenu: true }
    ]
  },
  s5: {
    subpage: 'hotel-5.html',
    cityFilter: 'Hunza Valley',
    staff: [
      { img: 'images/staff-bistro-server.jpg', name: 'Alpine Terrace Café Attendant', desc: 'Warm mountain hospitality, fresh chai & coffee service, and excursion desk.' },
      { img: 'images/staff-restaurant-hall.webp', name: 'Valley View Dining Hall Team', desc: 'Panoramic breakfast and dinner service overlooking Karimabad peaks.' },
      { img: 'images/staff-team-briefing.webp', name: 'Mountain Lodge Hospitality Crew', desc: 'Coordinated guest comfort, heated chalet service, and dining hospitality.' }
    ],
    guard: [
      { img: 'images/guard-security.jpg', name: 'Alpine Lodge Night & Gate Security Guard', desc: '24/7 uniformed mountain lodge patrol, safe parking, and winter weather assistance.' }
    ],
    chef: [
      { img: 'images/chef-executive.avif', name: 'Lodge Master Chef', desc: 'Hearty high-altitude cuisine and fresh local dishes prepared daily.' },
      { img: 'images/chef-weekly-menu.jpg', name: 'Lodge Weekly Comfort Menu', desc: 'Hot karahi, masala curries, biryani, and freshly baked breads.', isMenu: true }
    ]
  },
  s6: {
    subpage: 'hotel-6.html',
    cityFilter: 'Murree',
    staff: [
      { img: 'images/staff-evening-host.jpg', name: 'Ridge Lounge & Spa Dining Host', desc: 'Candlelit dinner service and tailored wellness refreshment menus.' },
      { img: 'images/staff-team-briefing.webp', name: 'Boutique Spa & Dining Brigade', desc: 'Full-service guest relations, spa reception, and dining coordination.' },
      { img: 'images/staff-bistro-server.jpg', name: 'Pine Terrace Café Server', desc: 'Afternoon tea, fresh pastries, and attentive terrace hospitality.' }
    ],
    guard: [
      { img: 'images/guard-security.jpg', name: 'Bhurban Ridge Entrance Security Guard', desc: '24-hour uniformed gate security and private guest parking supervision.' }
    ],
    chef: [
      { img: 'images/chef-executive.avif', name: 'Boutique Culinary Master Chef', desc: 'Healthy spa cuisine and signature evening tasting dishes.' },
      { img: 'images/chef-special-menu.jpg', name: 'Ridge Café Special Foods Menu', desc: 'Freshly prepared platters, snacks, and chef specials.', isMenu: true }
    ]
  }
};

let activeHospitalityCity = 'ALL';

function renderHospitalityDirectory() {
  const grid = document.getElementById('hospitalityHotelsGrid');
  const chipsBar = document.getElementById('hospitalityCityChips');
  if (!grid) return;

  const curr = typeof getCurrency === 'function' ? getCurrency() : 'PKR';
  const cities = ['ALL', 'Islamabad', 'Karachi', 'Lahore', 'Hunza Valley', 'Murree'];

  if (chipsBar) {
    chipsBar.innerHTML = cities.map((c) => `
      <button type="button" class="chip ${activeHospitalityCity === c ? 'active' : ''}" data-hosp-city="${c}">
        ${c === 'ALL' ? 'All Hotels (6)' : c}
      </button>
    `).join('');

    chipsBar.querySelectorAll('[data-hosp-city]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHospitalityCity = btn.dataset.hospCity;
        renderHospitalityDirectory();
      });
    });
  }

  const filtered = DEFAULT_SAVED_STAYS.filter((h) => {
    if (activeHospitalityCity === 'ALL') return true;
    return HOTEL_HOSPITALITY_PROFILES[h.id].cityFilter === activeHospitalityCity;
  });

  grid.innerHTML = filtered.map((hotel) => {
    const profile = HOTEL_HOSPITALITY_PROFILES[hotel.id];
    return `
      <article class="stay-card">
        <div class="stay-media">
          <img src="${resolveImage(hotel.img)}" alt="${hotel.name}" />
          <span class="stay-badge">${hotel.rating}</span>
        </div>
        <div class="stay-body">
          <h3 class="stay-title">${hotel.name}</h3>
          <div class="stay-meta">${hotel.city} · ${hotel.room}</div>
          <div class="stay-price">
            <strong>${typeof formatMoney === 'function' ? formatMoney(hotel.ratePKR, curr) : 'PKR ' + hotel.ratePKR}</strong> / night
          </div>
          <p style="font-size:0.84rem;color:var(--text-muted);margin:6px 0 12px;">
            Inspect dedicated <strong>Staff</strong>, <strong>24/7 Security Guard</strong>, and <strong>Executive Chef</strong> teams inside this hotel.
          </p>
          <a class="btn btn-primary btn-block" href="./${profile.subpage}">Open Hotel Sub-Page (Staff, Guard &amp; Chef) →</a>
        </div>
      </article>
    `;
  }).join('');
}

function renderHotelSubpage() {
  const root = document.getElementById('hotelSubpageRoot');
  if (!root) return;

  const hotelId = document.body.dataset.hotelId || 's1';
  const hotel = DEFAULT_SAVED_STAYS.find((h) => h.id === hotelId) || DEFAULT_SAVED_STAYS[0];
  const profile = HOTEL_HOSPITALITY_PROFILES[hotel.id];
  const curr = typeof getCurrency === 'function' ? getCurrency() : 'PKR';

  const switcherLinks = DEFAULT_SAVED_STAYS.map((h) => `
    <a class="btn btn-sm ${h.id === hotel.id ? 'btn-primary' : 'btn-outline'}" href="./${HOTEL_HOSPITALITY_PROFILES[h.id].subpage}">
      ${h.name}
    </a>
  `).join('');

  const renderCards = (items, badgeLabel, badgeClass) => items.map((item) => `
    <article class="hosp-card ${item.isMenu ? 'menu-card' : ''}">
      <img src="${resolveImage(item.img)}" alt="${item.name}" />
      <div class="hosp-card-body">
        <div><span class="role-badge ${badgeClass}">${badgeLabel}</span></div>
        <h3 class="hosp-card-title">${item.name}</h3>
        <p class="hosp-card-desc">${item.desc}</p>
      </div>
    </article>
  `).join('');

  root.innerHTML = `
    <div style="margin-top:20px;">
      <a class="btn btn-outline btn-sm" href="./hospitality.html">← Back to Hospitality Directory</a>
      <div class="hotel-switcher-bar">${switcherLinks}</div>
    </div>

    <section class="hotel-hero-banner">
      <img src="${resolveImage(hotel.img)}" alt="${hotel.name}" />
      <div class="hotel-hero-info">
        <div><span class="role-badge">Verified EasyLodging Hotel Sub-Page</span></div>
        <h1 class="page-title">${hotel.name}</h1>
        <p class="page-subtitle">${hotel.city} · ${hotel.room} · ${hotel.rating}</p>
        <div style="font-size:1.3rem;font-weight:900;color:var(--primary);">
          ${typeof formatMoney === 'function' ? formatMoney(hotel.ratePKR, curr) : 'PKR ' + hotel.ratePKR}
          <span style="font-size:0.88rem;font-weight:600;color:var(--text-muted);">/ night</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
          <a class="btn btn-primary" href="./saved.html">Book This Hotel</a>
          <a class="btn btn-outline" href="./reviews.html">Read Guest Reviews</a>
        </div>
      </div>
    </section>

    <!-- 1. STAFF PLACE -->
    <section class="hosp-section" aria-label="Hotel Hospitality Staff">
      <div class="hosp-section-head">
        <h2>1. Staff Place — Hotel Hospitality &amp; Dining Staff</h2>
        <span class="role-badge">Hospitality Staff</span>
      </div>
      <div class="hosp-grid">
        ${renderCards(profile.staff, 'Staff Team', '')}
      </div>
    </section>

    <!-- 2. GUARD PLACE -->
    <section class="hosp-section" aria-label="Hotel Security Guard">
      <div class="hosp-section-head">
        <h2>2. Guard Place — 24/7 Hotel Security &amp; Gate Guard</h2>
        <span class="role-badge role-badge-guard">Security Guard</span>
      </div>
      <div class="hosp-grid">
        ${renderCards(profile.guard, 'Security Guard', 'role-badge-guard')}
      </div>
    </section>

    <!-- 3. CHEF PLACE -->
    <section class="hosp-section" aria-label="Executive Chef and Menus">
      <div class="hosp-section-head">
        <h2>3. Chef Place — Executive Chef &amp; Culinary Menus</h2>
        <span class="role-badge role-badge-chef">Executive Chef</span>
      </div>
      <div class="hosp-grid">
        ${renderCards(profile.chef, 'Chef & Kitchen', 'role-badge-chef')}
      </div>
    </section>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'hospitality') {
    renderHospitalityDirectory();
    window.addEventListener('currencyChanged', renderHospitalityDirectory);
  }
  if (page === 'hotel-subpage') {
    renderHotelSubpage();
    window.addEventListener('currencyChanged', renderHotelSubpage);
  }
});
