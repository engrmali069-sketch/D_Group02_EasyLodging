const IMG_BASE = window.location.pathname.includes('/pages/') ? '../' : '';
/* ===== CURRENCY EXCHANGE & NIGHT THEME CONFIG ===== */
const CURRENCIES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  PKR: { symbol: 'PKR ', rate: 278, label: 'PKR (Rs)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  AED: { symbol: 'AED ', rate: 3.67, label: 'AED' }
};

/* ===== DATA WITH REAL UPLOADED CITY & HOTEL PHOTOS ===== */
const CITIES = [
  {
    id: 'hunza',
    name: 'Hunza Valley',
    region: 'Northern Valleys',
    stays: 42,
    minPrice: 68,
    image: IMG_BASE + 'images/city-hunza.jpg',
    tagline: 'Snow-capped peaks, turquoise rivers & alpine wooden lodges'
  },
  {
    id: 'islamabad',
    name: 'Islamabad',
    region: 'Urban Hubs',
    stays: 86,
    minPrice: 95,
    image: IMG_BASE + 'images/city-islamabad.jpg',
    tagline: 'Modern skyline avenues framed by the lush Margalla Hills'
  },
  {
    id: 'lahore',
    name: 'Lahore',
    region: 'Heritage Centers',
    stays: 74,
    minPrice: 72,
    image: IMG_BASE + 'images/city-lahore.jpg',
    tagline: 'Historic Mughal landmarks, glowing nights & boutique stays'
  },
  {
    id: 'skardu',
    name: 'Swat & Skardu',
    region: 'Northern Valleys',
    stays: 34,
    minPrice: 75,
    image: IMG_BASE + 'images/city-skardu.jpg',
    tagline: 'Emerald pine valleys, glacier rivers & serene mountain chalets'
  },
  {
    id: 'karachi',
    name: 'Karachi',
    region: 'Urban Hubs',
    stays: 65,
    minPrice: 88,
    image: IMG_BASE + 'images/city-karachi.jpg',
    tagline: 'Vibrant coastal nightlife, business towers & sea-view resorts'
  },
  {
    id: 'multan',
    name: 'Multan',
    region: 'Heritage Centers',
    stays: 24,
    minPrice: 58,
    image: IMG_BASE + 'images/city-multan.jpg',
    tagline: 'Red-brick courtyards, lantern-lit arches & timeless hospitality'
  }
];

const LODGINGS = [
  {
    id: 'h1',
    name: 'The Grand Skyline Hotel',
    city: 'Islamabad',
    region: 'Urban Hubs',
    area: 'Blue Area Executive District',
    rating: 4.9,
    stars: 5,
    price: 185,
    amenities: ['Wi-Fi', 'Pool', 'Parking', 'Breakfast'],
    image: IMG_BASE + 'images/hotel-1.jpg'
  },
  {
    id: 'h2',
    name: 'EasyLodging Crest Tower',
    city: 'Islamabad',
    region: 'Urban Hubs',
    area: 'Margalla Foothills, F-6',
    rating: 4.9,
    stars: 5,
    price: 170,
    amenities: ['Wi-Fi', 'Pool', 'Parking', 'Breakfast'],
    image: IMG_BASE + 'images/hotel-2.jpg'
  },
  {
    id: 'h3',
    name: 'Haveli Shahi Courtyard Boutique',
    city: 'Lahore',
    region: 'Heritage Centers',
    area: 'Walled City Heritage Quarter',
    rating: 4.8,
    stars: 5,
    price: 135,
    amenities: ['Wi-Fi', 'Breakfast', 'Parking'],
    image: IMG_BASE + 'images/hotel-3.jpg'
  },
  {
    id: 'h4',
    name: 'Arabian Sea Grand Resort & Spa',
    city: 'Karachi',
    region: 'Urban Hubs',
    area: 'Clifton Seafront Promenade',
    rating: 4.9,
    stars: 5,
    price: 210,
    amenities: ['Wi-Fi', 'Pool', 'Parking', 'Breakfast'],
    image: IMG_BASE + 'images/hotel-4.jpg'
  },
  {
    id: 'h5',
    name: 'Pinecrest Alpine Mountain Suite',
    city: 'Hunza Valley',
    region: 'Northern Valleys',
    area: 'Karimabad Panorama Ridge',
    rating: 4.8,
    stars: 4,
    price: 140,
    amenities: ['Wi-Fi', 'Breakfast', 'Parking'],
    image: IMG_BASE + 'images/hotel-5.jpg'
  },
  {
    id: 'h6',
    name: 'Karakoram Riverfront Wooden Lodges',
    city: 'Swat & Skardu',
    region: 'Northern Valleys',
    area: 'Turquoise River Bend',
    rating: 4.7,
    stars: 4,
    price: 115,
    amenities: ['Wi-Fi', 'Parking', 'Breakfast'],
    image: IMG_BASE + 'images/hotel-6.jpg'
  }
];

