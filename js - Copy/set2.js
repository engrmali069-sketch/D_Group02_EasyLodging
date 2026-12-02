// Resolve local image paths from this script so root and nested pages both work.
const imageRoot = new URL('../', document.currentScript.src);
function resolveImage(path) {
  const value = String(path || '');
  const local = value.replace(/^(\.\.?\/)+/, '');
  return local.startsWith('images/') ? new URL(local, imageRoot).href : value;
}

/* ===== EASYLODGING SET 2 (v3) — SHARED STATE, 4 ROOM CATEGORIES & BOOKING ENGINE ===== */
const HOTELS = {
  h1: {
    id: 'h1',
    name: 'The Grand Skyline Hotel',
    city: 'Islamabad · Blue Area Executive District',
    rating: '4.9 ★ (312 reviews)',
    baseRate: 28500,
    overview: 'Contemporary five-star sanctuary overlooking the Margalla Hills with executive lounges, heated rooftop pool, and seamless airport access.',
    images: [
      'images/hotel-1-exterior.jpg',
      'images/room-1.jpg',
      'images/room-2.jpg',
      'images/room-3.jpg',
      'images/room-4.jpg'
    ],
    rooms: [
      { id: 'std', tag: 'Deluxe Room', name: 'Deluxe Room', sleeps: 2, bed: '1 King Bed · City View', rate: 28500, freeCancel: true, img: 'images/room-1.jpg' },
      { id: 'exec', tag: 'Executive Room', name: 'Executive Room', sleeps: 3, bed: '1 King + Lounge Area', rate: 41000, freeCancel: true, img: 'images/room-2.jpg' },
      { id: 'fam', tag: 'Family Room', name: 'Family Room', sleeps: 4, bed: '2 Queen Beds · Balcony', rate: 54000, freeCancel: true, img: 'images/room-3.jpg' },
      { id: 'royal', tag: 'Premium Suite', name: 'Premium Suite', sleeps: 4, bed: '2 King Beds · Panoramic View', rate: 72000, freeCancel: true, img: 'images/room-4.jpg' }
    ]
  },
  h2: {
    id: 'h2',
    name: 'EasyLodging Crest Tower',
    city: 'Islamabad · Margalla Foothills, F-6',
    rating: '4.9 ★ (248 reviews)',
    baseRate: 26000,
    overview: 'Architectural glass tower offering quiet hillside views, artisan breakfast buffet, and business-ready suites.',
    images: [
      'images/hotel-2-exterior.jpg',
      'images/room-1.jpg',
      'images/room-2.jpg',
      'images/room-3.jpg',
      'images/room-4.jpg'
    ],
    rooms: [
      { id: 'std', tag: 'Deluxe', name: 'Superior City Room', sleeps: 2, bed: '1 Queen Bed', rate: 26000, freeCancel: true, img: 'images/room-1.jpg' },
      { id: 'exec', tag: 'Executive', name: 'Crest Club Suite', sleeps: 2, bed: '1 King Bed · Work Desk', rate: 37500, freeCancel: true, img: 'images/room-2.jpg' },
      { id: 'fam', tag: 'Family', name: 'Foothills Family Suite', sleeps: 4, bed: '2 Queen Beds', rate: 49500, freeCancel: true, img: 'images/room-3.jpg' },
      { id: 'royal', tag: 'Luxury Suite', name: 'Panoramic Crest Penthouse', sleeps: 4, bed: '2 King Beds', rate: 65000, freeCancel: true, img: 'images/room-4.jpg' }
    ]
  },
  h3: {
    id: 'h3',
    name: 'Haveli Shahi Courtyard Boutique',
    city: 'Lahore · Walled City Heritage Quarter',
    rating: '4.8 ★ (194 reviews)',
    baseRate: 21500,
    overview: 'Restored Mughal-era courtyard residence featuring hand-carved jharokas, rooftop dining, and warm Lahori hospitality.',
    images: [
      'images/hotel-3-exterior.jpg',
      'images/room-1.jpg',
      'images/room-2.jpg',
      'images/room-3.jpg',
      'images/room-4.jpg'
    ],
    rooms: [
      { id: 'std', tag: 'Deluxe', name: 'Heritage Courtyard Room', sleeps: 2, bed: '1 Queen Bed', rate: 21500, freeCancel: true, img: 'images/room-1.jpg' },
      { id: 'exec', tag: 'Executive', name: 'Royal Jharoka Suite', sleeps: 3, bed: '1 King Bed', rate: 32000, freeCancel: true, img: 'images/room-2.jpg' },
      { id: 'fam', tag: 'Family', name: 'Diwan Family Suite', sleeps: 4, bed: '2 Queen Beds', rate: 44000, freeCancel: true, img: 'images/room-3.jpg' },
      { id: 'royal', tag: 'Luxury Suite', name: 'Shahi Haveli Grand Suite', sleeps: 4, bed: '2 King Beds · Terrace', rate: 58000, freeCancel: true, img: 'images/room-4.jpg' }
    ]
  },
  h4: {
    id: 'h4',
    name: 'Arabian Sea Grand Resort & Spa',
    city: 'Karachi · Clifton Seafront Promenade',
    rating: '4.9 ★ (276 reviews)',
    baseRate: 33000,
    overview: 'Oceanfront retreat with infinity pool, coastal fine dining, and breezy private balconies overlooking the Arabian Sea.',
    images: [
      'images/hotel-4-exterior.jpg',
      'images/room-1.jpg',
      'images/room-2.jpg',
      'images/room-3.jpg',
      'images/room-4.jpg'
    ],
    rooms: [
      { id: 'std', tag: 'Deluxe', name: 'Ocean Breeze Room', sleeps: 2, bed: '1 King Bed', rate: 33000, freeCancel: true, img: 'images/room-1.jpg' },
      { id: 'exec', tag: 'Executive', name: 'Seafront Terrace Suite', sleeps: 3, bed: '1 King + Daybed', rate: 46500, freeCancel: true, img: 'images/room-2.jpg' },
      { id: 'fam', tag: 'Family', name: 'Coastal Family Suite', sleeps: 4, bed: '2 Queen Beds', rate: 59000, freeCancel: true, img: 'images/room-3.jpg' },
      { id: 'royal', tag: 'Luxury Suite', name: 'Grand Coastal Villa', sleeps: 4, bed: '2 King Beds · Sea View', rate: 75000, freeCancel: true, img: 'images/room-4.jpg' }
    ]
  },
  h5: {
    id: 'h5',
    name: 'Pinecrest Alpine Mountain Suite',
    city: 'Hunza Valley · Karimabad Panorama Ridge',
    rating: '4.8 ★ (163 reviews)',
    baseRate: 22500,
    overview: 'Timber-and-stone alpine lodge framed by Rakaposhi peaks, featuring heated floors, orchard terraces, and starry skies.',
    images: [
      'images/hotel-5-exterior.jpg',
      'images/room-1.jpg',
      'images/room-2.jpg',
      'images/room-3.jpg',
      'images/room-4.jpg'
    ],
    rooms: [
      { id: 'std', tag: 'Deluxe', name: 'Valley View Chalet', sleeps: 2, bed: '1 Queen Bed', rate: 22500, freeCancel: true, img: 'images/room-1.jpg' },
      { id: 'exec', tag: 'Executive', name: 'Glacier Peak Suite', sleeps: 3, bed: '1 King Bed', rate: 34000, freeCancel: true, img: 'images/room-2.jpg' },
      { id: 'fam', tag: 'Family', name: 'Alpine Family Cabin', sleeps: 5, bed: '2 Queen + 1 Twin', rate: 49000, freeCancel: true, img: 'images/room-3.jpg' },
      { id: 'royal', tag: 'Luxury Suite', name: 'Rakaposhi Summit Lodge', sleeps: 4, bed: '2 King Beds · Fireplace', rate: 64000, freeCancel: true, img: 'images/room-4.jpg' }
    ]
  }
};

