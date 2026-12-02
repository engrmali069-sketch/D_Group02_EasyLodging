// Resolve persisted and new property photos relative to the project root.
const hostImageRoot = new URL('../', document.currentScript.src);
function resolveHostImage(path) {
  let local = String(path || '').replace(/^(\.\.?\/)+/, '');
  local = local.replace('images/host-property-1.jpg', 'images/hotel-1.jpg')
    .replace('images/host-property-3.jpg', 'images/hotel-6.jpg');
  return local.startsWith('images/') ? new URL(local, hostImageRoot).href : local;
}

/* ===== EASYLODGING HOST — SET 5 (PAGES 13–15) FULL INTERACTIVITY & PERSISTENCE ===== */
const CURRENCIES = {
  PKR: { symbol: 'PKR ', rate: 1 },
  USD: { symbol: '$', rate: 1 / 278 },
  EUR: { symbol: '€', rate: 1 / 302 },
  GBP: { symbol: '£', rate: 1 / 354 },
  AED: { symbol: 'AED ', rate: 1 / 75.7 }
};
const CURRENCY_ORDER = ['PKR', 'USD', 'EUR', 'GBP', 'AED'];

const DEFAULT_HOST_PROPERTIES = [
  {
    id: 'hp-1',
    name: 'Margalla Sunset Luxury Villa',
    city: 'Islamabad · F-7/2',
    category: 'Luxury Villa',
    ratePKR: 55000,
    active: true,
    nightsBooked: 18,
    rating: 4.9,
    img: 'images/hotel-1.jpg',
    amenities: ['Wi-Fi', 'Parking', 'Pool', 'Breakfast', 'AC', 'Laundry']
  },
  {
    id: 'hp-2',
    name: 'Pinewood Cedar Mountain Cabin',
    city: 'Nathia Gali · Mukshpuri Trail',
    category: 'Mountain Cabin',
    ratePKR: 32000,
    active: true,
    nightsBooked: 14,
    rating: 4.8,
    img: 'images/host-property-2.jpg',
    amenities: ['Wi-Fi', 'Parking', 'Breakfast', 'Laundry']
  },
  {
    id: 'hp-3',
    name: 'Emerald Heights Modern Apartment',
    city: 'Lahore · Gulberg III',
    category: 'Modern Apartment',
    ratePKR: 22500,
    active: true,
    nightsBooked: 11,
    rating: 4.9,
    img: 'images/hotel-6.jpg',
    amenities: ['Wi-Fi', 'Parking', 'AC', 'Laundry']
  }
];

const DEFAULT_BOOKINGS = [
  { id: 'BK-9401', guest: 'Usman Tariq', property: 'Margalla Sunset Luxury Villa', dates: 'Dec 04 – Dec 08, 2026', nights: 4, payoutPKR: 220000, status: 'Confirmed' },
  { id: 'BK-9402', guest: 'Sana Javed', property: 'Pinewood Cedar Mountain Cabin', dates: 'Dec 11 – Dec 14, 2026', nights: 3, payoutPKR: 96000, status: 'Confirmed' },
  { id: 'BK-9403', guest: 'Daniyal Ahmed', property: 'Emerald Heights Modern Apartment', dates: 'Dec 18 – Dec 21, 2026', nights: 3, payoutPKR: 67500, status: 'Pending Check-in' }
];

const HELP_FAQS = [
  {
    id: 'faq-1',
    question: 'How do I list a new property or update nightly PKR pricing?',
    answer: 'Click "+ Add New Property" on your Host Dashboard (or "Edit" next to any existing listing). Update the property title, city/address, category, nightly PKR rate, cover photo, and amenities, then click "Save Listing". Changes go live immediately.'
  },
  {
    id: 'faq-2',
    question: 'When and how are host payouts sent in Pakistan?',
    answer: 'Payouts are released 24 hours after guest check-in directly to your verified Pakistani bank account (IBAN) or Raast ID in PKR, with zero hidden platform deductions.'
  },
  {
    id: 'faq-3',
    question: 'How does the Active / Paused status toggle work?',
    answer: 'Toggling a listing to "Paused" temporarily hides it from new guest searches while keeping all existing confirmed bookings intact. Toggle it back to "Active" anytime with one click.'
  },
  {
    id: 'faq-4',
    question: 'What documents are required from guests at check-in?',
    answer: 'All primary guests must present a valid original CNIC (for Pakistani nationals) or valid Passport (for international travelers) matching the reservation name upon arrival.'
  },
  {
    id: 'faq-5',
    question: 'What is EasyLodging’s standard cancellation and refund policy?',
    answer: 'Guests receive a 100% refund when cancelling at least 48 hours before check-in. Cancellations within 48 hours of check-in retain the first night’s rate as host protection.'
  }
];