/* ===== PERSISTENT STATE (USER + VIP + SAVED + TRIPS + THEME + CURRENCY) ===== */
const state = {
  user: JSON.parse(localStorage.getItem('el_user') || 'null'),
  saved: JSON.parse(localStorage.getItem('el_saved') || '[]'),
  trips: JSON.parse(localStorage.getItem('el_trips') || '[]'),
  theme: localStorage.getItem('el_theme') || 'light',
  currency: CURRENCIES[localStorage.getItem('el_currency')] ? localStorage.getItem('el_currency') : 'USD',
  guests: { adults: 2, children: 0, rooms: 1 }
};

function saveState() {
  localStorage.setItem('el_user', JSON.stringify(state.user));
  localStorage.setItem('el_saved', JSON.stringify(state.saved));
  localStorage.setItem('el_trips', JSON.stringify(state.trips));
  localStorage.setItem('el_theme', state.theme);
  localStorage.setItem('el_currency', state.currency);
}

/* ===== NIGHT MODE & CURRENCY HELPERS ===== */
function applyTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('el_theme', state.theme);
}

function toggleTheme() {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  renderAuthUI();
}

function formatPrice(usdAmount) {
  const cfg = CURRENCIES[state.currency] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cfg.rate);
  return `${cfg.symbol}${converted.toLocaleString()}`;
}

function setCurrency(code) {
  if (!CURRENCIES[code]) return;
  state.currency = code;
  saveState();
  renderAuthUI();
  renderHomeCards();
  if (typeof window.redrawExplore === 'function') window.redrawExplore();
  if (typeof window.redrawSearch === 'function') window.redrawSearch();
}

function isVip() {
  return Boolean(state.user && state.user.role === 'vip');
}

function getEffectivePrice(basePrice) {
  return isVip() ? Math.round(basePrice * 0.8) : basePrice;
}