const ADDONS = [
  { id: 'airport', label: 'Airport Pickup', price: 4500 },
  { id: 'extrabed', label: 'Extra Bed', price: 3500 }
];

const formatPKR = (n) => 'PKR ' + Number(n || 0).toLocaleString('en-PK');

/* ===== DAY / NIGHT MODE ===== */
function initTheme() {
  const saved = localStorage.getItem('el_theme') || 'light';
  applyTheme(saved);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });
}

function applyTheme(mode) {
  document.documentElement.setAttribute('data-theme', mode);
  localStorage.setItem('el_theme', mode);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.innerHTML = mode === 'dark' ? '☀️ Day' : '🌙 Night';
  });
}

/* ===== BOOKING DRAFT STORAGE ===== */
function getDraft() {
  const params = new URLSearchParams(window.location.search);
  const urlHotel = params.get('hotel') || params.get('id');
  const stored = JSON.parse(localStorage.getItem('el_booking_draft') || '{}');
  const today = new Date();
  const d1 = new Date(today.getTime() + 86400000 * 2).toISOString().slice(0, 10);
  const d2 = new Date(today.getTime() + 86400000 * 4).toISOString().slice(0, 10);

  const hotelId = (urlHotel && HOTELS[urlHotel]) ? urlHotel : (stored.hotelId && HOTELS[stored.hotelId] ? stored.hotelId : 'h1');
  const hotel = HOTELS[hotelId];
  const draft = {
    hotelId,
    checkin: stored.checkin || d1,
    checkout: stored.checkout || d2,
    guests: stored.guests || 2,
    roomId: stored.hotelId === hotelId && stored.roomId ? stored.roomId : hotel.rooms[0].id,
    addons: Array.isArray(stored.addons) ? stored.addons : [],
    payment: stored.payment || 'Pay at Property'
  };
  saveDraft(draft);
  return draft;
}

