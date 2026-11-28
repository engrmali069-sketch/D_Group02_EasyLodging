/* ===== EASYLODGING SET 3 (PAGES 7–9) — BOOKINGS, CART, MODIFY & CANCEL ENGINE ===== */
const _set3Script = document.querySelector('script[src$="js/set3.js"]');
const _scriptSrc = _set3Script ? _set3Script.getAttribute('src') : 'js/set3.js';
const ROOT_PREFIX = _scriptSrc.slice(0, _scriptSrc.length - 'js/set3.js'.length);
const PAGES_PREFIX = ROOT_PREFIX === '' ? 'pages/' : './';

function resolveImg(path) {
  const clean = String(path || '').replace(/^(\.\.\/|\.\/)+/, '');
  return ROOT_PREFIX + clean;
}

function pageHref(file) {
  return PAGES_PREFIX + file;
}

const HOTELS = [
  {
    id: 'h1',
    name: 'The Grand Skyline Hotel',
    city: 'Islamabad · Blue Area',
    rating: '4.9 ★ (312)',
    room: 'Deluxe King Room',
    rate: 28500,
    img: 'images/hotel-1-exterior.jpg'
  },
  {
    id: 'h2',
    name: 'EasyLodging Crest Tower',
    city: 'Islamabad · F-6 Margalla Foothills',
    rating: '4.9 ★ (248)',
    room: 'Executive Suite',
    rate: 37500,
    img: 'images/hotel-2-exterior.jpg'
  },
  {
    id: 'h3',
    name: 'Haveli Shahi Courtyard Boutique',
    city: 'Lahore · Walled City Heritage',
    rating: '4.8 ★ (194)',
    room: 'Royal Jharoka Suite',
    rate: 24500,
    img: 'images/hotel-3-exterior.jpg'
  },
  {
    id: 'h4',
    name: 'Arabian Sea Grand Resort & Spa',
    city: 'Karachi · Clifton Seafront',
    rating: '4.9 ★ (276)',
    room: 'Seafront Terrace Suite',
    rate: 42000,
    img: 'images/hotel-4-exterior.jpg'
  },
  {
    id: 'h5',
    name: 'Pinecrest Alpine Mountain Suite',
    city: 'Hunza Valley · Karimabad',
    rating: '4.8 ★ (163)',
    room: 'Valley View Chalet',
    rate: 26000,
    img: 'images/hotel-5-exterior.jpg'
  }
];

const DEFAULT_BOOKINGS = [
  {
    ref: 'EL-90514',
    hotelId: 'h1',
    hotelName: 'The Grand Skyline Hotel',
    city: 'Islamabad · Blue Area',
    rating: '4.9 ★ (312)',
    img: 'images/hotel-1-exterior.jpg',
    roomType: 'Deluxe King Room',
    checkin: '2026-12-12',
    checkout: '2026-12-15',
    guests: 2,
    nightlyRate: 28500,
    status: 'Upcoming',
    email: 'ali.raza@example.com'
  },
  {
    ref: 'EL-90628',
    hotelId: 'h2',
    hotelName: 'EasyLodging Crest Tower',
    city: 'Islamabad · F-6 Margalla Foothills',
    rating: '4.9 ★ (248)',
    img: 'images/hotel-2-exterior.jpg',
    roomType: 'Executive Suite',
    checkin: '2026-12-20',
    checkout: '2026-12-22',
    guests: 2,
    nightlyRate: 37500,
    status: 'Upcoming',
    email: 'ali.raza@example.com'
  },
  {
    ref: 'EL-90741',
    hotelId: 'h4',
    hotelName: 'Arabian Sea Grand Resort & Spa',
    city: 'Karachi · Clifton Seafront',
    rating: '4.9 ★ (276)',
    img: 'images/hotel-4-exterior.jpg',
    roomType: 'Seafront Terrace Suite',
    checkin: '2027-01-05',
    checkout: '2027-01-08',
    guests: 3,
    nightlyRate: 42000,
    status: 'Upcoming',
    email: 'ali.raza@example.com'
  },
  {
    ref: 'EL-88412',
    hotelId: 'h3',
    hotelName: 'Haveli Shahi Courtyard Boutique',
    city: 'Lahore · Walled City Heritage',
    rating: '4.8 ★ (194)',
    img: 'images/hotel-3-exterior.jpg',
    roomType: 'Royal Jharoka Suite',
    checkin: '2026-10-10',
    checkout: '2026-10-12',
    guests: 2,
    nightlyRate: 24500,
    status: 'Past',
    email: 'ali.raza@example.com'
  },
  {
    ref: 'EL-87905',
    hotelId: 'h5',
    hotelName: 'Pinecrest Alpine Mountain Suite',
    city: 'Hunza Valley · Karimabad',
    rating: '4.8 ★ (163)',
    img: 'images/hotel-5-exterior.jpg',
    roomType: 'Valley View Chalet',
    checkin: '2026-11-02',
    checkout: '2026-11-04',
    guests: 2,
    nightlyRate: 26000,
    status: 'Cancelled',
    email: 'ali.raza@example.com'
  }
];