/* ===== NAVBAR CONTROLS (CURRENCY + NIGHT TOGGLE + AUTH / VIP) ===== */
function renderAuthUI() {
  const slot = document.getElementById('authSlot');
  const vipStrip = document.getElementById('vipStrip');

  if (vipStrip) {
    if (isVip()) {
      vipStrip.classList.add('show');
      vipStrip.innerHTML = `👑 VIP Member Active (${state.user.name}) — 20% VIP Discount unlocked on all stays + Priority Concierge`;
    } else {
      vipStrip.classList.remove('show');
    }
  }

  if (!slot) return;

  const currencyOptions = Object.keys(CURRENCIES)
    .map(code => `<option value="${code}" ${state.currency === code ? 'selected' : ''}>${code}</option>`)
    .join('');

  const utilityControls = `
    <select class="currency-select" id="currencySwitcher" aria-label="Select Currency" title="Currency Exchange">
      ${currencyOptions}
    </select>
    <button class="theme-toggle-btn" id="themeToggleBtn" type="button" aria-label="Toggle Night Mode" title="Switch Day / Night Theme">
      ${state.theme === 'dark' ? '☀️ Day' : '🌙 Night'}
    </button>
  `;

  if (state.user) {
    const initials = state.user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const vipClass = isVip() ? 'is-vip' : '';
    const vipTag = isVip() ? `<span class="vip-chip">VIP</span>` : '';
    slot.innerHTML = `
      ${utilityControls}
      <div class="user-pill ${vipClass}" id="userPill">
        <div class="user-avatar">${isVip() ? '👑' : initials}</div>
        <span>${state.user.name.split(' ')[0]}</span>
        ${vipTag}
        <div class="user-dropdown" id="userDropdown">
          <div class="dropdown-header">
            <strong>${state.user.name}</strong>
            <small>${isVip() ? 'VIP Gold Member • 20% Off' : state.user.email}</small>
          </div>
          <button type="button" onclick="openTripsModal()">My Trips <span>(${state.trips.length})</span></button>
          <button type="button" onclick="openTripsModal()">Saved Stays <span>(${state.saved.length})</span></button>
          ${!isVip() ? `<a href="login.html?tab=vip">Upgrade to VIP <span>👑</span></a>` : ''}
          <button type="button" class="logout-btn" onclick="logoutUser()">Sign Out</button>
        </div>
      </div>
    `;
    document.getElementById('userPill').addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('userDropdown').classList.toggle('open');
    });
  } else {
    slot.innerHTML = `
      ${utilityControls}
      <a class="btn btn-outline" href="login.html?tab=vip" title="VIP Member Login">👑 VIP</a>
      <a class="btn btn-primary" href="login.html">Sign In</a>
    `;
  }

  document.getElementById('currencySwitcher')?.addEventListener('change', (e) => {
    setCurrency(e.target.value);
  });
  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
}

function logoutUser() {
  state.user = null;
  saveState();
  window.location.reload();
}

/* ===== FAVORITES & BOOKING ===== */
function toggleSave(id, btn) {
  if (state.saved.includes(id)) {
    state.saved = state.saved.filter(x => x !== id);
    btn.classList.remove('saved');
    btn.textContent = '♡';
  } else {
    state.saved.push(id);
    btn.classList.add('saved');
    btn.textContent = '♥';
  }
  saveState();
  renderAuthUI();
}

function bookHotel(id) {
  if (!state.user) {
    window.location.href = `login.html?redirect=${encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html')}`;
    return;
  }
  const hotel = LODGINGS.find(h => h.id === id);
  if (!hotel) return;
  const finalPrice = getEffectivePrice(hotel.price);
  state.trips.unshift({
    ...hotel,
    paidPrice: finalPrice,
    vipApplied: isVip(),
    bookedAt: new Date().toLocaleDateString()
  });
  saveState();
  renderAuthUI();
  openBookingConfirm(hotel, finalPrice);
}

function openBookingConfirm(hotel, finalPrice) {
  const modal = document.getElementById('tripsModal');
  const list = document.getElementById('tripsList');
  if (!modal || !list) {
    alert(`Booking confirmed at ${hotel.name} for ${formatPrice(finalPrice)}/night!`);
    return;
  }
  list.innerHTML = `
    <div style="padding:16px;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.4);border-radius:14px;margin-bottom:16px;">
      <strong style="color:var(--primary);font-size:1rem;">✓ Reservation Confirmed!</strong>
      <p style="margin-top:6px;font-size:0.9rem;">${hotel.name} (${hotel.city}) — <strong>${formatPrice(finalPrice)}/night</strong> ${isVip() ? '<span class="vip-chip">VIP 20% OFF</span>' : ''}</p>
    </div>
    <button class="btn btn-primary" style="width:100%;" onclick="openTripsModal()">View All My Trips</button>
  `;
  modal.classList.add('open');
}