function saveDraft(draft) {
  localStorage.setItem('el_booking_draft', JSON.stringify(draft));
}

function calcNights(checkin, checkout) {
  const diff = Math.round((new Date(checkout) - new Date(checkin)) / 86400000);
  return diff > 0 ? diff : 1;
}

function calcTotals(draft) {
  const hotel = HOTELS[draft.hotelId];
  const room = hotel.rooms.find((r) => r.id === draft.roomId) || hotel.rooms[0];
  const nights = calcNights(draft.checkin, draft.checkout);
  const roomSubtotal = room.rate * nights;
  const addonTotal = draft.addons.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  return { hotel, room, nights, roomSubtotal, addonTotal, grandTotal: roomSubtotal + addonTotal };
}

/* ===== PAGE 4: PROPERTY DETAILS ===== */
function initPropertyPage() {
  const draft = getDraft();
  const hotel = HOTELS[draft.hotelId];
  let lbIndex = 0;

  const switcher = document.getElementById('hotelSwitcher');
  if (switcher) {
    switcher.innerHTML = Object.values(HOTELS)
      .map((h) => `<option value="${h.id}" ${h.id === hotel.id ? 'selected' : ''}>${h.name}</option>`)
      .join('');
    switcher.addEventListener('change', (e) => {
      draft.hotelId = e.target.value;
      draft.roomId = HOTELS[draft.hotelId].rooms[0].id;
      saveDraft(draft);
      window.location.href = `property.html?hotel=${draft.hotelId}`;
    });
  }

  document.getElementById('hotelName').textContent = hotel.name;
  document.getElementById('cardHotelName').textContent = hotel.name;
  document.getElementById('hotelCity').textContent = hotel.city;
  document.getElementById('hotelRating').textContent = hotel.rating;
  document.getElementById('hotelOverview').textContent = hotel.overview;
  document.getElementById('ratePerNight').textContent = formatPKR(hotel.baseRate) + ' / night';
  document.getElementById('mobileRate').textContent = formatPKR(hotel.baseRate) + ' / night';

  const bannerImg = document.getElementById('bannerImg');
  const thumbsEl = document.getElementById('galleryThumbs');
  bannerImg.src = resolveImage(hotel.images[0]);
  thumbsEl.innerHTML = hotel.images.slice(1, 5).map((src, idx) => `
    <button class="thumb-btn" type="button" data-idx="${idx + 1}">
      <img src="${resolveImage(src)}" alt="${hotel.name} room photo ${idx + 1}" />
    </button>
  `).join('');

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const openLb = (i) => { lbIndex = i; lbImg.src = resolveImage(hotel.images[lbIndex]); lb.classList.add('open'); };
  document.getElementById('bannerTrigger').addEventListener('click', () => openLb(0));
  thumbsEl.querySelectorAll('.thumb-btn').forEach((b) =>
    b.addEventListener('click', () => openLb(Number(b.dataset.idx)))
  );
  document.getElementById('lbClose').addEventListener('click', () => lb.classList.remove('open'));
  document.getElementById('lbPrev').addEventListener('click', () => openLb((lbIndex - 1 + hotel.images.length) % hotel.images.length));
  document.getElementById('lbNext').addEventListener('click', () => openLb((lbIndex + 1) % hotel.images.length));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });

  const ci = document.getElementById('checkin');
  const co = document.getElementById('checkout');
  const gs = document.getElementById('guests');
  ci.value = draft.checkin;
  co.value = draft.checkout;
  gs.value = draft.guests;

  const updateCard = () => {
    draft.checkin = ci.value;
    draft.checkout = co.value;
    draft.guests = Number(gs.value);
    saveDraft(draft);
    const nights = calcNights(draft.checkin, draft.checkout);
    document.getElementById('nightsLabel').textContent = `Nights × ${nights}`;
    document.getElementById('cardTotal').textContent = formatPKR(hotel.baseRate * nights);
  };
  [ci, co, gs].forEach((el) => el.addEventListener('change', updateCard));
  updateCard();
}