const POLICY_DETAILS = {
  id: 'Valid original CNIC or Passport is mandatory for all adult guests at check-in. Digital photocopies alone are not accepted.',
  times: 'Standard Check-in: 2:00 PM PKT · Standard Check-out: 12:00 PM (Noon) PKT. Early check-in is subject to room readiness.',
  guests: 'Maximum occupancy is strictly enforced per listing (up to 6 guests for Luxury Villas, 4 for Cabins, and 3 for Apartments).',
  cancel: 'Flexible 48-hour free cancellation policy. Late cancellations compensate the host for 100% of the first night.',
  payout: 'Host payouts are processed in PKR within 24 hours of successful guest check-in via IBAN or Raast transfer.'
};

/* ===== STORAGE HELPERS ===== */
function getCurrency() {
  const c = localStorage.getItem('el_currency') || 'PKR';
  return CURRENCIES[c] ? c : 'PKR';
}
function setCurrencyGlobal(code) {
  if (!CURRENCIES[code]) return;
  localStorage.setItem('el_currency', code);
  syncNavbarCurrency();
  window.dispatchEvent(new CustomEvent('currencyChanged', { detail: code }));
}
function formatMoney(amountPKR, code) {
  const curr = code || getCurrency();
  const cfg = CURRENCIES[curr] || CURRENCIES.PKR;
  const val = amountPKR * cfg.rate;
  if (curr === 'PKR') return `${cfg.symbol}${Math.round(val).toLocaleString('en-PK')}`;
  return `${cfg.symbol}${Math.round(val).toLocaleString('en-US')}`;
}

function getProperties() {
  try {
    const raw = JSON.parse(localStorage.getItem('el_set5_properties') || 'null');
    if (Array.isArray(raw) && raw.length) return raw;
  } catch {}
  localStorage.setItem('el_set5_properties', JSON.stringify(DEFAULT_HOST_PROPERTIES));
  return [...DEFAULT_HOST_PROPERTIES];
}
function saveProperties(list) {
  localStorage.setItem('el_set5_properties', JSON.stringify(list));
}

function getHostAccount() {
  try {
    const u = JSON.parse(localStorage.getItem('el_set5_host') || 'null');
    if (u && u.name) return u;
  } catch {}
  return { name: '', email: '', iban: 'PK36SCBL0000001123456702' };
}
function saveHostAccount(u) {
  localStorage.setItem('el_set5_host', JSON.stringify(u));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

/* ===== SHARED CHROME ===== */
function syncNavbarCurrency() {
  const code = getCurrency();
  document.querySelectorAll('[data-curr-label]').forEach((el) => { el.textContent = code; });
}

function initSharedChrome() {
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

  const menuBtn = document.getElementById('mobileMenuBtn');
  const navCenter = document.getElementById('navCenter');
  if (menuBtn && navCenter) {
    menuBtn.addEventListener('click', () => navCenter.classList.toggle('mobile-open'));
  }

  syncNavbarCurrency();
  document.querySelectorAll('[data-cycle-currency]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cur = getCurrency();
      const next = CURRENCY_ORDER[(CURRENCY_ORDER.indexOf(cur) + 1) % CURRENCY_ORDER.length];
      setCurrencyGlobal(next);
      showToast(`💱 Currency switched to ${next} — Payouts & rates updated`);
    });
  });

  // Host Profile / Sign In Modal (Starts signed out unless user logs in!)
  const hostModal = document.getElementById('hostProfileModal');
  const hostForm = document.getElementById('hostProfileForm');
  const renderHostBtn = () => {
    const h = getHostAccount();
    document.querySelectorAll('[data-host-trigger]').forEach((el) => {
      if (el.classList.contains('login-btn')) {
        el.textContent = h.name ? `👤 ${h.name.split(' ')[0]}` : 'Host Sign in';
      }
    });
  };
  renderHostBtn();

  document.querySelectorAll('[data-host-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const h = getHostAccount();
      document.getElementById('hostNameInput').value = h.name;
      document.getElementById('hostEmailInput').value = h.email;
      document.getElementById('hostIbanInput').value = h.iban || '';
      hostModal?.classList.add('open');
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => btn.closest('.backdrop')?.classList.remove('open'));
  });
  document.querySelectorAll('.backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => { if (e.target === bg) bg.classList.remove('open'); });
  });

  if (hostForm) {
    hostForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('hostNameInput').value.trim();
      const email = document.getElementById('hostEmailInput').value.trim();
      const iban = document.getElementById('hostIbanInput').value.trim();
      if (!name || !email) return;
      saveHostAccount({ name, email, iban });
      renderHostBtn();
      hostModal.classList.remove('open');
      showToast(`✓ Signed in as Host: ${name}`);
    });
  }

  document.getElementById('hostSignOutBtn')?.addEventListener('click', () => {
    saveHostAccount({ name: '', email: '', iban: '' });
    renderHostBtn();
    hostModal?.classList.remove('open');
    showToast('Signed out of Host account');
  });
}