const formatPKR = (n) => 'PKR ' + Number(n || 0).toLocaleString('en-PK');

function calcNights(checkin, checkout) {
  const diff = Math.round((new Date(checkout) - new Date(checkin)) / 86400000);
  return diff > 0 ? diff : 1;
}

function getBookings() {
  const raw = localStorage.getItem('el_set3_bookings');
  if (!raw) {
    localStorage.setItem('el_set3_bookings', JSON.stringify(DEFAULT_BOOKINGS));
    return [...DEFAULT_BOOKINGS];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...DEFAULT_BOOKINGS];
  } catch {
    return [...DEFAULT_BOOKINGS];
  }
}

function saveBookings(list) {
  localStorage.setItem('el_set3_bookings', JSON.stringify(list));
}

function getCart() {
  try { return JSON.parse(localStorage.getItem('el_set3_cart') || '[]'); }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('el_set3_cart', JSON.stringify(cart));
  updateCartBadge();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

/* ===== THEME & NAVBAR ===== */
function initTheme() {
  const saved = localStorage.getItem('el_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.innerHTML = saved === 'dark' ? '☀️ <span class="hide-xs">Day</span>' : '🌙 <span class="hide-xs">Night</span>';
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('el_theme', next);
      document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
        b.innerHTML = next === 'dark' ? '☀️ <span class="hide-xs">Day</span>' : '🌙 <span class="hide-xs">Night</span>';
      });
    });
  });
}

function initNavbar() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navCenter = document.getElementById('navCenter');
  if (menuBtn && navCenter) {
    menuBtn.addEventListener('click', () => navCenter.classList.toggle('mobile-open'));
  }

  // Sign In modal
  const loginModal = document.getElementById('loginModal');
  const loginForm = document.getElementById('loginForm');
  const renderUser = () => {
    const u = JSON.parse(localStorage.getItem('el_user') || 'null');
    document.querySelectorAll('[data-login-trigger]').forEach((el) => {
      if (el.classList.contains('login-btn')) {
        el.textContent = u ? `👤 ${u.name.split(' ')[0]}` : 'Sign in';
      }
    });
  };
  renderUser();

  document.querySelectorAll('[data-login-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => loginModal && loginModal.classList.add('open'));
  });
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => btn.closest('.backdrop, .drawer-backdrop')?.classList.remove('open'));
  });
  document.querySelectorAll('.backdrop, .drawer-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => { if (e.target === bg) bg.classList.remove('open'); });
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('loginName').value.trim();
      const email = document.getElementById('loginEmail').value.trim();
      if (!name || !email) return;
      localStorage.setItem('el_user', JSON.stringify({ name, email }));
      renderUser();
      loginModal.classList.remove('open');
      showToast(`✓ Signed in as ${name}`);
    });
  }
}

/* ===== CART DRAWER & QUICK BOOK MODAL ===== */
function updateCartBadge() {
  const count = getCart().length;
  document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = count; });
}

function addToCart(hotelId) {
  const hotel = HOTELS.find((h) => h.id === hotelId) || HOTELS[0];
  const cart = getCart();
  cart.push({
    cartId: 'C-' + Date.now() + '-' + Math.floor(Math.random() * 99),
    hotelId: hotel.id,
    hotelName: hotel.name,
    city: hotel.city,
    rating: hotel.rating,
    img: hotel.img,
    roomType: hotel.room,
    checkin: '2026-12-18',
    checkout: '2026-12-20',
    guests: 2,
    nightlyRate: hotel.rate
  });
  saveCart(cart);
  renderCartDrawer();
  showToast(`🛒 Added ${hotel.name} to Cart`);
}