/* ===== PAGE 5: ROOM CATEGORIES & ADD-ONS ===== */
function initRoomsPage() {
  const draft = getDraft();
  const hotel = HOTELS[draft.hotelId];
  document.getElementById('roomsHotelTitle').textContent = hotel.name;

  const roomList = document.getElementById('roomList');
  const addonList = document.getElementById('addonList');
  const lb = document.getElementById('roomLightbox');
  const lbImg = document.getElementById('roomLightboxImg');

  if (lb) {
    document.getElementById('roomLbClose').addEventListener('click', () => lb.classList.remove('open'));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });
  }

  function render() {
    const t = calcTotals(draft);
    roomList.innerHTML = hotel.rooms.map((r) => {
      const sel = r.id === draft.roomId;
      return `
        <article class="room-card ${sel ? 'selected' : ''}">
          <div class="room-img-wrap" data-zoom-img="${r.img}" title="Click to enlarge room photo">
            <img src="${resolveImage(r.img)}" alt="${r.name}" />
            
          </div>
          <div class="room-info">
            <h3>${r.name}</h3>
            <div class="room-meta">Sleeps ${r.sleeps} · ${r.bed}</div>
            ${r.freeCancel ? '<span class="badge-free">✓ Free cancellation</span>' : '<span class="room-meta">Non-refundable rate</span>'}
          </div>
          <div class="room-action">
            <div class="price-big">${formatPKR(r.rate)} <small style="font-size:0.75rem;color:var(--text-muted)">/night</small></div>
            <button type="button" class="btn ${sel ? 'btn-primary' : 'btn-outline'}" data-select-room="${r.id}">
              ${sel ? '✓ Selected' : 'Select Room'}
            </button>
          </div>
        </article>`;
    }).join('');

    roomList.querySelectorAll('[data-select-room]').forEach((btn) => {
      btn.addEventListener('click', () => {
        draft.roomId = btn.dataset.selectRoom;
        saveDraft(draft);
        render();
      });
    });

    roomList.querySelectorAll('[data-zoom-img]').forEach((wrap) => {
      wrap.addEventListener('click', () => {
        if (lb && lbImg) {
          lbImg.src = resolveImage(wrap.dataset.zoomImg);
          lb.classList.add('open');
        }
      });
    });

    addonList.innerHTML = ADDONS.map((a) => `
      <label class="addon-item">
        <span><input type="checkbox" value="${a.id}" ${draft.addons.includes(a.id) ? 'checked' : ''} /> ${a.label}</span>
        <strong>+ ${formatPKR(a.price)}</strong>
      </label>
    `).join('');

    addonList.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked && !draft.addons.includes(cb.value)) draft.addons.push(cb.value);
        if (!cb.checked) draft.addons = draft.addons.filter((x) => x !== cb.value);
        saveDraft(draft);
        render();
      });
    });

    const addonNames = draft.addons.length
      ? draft.addons.map((id) => ADDONS.find((a) => a.id === id)?.label).join(', ')
      : 'None';
    document.getElementById('sumRoom').textContent = t.room.name;
    document.getElementById('sumAddons').textContent = addonNames;
    document.getElementById('sumNights').textContent = `${t.nights} night(s) × ${formatPKR(t.room.rate)}`;
    document.getElementById('sumTotal').textContent = formatPKR(t.grandTotal);
    document.getElementById('mobileLiveTotal').textContent = formatPKR(t.grandTotal);
  }
  render();
}