/* ===== PAGE 13: HOST DASHBOARD ===== */
function initDashboardPage() {
  let statusFilter = 'ALL';

  function renderDashboard() {
    const props = getProperties();
    const curr = getCurrency();

    const activeCount = props.filter((p) => p.active).length;
    const totalNights = props.reduce((sum, p) => sum + (p.active ? Number(p.nightsBooked || 10) : 0), 0);
    const estPayoutPKR = props.reduce((sum, p) => sum + (p.active ? Number(p.ratePKR) * Number(p.nightsBooked || 10) : 0), 0);
    const avgRating = props.length
      ? (props.reduce((sum, p) => sum + Number(p.rating || 4.8), 0) / props.length).toFixed(1)
      : '0.0';

    document.getElementById('kpiActive').textContent = activeCount;
    document.getElementById('kpiActiveSub').textContent = `${props.length} total properties listed`;
    document.getElementById('kpiNights').textContent = `${totalNights} nights`;
    document.getElementById('kpiPayout').textContent = formatMoney(estPayoutPKR, curr);
    document.getElementById('kpiRating').textContent = `★ ${avgRating}`;
    document.getElementById('tableSummaryText').textContent = `${props.length} properties listed · Status toggle = Active / Paused`;

    const filtered = props.filter((p) => {
      if (statusFilter === 'ACTIVE') return p.active;
      if (statusFilter === 'PAUSED') return !p.active;
      return true;
    });

    const tbody = document.getElementById('propTableBody');
    const mobileCards = document.getElementById('mobilePropCards');

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:var(--text-muted);">No properties match this filter.</td></tr>`;
      mobileCards.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);">No properties match this filter.</div>`;
      return;
    }

    tbody.innerHTML = filtered.map((p) => `
      <tr>
        <td>
          <div class="prop-cell">
            <div class="prop-thumb"><img src="${resolveHostImage(p.img)}" alt="${p.name}" /></div>
            <div>
              <div class="prop-title">${p.name}</div>
              <span class="prop-cat">${p.category}</span>
            </div>
          </div>
        </td>
        <td>${p.city}</td>
        <td><strong>${formatMoney(p.ratePKR, curr)}</strong> <span style="color:var(--text-muted);font-size:0.82rem;">/ night</span></td>
        <td>
          <label class="toggle-wrap">
            <button type="button" class="toggle-switch ${p.active ? 'on' : ''}" data-toggle-prop="${p.id}" aria-label="Toggle status for ${p.name}"></button>
            <span class="status-label ${p.active ? 'active' : 'paused'}">${p.active ? 'Active' : 'Paused'}</span>
          </label>
        </td>
        <td>
          <div class="row-actions">
            <a class="btn btn-primary btn-sm" href="./add-edit.html?id=${encodeURIComponent(p.id)}">Edit</a>
            <button type="button" class="btn btn-danger-outline btn-sm" data-del-prop="${p.id}">Delete</button>
          </div>
        </td>
      </tr>
    `).join('');

    mobileCards.innerHTML = filtered.map((p) => `
      <article class="m-prop-card">
        <img src="${resolveHostImage(p.img)}" alt="${p.name}" />
        <div class="m-prop-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div>
              <div class="prop-title">${p.name}</div>
              <div style="font-size:0.84rem;color:var(--text-muted);">${p.city} · ${p.category}</div>
            </div>
            <strong style="color:var(--primary);">${formatMoney(p.ratePKR, curr)}/nt</strong>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
            <label class="toggle-wrap">
              <button type="button" class="toggle-switch ${p.active ? 'on' : ''}" data-toggle-prop="${p.id}"></button>
              <span class="status-label ${p.active ? 'active' : 'paused'}">${p.active ? 'Active' : 'Paused'}</span>
            </label>
            <div class="row-actions">
              <a class="btn btn-primary btn-sm" href="./add-edit.html?id=${encodeURIComponent(p.id)}">Edit</a>
              <button type="button" class="btn btn-danger-outline btn-sm" data-del-prop="${p.id}">Delete</button>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    document.querySelectorAll('[data-toggle-prop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getProperties();
        const item = list.find((x) => x.id === btn.dataset.toggleProp);
        if (item) {
          item.active = !item.active;
          saveProperties(list);
          renderDashboard();
          showToast(`${item.name} is now ${item.active ? 'Active' : 'Paused'}`);
        }
      });
    });

    document.querySelectorAll('[data-del-prop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getProperties();
        const target = list.find((x) => x.id === btn.dataset.delProp);
        saveProperties(list.filter((x) => x.id !== btn.dataset.delProp));
        renderDashboard();
        if (target) showToast(`Deleted "${target.name}"`);
      });
    });
  }

  document.querySelectorAll('[data-status-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-status-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      statusFilter = btn.dataset.statusFilter;
      renderDashboard();
    });
  });

  document.getElementById('resetDemoPropsBtn')?.addEventListener('click', () => {
    saveProperties([...DEFAULT_HOST_PROPERTIES]);
    renderDashboard();
    showToast('✓ Default 3 host properties restored');
  });

  window.addEventListener('currencyChanged', renderDashboard);
  renderDashboard();
}

/* ===== PAGE 14: ADD / EDIT PROPERTY LISTING ===== */
function initEditorPage() {
  const params = new URLSearchParams(window.location.search);
  const editId = params.get('id');
  const props = getProperties();
  const existing = editId ? props.find((p) => p.id === editId) : null;

  const titleEl = document.getElementById('editorPageTitle');
  const nameInput = document.getElementById('propName');
  const cityInput = document.getElementById('propCity');
  const catSelect = document.getElementById('propCategory');
  const rateInput = document.getElementById('propRate');
  const amenityBoxes = document.querySelectorAll('input[name="amenity"]');
  const photoBtns = document.querySelectorAll('.photo-choice');
  let selectedImg = existing ? existing.img : 'images/hotel-1.jpg';

  if (existing) {
    titleEl.textContent = 'Edit Property Listing';
    nameInput.value = existing.name;
    cityInput.value = existing.city;
    catSelect.value = existing.category;
    rateInput.value = existing.ratePKR;
    amenityBoxes.forEach((cb) => {
      cb.checked = (existing.amenities || []).includes(cb.value);
    });
  } else {
    titleEl.textContent = 'Add New Property Listing';
  }

  function syncPhotoSelection() {
    photoBtns.forEach((b) => b.classList.toggle('selected', b.dataset.photo === selectedImg));
  }
  syncPhotoSelection();

  function updateLivePreview() {
    const pName = nameInput.value.trim() || 'Property name';
    const pCity = cityInput.value.trim() || 'City · Address';
    const pCat = catSelect.value || 'Luxury Villa';
    const pRate = Number(rateInput.value || 0);
    const checkedAmenities = Array.from(amenityBoxes).filter((c) => c.checked).map((c) => c.value);

    document.getElementById('prevImg').src = resolveHostImage(selectedImg);
    document.getElementById('prevName').textContent = pName;
    document.getElementById('prevMeta').textContent = `${pCity} · ${pCat}`;
    document.getElementById('prevRate').textContent = pRate > 0 ? `${formatMoney(pRate)} / night` : 'PKR — / night';
    document.getElementById('prevAmenities').innerHTML = checkedAmenities.length
      ? checkedAmenities.map((a) => `<span class="preview-tag">✓ ${a}</span>`).join('')
      : `<span class="preview-tag" style="color:var(--text-muted);">No amenities selected</span>`;
  }

  photoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedImg = btn.dataset.photo;
      syncPhotoSelection();
      updateLivePreview();
    });
  });

  [nameInput, cityInput, catSelect, rateInput].forEach((el) => {
    el.addEventListener('input', updateLivePreview);
    el.addEventListener('change', updateLivePreview);
  });
  amenityBoxes.forEach((cb) => cb.addEventListener('change', updateLivePreview));
  window.addEventListener('currencyChanged', updateLivePreview);
  updateLivePreview();

  document.getElementById('listingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const city = cityInput.value.trim();
    const category = catSelect.value;
    const ratePKR = Math.max(1000, Number(rateInput.value || 25000));
    const amenities = Array.from(amenityBoxes).filter((c) => c.checked).map((c) => c.value);

    if (!name || !city) return;

    const list = getProperties();
    if (existing) {
      const idx = list.findIndex((x) => x.id === existing.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], name, city, category, ratePKR, img: selectedImg, amenities };
      }
    } else {
      list.unshift({
        id: 'hp-' + Date.now(),
        name,
        city,
        category,
        ratePKR,
        active: true,
        nightsBooked: 8,
        rating: 4.9,
        img: selectedImg,
        amenities
      });
    }
    saveProperties(list);
    document.getElementById('savedBanner').classList.add('show');
    showToast('✓ Listing saved — Visible to guests');
  });
}

/* ===== PAGE 15: HELP CENTER & POLICIES ===== */
function initHelpPage() {
  const faqContainer = document.getElementById('faqAccordion');
  const searchInput = document.getElementById('helpSearchInput');
  const ruleDetailBox = document.getElementById('ruleDetailBox');
  let openFaqId = 'faq-1';

  function renderFaqs() {
    const q = (searchInput.value || '').trim().toLowerCase();
    const matched = HELP_FAQS.filter((item) =>
      item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );

    if (!matched.length) {
      faqContainer.innerHTML = `<div class="card" style="text-align:center;color:var(--text-muted);">No help topics matched "${searchInput.value}". Try another keyword or click Contact Support.</div>`;
      return;
    }

    faqContainer.innerHTML = matched.map((item) => {
      const isOpen = openFaqId === item.id;
      return `
        <article class="faq-item ${isOpen ? 'open' : ''}">
          <button type="button" class="faq-q" data-faq-toggle="${item.id}" aria-expanded="${isOpen}">
            <span>${item.question}</span>
            <span class="faq-chevron">▼</span>
          </button>
          <div class="faq-a">${item.answer}</div>
        </article>`;
    }).join('');

    faqContainer.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.faqToggle;
        openFaqId = (openFaqId === id) ? null : id;
        renderFaqs();
      });
    });
  }

  searchInput.addEventListener('input', renderFaqs);
  renderFaqs();

  // Interactive Policy & Check-in Rules Buttons
  document.querySelectorAll('[data-rule-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.ruleKey;
      ruleDetailBox.textContent = POLICY_DETAILS[key] || '';
    });
  });

  // Contact Support Modal (State 4)
  const supportModal = document.getElementById('supportModal');
  document.getElementById('openSupportBtn')?.addEventListener('click', () => {
    supportModal.classList.add('open');
  });
  document.getElementById('supportForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subj = document.getElementById('supportSubject').value.trim();
    supportModal.classList.remove('open');
    document.getElementById('supportForm').reset();
    showToast(`✓ Support request sent${subj ? ` ("${subj}")` : ''} — Our team will reply shortly`);
  });
}

/* ===== BOOKINGS PAGE ===== */
function initBookingsPage() {
  const tbody = document.getElementById('bookingsBody');
  if (!tbody) return;
  function renderBookings() {
    const curr = getCurrency();
    tbody.innerHTML = DEFAULT_BOOKINGS.map((b) => `
      <tr>
        <td><strong>${b.id}</strong></td>
        <td>${b.guest}</td>
        <td>${b.property}</td>
        <td>${b.dates} (${b.nights} nights)</td>
        <td><strong style="color:var(--primary);">${formatMoney(b.payoutPKR, curr)}</strong></td>
        <td><span class="prop-cat">${b.status}</span></td>
      </tr>
    `).join('');
  }
  window.addEventListener('currencyChanged', renderBookings);
  renderBookings();
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();
  const page = document.body.dataset.page;
  if (page === 'dashboard') initDashboardPage();
  if (page === 'editor') initEditorPage();
  if (page === 'help') initHelpPage();
  if (page === 'bookings') initBookingsPage();
});