function openTripsModal() {
  const modal = document.getElementById('tripsModal');
  const list = document.getElementById('tripsList');
  if (!modal || !list) return;

  if (!state.trips.length && !state.saved.length) {
    list.innerHTML = `<p class="card-meta">No booked trips or saved stays yet. Explore cities and click "Book Now" or tap the heart icon!</p>`;
  } else {
    const bookedHtml = state.trips.map(t => `
      <div style="padding:12px;border:1px solid var(--border);border-radius:12px;margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong>${t.name}</strong>
          <span style="color:var(--primary);font-weight:800;">${formatPrice(t.paidPrice || t.price)}/night</span>
        </div>
        <div class="card-meta">${t.city} • Booked ${t.bookedAt} ${t.vipApplied ? '• 👑 VIP Rate' : ''}</div>
      </div>
    `).join('');
    const savedHtml = state.saved.map(id => {
      const h = LODGINGS.find(x => x.id === id);
      return h ? `<div style="padding:10px;background:var(--surface-2);border-radius:10px;margin-bottom:8px;">♥ <strong>${h.name}</strong> (${h.city}) — ${formatPrice(getEffectivePrice(h.price))}/night</div>` : '';
    }).join('');
    list.innerHTML = `${bookedHtml ? '<h4 style="margin-bottom:8px;">Booked Trips</h4>' + bookedHtml : ''}${savedHtml ? '<h4 style="margin:14px 0 8px;">Saved Stays</h4>' + savedHtml : ''}`;
  }
  modal.classList.add('open');
}

function closeTripsModal() {
  document.getElementById('tripsModal')?.classList.remove('open');
}

/* ===== 4-STATE SEARCH FLOW (HOME PAGE) ===== */
function initHeroSearch() {
  const destField = document.getElementById('destField');
  const dateField = document.getElementById('dateField');
  const guestField = document.getElementById('guestField');
  if (!destField) return;

  const destInput = document.getElementById('destInput');
  const checkin = document.getElementById('checkinInput');
  const checkout = document.getElementById('checkoutInput');
  const dateDisplay = document.getElementById('dateDisplay');
  const guestDisplay = document.getElementById('guestDisplay');
  const errorBox = document.getElementById('searchError');

  const closeAll = () => {
    document.querySelectorAll('.popover').forEach(p => p.classList.remove('open'));
    document.querySelectorAll('.search-field').forEach(f => f.classList.remove('active'));
  };

  [destField, dateField, guestField].forEach(field => {
    field.addEventListener('click', (e) => {
      e.stopPropagation();
      const pop = field.querySelector('.popover');
      const isOpen = pop.classList.contains('open');
      closeAll();
      if (!isOpen) {
        pop.classList.add('open');
        field.classList.add('active');
      }
    });
  });

  document.addEventListener('click', () => {
    closeAll();
    document.getElementById('userDropdown')?.classList.remove('open');
  });

  document.querySelectorAll('.suggestion-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      destInput.value = btn.dataset.city;
      errorBox.classList.remove('show');
      closeAll();
    });
  });

  const updateDateText = () => {
    if (checkin.value && checkout.value) dateDisplay.textContent = `${checkin.value} → ${checkout.value}`;
    else if (checkin.value) dateDisplay.textContent = `From ${checkin.value}`;
  };
  checkin?.addEventListener('change', updateDateText);
  checkout?.addEventListener('change', updateDateText);

  window.adjustGuest = (key, delta, e) => {
    e.stopPropagation();
    const min = key === 'children' ? 0 : 1;
    state.guests[key] = Math.max(min, state.guests[key] + delta);
    document.getElementById(`count-${key}`).textContent = state.guests[key];
    guestDisplay.textContent = `${state.guests.adults} Adults · ${state.guests.children} Children · ${state.guests.rooms} Room`;
  };

  document.getElementById('searchTriggerBtn').addEventListener('click', () => {
    const city = destInput.value.trim();
    if (!city) {
      errorBox.classList.add('show');
      destInput.focus();
      destField.querySelector('.popover').classList.add('open');
      return;
    }
    const params = new URLSearchParams({
      city,
      checkin: checkin.value || '',
      checkout: checkout.value || '',
      guests: state.guests.adults + state.guests.children
    });
    window.location.href = `search.html?${params.toString()}`;
  });
}