function quickBookHotel(hotelId) {
  const hotel = HOTELS.find((h) => h.id === hotelId) || HOTELS[0];
  const user = JSON.parse(localStorage.getItem('el_user') || 'null');
  const ref = 'EL-' + Math.floor(90000 + Math.random() * 9999);
  const bookings = getBookings();
  bookings.unshift({
    ref,
    hotelId: hotel.id,
    hotelName: hotel.name,
    city: hotel.city,
    rating: hotel.rating,
    img: hotel.img,
    roomType: hotel.room,
    checkin: '2026-12-18',
    checkout: '2026-12-20',
    guests: 2,
    nightlyRate: hotel.rate,
    status: 'Upcoming',
    email: user ? user.email : 'ali.raza@example.com'
  });
  saveBookings(bookings);
  window.location.href = pageHref(`confirmation.html?ref=${ref}`);
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsList');
  const totalEl = document.getElementById('cartTotalPKR');
  const checkoutBtn = document.getElementById('cartCheckoutBtn');
  if (!container) return;

  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = `<div class="empty-state" style="padding:30px 16px;">Your booking cart is empty.<br><small>Click "Book Hotel" to add stays.</small></div>`;
    if (totalEl) totalEl.textContent = formatPKR(0);
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }
  if (checkoutBtn) checkoutBtn.disabled = false;

  let grand = 0;
  container.innerHTML = cart.map((item) => {
    const nights = calcNights(item.checkin, item.checkout);
    const total = nights * item.nightlyRate;
    grand += total;
    return `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${resolveImg(item.img)}" alt="${item.hotelName}" /></div>
        <div>
          <strong style="font-size:0.94rem;">${item.hotelName}</strong>
          <div style="font-size:0.8rem;color:var(--text-muted);">${item.roomType} · ${nights} nights</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
            <strong style="color:var(--primary);font-size:0.9rem;">${formatPKR(total)}</strong>
            <button type="button" class="btn btn-danger-outline btn-sm" data-remove-cart="${item.cartId}">Remove</button>
          </div>
        </div>
      </div>`;
  }).join('');

  if (totalEl) totalEl.textContent = formatPKR(grand);
  container.querySelectorAll('[data-remove-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = getCart().filter((i) => i.cartId !== btn.dataset.removeCart);
      saveCart(next);
      renderCartDrawer();
    });
  });
}

function initCartAndQuickBook() {
  updateCartBadge();
  const drawer = document.getElementById('cartDrawer');
  const bookModal = document.getElementById('quickBookModal');
  const pickerGrid = document.getElementById('hotelPickerGrid');

  document.querySelectorAll('[data-open-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderCartDrawer();
      drawer && drawer.classList.add('open');
    });
  });

  document.querySelectorAll('[data-open-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (pickerGrid) {
        pickerGrid.innerHTML = HOTELS.map((h) => `
          <div class="hotel-pick-card">
            <div class="img-frame img-mini"><img src="${resolveImg(h.img)}" alt="${h.name}" /></div>
            <div class="hotel-pick-body">
              <strong style="font-size:0.98rem;">${h.name}</strong>
              <div style="font-size:0.82rem;color:var(--text-muted);">${h.city} · ${h.rating}</div>
              <div style="font-weight:800;color:var(--primary);font-size:0.95rem;">${formatPKR(h.rate)} / night</div>
              <div class="hotel-pick-actions">
                <button type="button" class="btn btn-primary btn-sm" data-instant-book="${h.id}">Book Now</button>
                <button type="button" class="btn btn-outline btn-sm" data-instant-cart="${h.id}">🛒 Add to Cart</button>
              </div>
            </div>
          </div>
        `).join('');
        pickerGrid.querySelectorAll('[data-instant-book]').forEach((b) =>
          b.addEventListener('click', () => quickBookHotel(b.dataset.instantBook))
        );
        pickerGrid.querySelectorAll('[data-instant-cart]').forEach((b) =>
          b.addEventListener('click', () => addToCart(b.dataset.instantCart))
        );
      }
      bookModal && bookModal.classList.add('open');
    });
  });

  const checkoutBtn = document.getElementById('cartCheckoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = getCart();
      if (!cart.length) return;
      const user = JSON.parse(localStorage.getItem('el_user') || 'null');
      const bookings = getBookings();
      let lastRef = '';
      cart.forEach((item) => {
        const ref = 'EL-' + Math.floor(90000 + Math.random() * 9999);
        lastRef = ref;
        bookings.unshift({
          ref,
          hotelId: item.hotelId,
          hotelName: item.hotelName,
          city: item.city,
          rating: item.rating,
          img: item.img,
          roomType: item.roomType,
          checkin: item.checkin,
          checkout: item.checkout,
          guests: item.guests,
          nightlyRate: item.nightlyRate,
          status: 'Upcoming',
          email: user ? user.email : 'ali.raza@example.com'
        });
      });
      saveBookings(bookings);
      saveCart([]);
      window.location.href = pageHref(`confirmation.html?ref=${lastRef}`);
    });
  }
}