/* ===== PAGE 6: CHECKOUT & PAYMENT ===== */
function initCheckoutPage() {
  const draft = getDraft();
  const t = calcTotals(draft);

  const user = JSON.parse(localStorage.getItem('el_user') || 'null');
  if (user) {
    document.getElementById('guestName').value = user.name || '';
    document.getElementById('guestEmail').value = user.email || '';
  }

  document.getElementById('coHotel').textContent = t.hotel.name;
  document.getElementById('coRoomDates').textContent = `${t.room.name} · ${draft.checkin} → ${draft.checkout} (${t.nights} nights)`;
  document.getElementById('coAddons').textContent = draft.addons.length
    ? draft.addons.map((id) => ADDONS.find((a) => a.id === id)?.label).join(', ')
    : 'None';
  document.getElementById('coTotal').textContent = formatPKR(t.grandTotal);
  document.getElementById('mobileCoTotal').textContent = formatPKR(t.grandTotal);
  document.getElementById('coPayment').textContent = draft.payment;

  document.querySelectorAll('input[name="paymentOption"]').forEach((r) => {
    if (r.value === draft.payment) r.checked = true;
    r.addEventListener('change', () => {
      draft.payment = r.value;
      saveDraft(draft);
      document.getElementById('coPayment').textContent = r.value;
    });
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guestName').value.trim();
    const email = document.getElementById('guestEmail').value.trim();
    const phone = document.getElementById('guestPhone').value.trim();
    const accepted = document.getElementById('policyAccept').checked;
    if (!name || !email || !phone || !accepted) return;

    const ref = 'EL-' + Math.floor(100000 + Math.random() * 900000);
    const trips = JSON.parse(localStorage.getItem('el_trips') || '[]');
    trips.unshift({
      id: ref,
      hotelName: t.hotel.name,
      room: t.room.name,
      checkin: draft.checkin,
      checkout: draft.checkout,
      totalPKR: t.grandTotal,
      payment: draft.payment,
      guest: name,
      status: 'Confirmed'
    });
    localStorage.setItem('el_trips', JSON.stringify(trips));

    document.getElementById('confirmRef').textContent = ref;
    document.getElementById('confirmEmail').textContent = email;
    document.getElementById('confirmBox').classList.add('show');
    const toast = document.getElementById('confirmToast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 6000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  const page = document.body.dataset.page;
  if (page === 'property') initPropertyPage();
  if (page === 'rooms') initRoomsPage();
  if (page === 'checkout') initCheckoutPage();
});