/* ===== HOME RENDERER ===== */
function renderHomeCards() {
  const featuredEl = document.getElementById('featuredGrid');
  const trendingEl = document.getElementById('trendingGrid');
  if (!featuredEl || !trendingEl) return;

  featuredEl.innerHTML = CITIES.slice(0, 3).map(c => `
    <a class="card" href="search.html?city=${encodeURIComponent(c.name)}">
      <div class="card-media">
        <img src="${c.image}" alt="${c.name}" loading="lazy">
        <span class="card-badge">${c.region}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${c.name}</h3>
        <p class="card-meta">${c.tagline}</p>
        <div class="card-footer">
          <span class="card-meta">${c.stays} stays</span>
          <span class="price">From ${formatPrice(getEffectivePrice(c.minPrice))}<span>/night</span></span>
        </div>
      </div>
    </a>
  `).join('');

  trendingEl.innerHTML = LODGINGS.slice(0, 3).map(h => {
    const isSaved = state.saved.includes(h.id);
    const eff = getEffectivePrice(h.price);
    return `
      <article class="card">
        <div class="card-media">
          <img src="${h.image}" alt="${h.name}" loading="lazy">
          <span class="card-badge">${h.city}</span>
          ${isVip() ? `<span class="vip-rate-badge">👑 VIP 20% OFF</span>` : ''}
          <button class="fav-btn ${isSaved ? 'saved' : ''}" type="button" onclick="toggleSave('${h.id}', this)">${isSaved ? '♥' : '♡'}</button>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${h.name}</h3>
            <span class="rating-pill">★ ${h.rating}</span>
          </div>
          <p class="card-meta">${h.area}</p>
          <div class="amenity-tags">${h.amenities.map(a => `<span class="tag">${a}</span>`).join('')}</div>
          <div class="card-footer">
            <div class="price">${isVip() ? `<span class="price-old">${formatPrice(h.price)}</span>` : ''}${formatPrice(eff)}<span>/night</span></div>
            <button class="btn btn-primary" type="button" onclick="bookHotel('${h.id}')">Book Now</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ===== EXPLORE CITIES RENDERER ===== */
function initExplorePage() {
  const grid = document.getElementById('exploreGrid');
  if (!grid) return;

  let activeRegion = 'All Cities';
  const searchInput = document.getElementById('citySearchInput');

  const draw = () => {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = CITIES.filter(c => {
      const matchRegion = activeRegion === 'All Cities' || c.region === activeRegion;
      const matchQuery = c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q);
      return matchRegion && matchQuery;
    });

    grid.innerHTML = filtered.map(c => `
      <a class="card" href="search.html?city=${encodeURIComponent(c.name)}">
        <div class="card-media">
          <img src="${c.image}" alt="${c.name}" loading="lazy">
          <span class="card-badge">${c.region}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${c.name}</h3>
          <p class="card-meta">${c.stays} stays available</p>
          <div class="card-footer">
            <span class="price">From ${formatPrice(getEffectivePrice(c.minPrice))}<span>/night</span></span>
            <span style="color:var(--primary);font-weight:700;font-size:0.86rem;">Explore →</span>
          </div>
        </div>
      </a>
    `).join('') || `<p class="card-meta">No cities match "${q}".</p>`;
  };

  window.redrawExplore = draw;

  document.querySelectorAll('.pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeRegion = pill.dataset.region;
      draw();
    });
  });

  searchInput.addEventListener('input', draw);
  draw();
}

/* ===== SEARCH RESULTS RENDERER ===== */
function initSearchResultsPage() {
  const listEl = document.getElementById('resultsList');
  if (!listEl) return;

  const params = new URLSearchParams(window.location.search);
  const queryInput = document.getElementById('resultsCityInput');
  if (queryInput) queryInput.value = params.get('city') || '';

  const priceRange = document.getElementById('priceRange');
  const priceLabel = document.getElementById('priceRangeVal');
  const sortSelect = document.getElementById('sortSelect');
  const countEl = document.getElementById('resultsCount');
  const mapPanel = document.getElementById('mapPanel');
  const mapPins = document.getElementById('mapPins');

  const draw = () => {
    const cityQ = (queryInput?.value || '').trim().toLowerCase();
    const maxPrice = Number(priceRange.value);
    priceLabel.textContent = formatPrice(maxPrice);

    const minStar = Number(document.querySelector('input[name="starFilter"]:checked')?.value || 0);
    const reqAmenities = Array.from(document.querySelectorAll('.amenity-check:checked')).map(c => c.value);

    let items = LODGINGS.filter(h => {
      const eff = getEffectivePrice(h.price);
      const matchCity = !cityQ || h.city.toLowerCase().includes(cityQ) || h.region.toLowerCase().includes(cityQ) || h.name.toLowerCase().includes(cityQ);
      const matchPrice = eff <= maxPrice;
      const matchStar = h.stars >= minStar;
      const matchAmenities = reqAmenities.every(a => h.amenities.includes(a));
      return matchCity && matchPrice && matchStar && matchAmenities;
    });

    if (sortSelect.value === 'price-asc') items.sort((a, b) => getEffectivePrice(a.price) - getEffectivePrice(b.price));
    if (sortSelect.value === 'price-desc') items.sort((a, b) => getEffectivePrice(b.price) - getEffectivePrice(a.price));
    if (sortSelect.value === 'rating') items.sort((a, b) => b.rating - a.rating);

    countEl.textContent = `${items.length} stays found${cityQ ? ' for "' + queryInput.value + '"' : ''}`;

    listEl.innerHTML = items.map(h => {
      const isSaved = state.saved.includes(h.id);
      const eff = getEffectivePrice(h.price);
      return `
        <article class="listing-card">
          <div class="card-media">
            <img src="${h.image}" alt="${h.name}">
            <span class="card-badge">${h.stars}★ Hotel</span>
            ${isVip() ? `<span class="vip-rate-badge">👑 VIP 20% OFF</span>` : ''}
            <button class="fav-btn ${isSaved ? 'saved' : ''}" type="button" onclick="toggleSave('${h.id}', this)">${isSaved ? '♥' : '♡'}</button>
          </div>
          <div class="card-body">
            <div class="card-title-row">
              <h3 class="card-title">${h.name}</h3>
              <span class="rating-pill">★ ${h.rating}</span>
            </div>
            <p class="card-meta">${h.city} • ${h.area}</p>
            <div class="amenity-tags">${h.amenities.map(a => `<span class="tag">${a}</span>`).join('')}</div>
            <div class="card-footer">
              <div class="price">${isVip() ? `<span class="price-old">${formatPrice(h.price)}</span>` : ''}${formatPrice(eff)}<span>/night</span></div>
              <button class="btn btn-primary" type="button" onclick="bookHotel('${h.id}')">View &amp; Book</button>
            </div>
          </div>
        </article>
      `;
    }).join('') || `<p class="card-meta">No stays match your current filters. Try raising the max price or clearing the search box.</p>`;

    mapPins.innerHTML = items.map(h => `
      <button class="map-pin" type="button" onclick="bookHotel('${h.id}')">
        📍 ${h.name} · ${formatPrice(getEffectivePrice(h.price))}
      </button>
    `).join('');
  };

  window.redrawSearch = draw;

  priceRange.addEventListener('input', draw);
  sortSelect.addEventListener('change', draw);
  queryInput?.addEventListener('input', draw);
  document.querySelectorAll('input[name="starFilter"], .amenity-check').forEach(el => el.addEventListener('change', draw));

  document.getElementById('toggleMapBtn')?.addEventListener('click', (e) => {
    const showingMap = mapPanel.classList.toggle('show');
    listEl.style.display = showingMap ? 'none' : 'flex';
    e.target.textContent = showingMap ? 'Show List' : 'Map View';
  });

  document.getElementById('openFilterSheet')?.addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.add('open');
  });
  document.getElementById('closeFilterSheet')?.addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.remove('open');
  });

  draw();
}

/* ===== DEDICATED LOGIN + VIP LOGIN PAGE ===== */
function initLoginPage() {
  const form = document.getElementById('dedicatedAuthForm');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const redirectTarget = params.get('redirect') || 'index.html';
  const initialTab = params.get('tab') || 'login';

  const nameGroup = document.getElementById('nameGroup');
  const vipGroup = document.getElementById('vipCodeGroup');
  const vipBox = document.getElementById('vipInfoBox');
  const submitBtn = document.getElementById('dedicatedSubmitBtn');
  const msgBox = document.getElementById('authMsg');

  window.selectLoginTab = (mode) => {
    form.dataset.mode = mode;
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
    nameGroup.style.display = mode === 'signup' ? 'block' : 'none';
    vipGroup.style.display = mode === 'vip' ? 'block' : 'none';
    vipBox.style.display = mode === 'vip' ? 'block' : 'none';
    msgBox.className = 'auth-msg';

    if (mode === 'vip') {
      submitBtn.textContent = '👑 Unlock VIP Member Access';
      submitBtn.className = 'btn btn-vip';
    } else if (mode === 'signup') {
      submitBtn.textContent = 'Create Account';
      submitBtn.className = 'btn btn-primary';
    } else {
      submitBtn.textContent = 'Sign In';
      submitBtn.className = 'btn btn-primary';
    }
  };

  window.demoVipLogin = () => {
    state.user = { name: 'VIP Guest', email: 'vip@easylodging.pk', role: 'vip' };
    saveState();
    msgBox.className = 'auth-msg success';
    msgBox.textContent = '👑 Welcome VIP Member! Redirecting with 20% off unlocked...';
    setTimeout(() => { window.location.href = redirectTarget; }, 650);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const mode = form.dataset.mode || 'login';
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const fullName = document.getElementById('loginName').value.trim();
    const vipCode = document.getElementById('vipCode').value.trim().toUpperCase();

    if (!email || password.length < 4) {
      msgBox.className = 'auth-msg error';
      msgBox.textContent = 'Please enter a valid email and a password (at least 4 characters).';
      return;
    }

    if (mode === 'vip') {
      const validCodes = ['VIP2026', 'EASYLODGINGVIP', 'GOLD20'];
      if (!validCodes.includes(vipCode)) {
        msgBox.className = 'auth-msg error';
        msgBox.textContent = 'Invalid VIP Access Code. Use VIP2026 (or click One-Click Demo VIP Login).';
        return;
      }
      state.user = { name: fullName || email.split('@')[0], email, role: 'vip' };
    } else {
      state.user = { name: (mode === 'signup' && fullName) ? fullName : email.split('@')[0], email, role: 'standard' };
    }

    saveState();
    msgBox.className = 'auth-msg success';
    msgBox.textContent = mode === 'vip' ? '👑 VIP Login successful! Redirecting...' : '✓ Signed in successfully! Redirecting...';
    setTimeout(() => { window.location.href = redirectTarget; }, 600);
  });

  selectLoginTab(initialTab);
}

/* ===== BOOT ===== */
applyTheme(state.theme);

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  renderAuthUI();
  initHeroSearch();
  renderHomeCards();
  initExplorePage();
  initSearchResultsPage();
  initLoginPage();
});