/* ===== PAGE 7: BOOKING CONFIRMATION ===== */
function initConfirmationPage() {
  const params = new URLSearchParams(window.location.search);
  const bookings = getBookings();
  const refParam = params.get('ref');
  const booking = bookings.find((b) => b.ref === refParam) || bookings[0];
  const nights = calcNights(booking.checkin, booking.checkout);
  const total = nights * booking.nightlyRate;

  document.getElementById('confRef').textContent = `Ref: ${booking.ref}`;
  const statusEl = document.getElementById('confStatus');
  statusEl.textContent = booking.status === 'Cancelled' ? '✕ Cancelled' : '✓ Confirmed';
  statusEl.className = 'status-pill ' + (booking.status === 'Cancelled' ? 'status-cancelled' : 'status-confirmed');

  document.getElementById('confImg').src = resolveImg(booking.img);
  document.getElementById('confImg').alt = booking.hotelName;
  document.getElementById('confHotelName').textContent = booking.hotelName;
  document.getElementById('confCity').textContent = booking.city;
  document.getElementById('confRating').textContent = booking.rating;

  document.getElementById('sumCheckin').textContent = booking.checkin;
  document.getElementById('sumCheckout').textContent = booking.checkout;
  document.getElementById('sumRoom').textContent = booking.roomType;
  document.getElementById('sumNightsGuests').textContent = `${nights} Night(s) · ${booking.guests} Guest(s)`;
  document.getElementById('sumTotal').textContent = formatPKR(total);
  document.getElementById('confEmailText').textContent = `Confirmation sent to ${booking.email}`;

  document.getElementById('modifyLink').href = pageHref(`modify.html?ref=${booking.ref}`);
  document.getElementById('printBtn').addEventListener('click', () => window.print());
}

/* ===== PAGE 8: MY BOOKINGS ===== */
function initBookingsPage() {
  const params = new URLSearchParams(window.location.search);
  let activeTab = params.get('tab') || 'Upcoming';
  const tabs = document.querySelectorAll('[data-tab]');
  const listEl = document.getElementById('bookingsList');

  function render() {
    const bookings = getBookings();
    ['Upcoming', 'Past', 'Cancelled'].forEach((status) => {
      const countEl = document.getElementById(`count-${status}`);
      if (countEl) countEl.textContent = bookings.filter((b) => b.status === status).length;
    });

    tabs.forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === activeTab));

    const filtered = bookings.filter((b) => b.status === activeTab);
    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <h3 style="margin-bottom:6px;">No ${activeTab.toLowerCase()} bookings</h3>
          <p style="margin-bottom:14px;">Explore our hotels and book your next stay in seconds.</p>
          <button type="button" class="btn btn-primary" data-open-book>+ Book a Hotel</button>
        </div>`;
      listEl.querySelector('[data-open-book]')?.addEventListener('click', () => {
        document.querySelector('[data-open-book]')?.click();
      });
      return;
    }

    listEl.innerHTML = filtered.map((b) => {
      const nights = calcNights(b.checkin, b.checkout);
      const total = nights * b.nightlyRate;
      const pillClass = b.status === 'Upcoming' ? 'status-upcoming' : (b.status === 'Past' ? 'status-past' : 'status-cancelled');
      return `
        <article class="booking-card">
          <div class="img-frame img-thumb">
            <img src="${resolveImg(b.img)}" alt="${b.hotelName}" />
          </div>
          <div class="booking-info">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="status-pill ${pillClass}">${b.status}</span>
              <span class="ref-chip">${b.ref}</span>
            </div>
            <h3>${b.hotelName}</h3>
            <div class="booking-details">
              <span>📍 ${b.city} · ${b.rating}</span>
              <span>🛏️ ${b.roomType} · ${b.checkin} → ${b.checkout} (${nights} nights, ${b.guests} guests)</span>
            </div>
          </div>
          <div class="booking-actions">
            <div class="booking-price">${formatPKR(total)}</div>
            <div class="booking-btn-group">
              <a class="btn btn-primary btn-sm" href="${pageHref(`modify.html?ref=${b.ref}`)}">Manage Trip</a>
              <a class="btn btn-outline btn-sm" href="${pageHref(`confirmation.html?ref=${b.ref}`)}">Receipt</a>
              <button type="button" class="btn btn-outline btn-sm" data-card-cart="${b.hotelId}">🛒 Cart</button>
            </div>
          </div>
        </article>`;
    }).join('');

    listEl.querySelectorAll('[data-card-cart]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.cardCart));
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      render();
    });
  });
  render();
}

/* ===== PAGE 9: MODIFY / CANCEL BOOKING ===== */
function initModifyPage() {
  const params = new URLSearchParams(window.location.search);
  const bookings = getBookings();
  let currentRef = params.get('ref') || (bookings.find((b) => b.status === 'Upcoming') || bookings[0]).ref;

  const selector = document.getElementById('bookingSelector');
  const ciInput = document.getElementById('modCheckin');
  const coInput = document.getElementById('modCheckout');
  const guestValEl = document.getElementById('guestCountVal');
  const cancelModal = document.getElementById('cancelModal');

  let guestCount = 2;

  function loadBooking(ref) {
    const list = getBookings();
    const b = list.find((item) => item.ref === ref) || list[0];
    currentRef = b.ref;

    if (selector) {
      selector.innerHTML = list.map((item) =>
        `<option value="${item.ref}" ${item.ref === b.ref ? 'selected' : ''}>${item.ref} — ${item.hotelName} (${item.status})</option>`
      ).join('');
    }

    document.getElementById('modRefBadge').textContent = b.ref;
    ciInput.value = b.checkin;
    coInput.value = b.checkout;
    guestCount = b.guests;
    guestValEl.textContent = guestCount;

    // Current booking card
    document.getElementById('curImg').src = resolveImg(b.img);
    document.getElementById('curImg').alt = b.hotelName;
    document.getElementById('curHotel').textContent = b.hotelName;
    document.getElementById('curCity').textContent = b.city;
    document.getElementById('curRoom').textContent = b.roomType;
    document.getElementById('curDates').textContent = `${b.checkin} → ${b.checkout}`;
    const pill = document.getElementById('curStatus');
    pill.textContent = b.status;
    pill.className = 'status-pill ' + (b.status === 'Upcoming' ? 'status-upcoming' : (b.status === 'Past' ? 'status-past' : 'status-cancelled'));

    updateLiveTotal(b);
  }

  function updateLiveTotal(bObj) {
    const list = getBookings();
    const b = bObj || list.find((item) => item.ref === currentRef) || list[0];
    const nights = calcNights(ciInput.value, coInput.value);
    const extraGuestFee = guestCount > 2 ? (guestCount - 2) * 3500 * nights : 0;
    const total = (nights * b.nightlyRate) + extraGuestFee;
    document.getElementById('liveNightsText').textContent = `${nights} night(s) · ${guestCount} guest(s)`;
    document.getElementById('newTotalPKR').textContent = formatPKR(total);
    document.getElementById('curTotal').textContent = formatPKR(total);
  }

  if (selector) {
    selector.addEventListener('change', (e) => loadBooking(e.target.value));
  }
  ciInput.addEventListener('change', () => updateLiveTotal());
  coInput.addEventListener('change', () => updateLiveTotal());

  document.getElementById('guestMinus').addEventListener('click', () => {
    if (guestCount > 1) { guestCount--; guestValEl.textContent = guestCount; updateLiveTotal(); }
  });
  document.getElementById('guestPlus').addEventListener('click', () => {
    if (guestCount < 6) { guestCount++; guestValEl.textContent = guestCount; updateLiveTotal(); }
  });

  // Save Date Changes (State 3)
  document.getElementById('modifyForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const list = getBookings();
    const idx = list.findIndex((item) => item.ref === currentRef);
    if (idx === -1) return;
    list[idx].checkin = ciInput.value;
    list[idx].checkout = coInput.value;
    list[idx].guests = guestCount;
    if (list[idx].status === 'Cancelled') list[idx].status = 'Upcoming';
    saveBookings(list);
    loadBooking(currentRef);
    showToast(`✓ Changes saved for ${currentRef}`);
  });

  // Cancel Booking Confirmation Dialog (State 4)
  document.getElementById('openCancelBtn').addEventListener('click', () => {
    document.getElementById('cancelRefName').textContent = currentRef;
    cancelModal.classList.add('open');
  });
  document.getElementById('keepBookingBtn').addEventListener('click', () => {
    cancelModal.classList.remove('open');
  });
  document.getElementById('confirmCancelBtn').addEventListener('click', () => {
    const list = getBookings();
    const idx = list.findIndex((item) => item.ref === currentRef);
    if (idx !== -1) {
      list[idx].status = 'Cancelled';
      saveBookings(list);
    }
    cancelModal.classList.remove('open');
    loadBooking(currentRef);
    showToast(`Booking ${currentRef} has been cancelled.`);
    setTimeout(() => { window.location.href = pageHref('bookings.html?tab=Cancelled'); }, 1100);
  });

  loadBooking(currentRef);
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initCartAndQuickBook();
  const page = document.body.dataset.page;
  if (page === 'confirmation') initConfirmationPage();
  if (page === 'bookings') initBookingsPage();
  if (page === 'modify') initModifyPage();
});
