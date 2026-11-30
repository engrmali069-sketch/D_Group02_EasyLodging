---
source: antigravity
surface: "ide"
session_id: "5fcf03e6-96ea-4757-b062-5e191ca379a8"
title: "EasyLodging Property Booking Pages"
date: "2026-11-27"
message_count: 3
project_directory: "/D:/group git/D_Group02_EasyLodging"
---

# EasyLodging Property Booking Pages

## User [13:42]

Build Member 2's portion (Pages 4–6) of the 15-page "EasyLodging" website according to the Set 2 desktop (1440px) and mobile (375px) prototype, integrating seamlessly with the shared /css/, /js/data.js, /js/navigation.js, and /images/ architecture.

STRICT RULES:
- Stack: Semantic HTML5, CSS3 (Flexbox/Grid), Bootstrap 5 (CDN) ONLY. No React, Vue, Tailwind, jQuery, or external JS UI libraries. Pure Vanilla JavaScript only.
- Visuals: Deep Navy (#0F172A), Warm Ivory (#FAF9F6), Restrained Teal (#0D9488), Muted Amber (#D97706); Playfair Display + Plus Jakarta Sans.
- Currency & Copy: All prices in PKR. Realistic Pakistani hospitality copy (Margalla View Retreat, Walled City Heritage Stay, Seaview Comfort Suites, Cedar Valley Lodge, Hunza Horizon Inn).

FILES TO CREATE:
- /pages/property-details.html
- /pages/room-selection.html
- /pages/booking-checkout.html
- /js/booking.js (property loader, lightbox gallery, room & add-on live PKR calculator, checkout validation, and localStorage booking persistence)

PAGE REQUIREMENTS (MATCHING SET 2 PROTOTYPE):
1. /pages/property-details.html (Property Details):
   - Sub-header: "← Back" link + property switcher ("‹ Hotel name ▾ ›") to switch between demo properties.
   - Photo gallery: Large banner image with "1 / 4" counter + 3 thumbnails below; clicking any image opens a Vanilla JS lightbox modal with prev/next navigation.
   - Overview section + Amenities icon grid (Wi-Fi, Parking, Pool, Breakfast, AC, Laundry).
   - Desktop right sticky booking card: PKR / night, Check-in & Check-out date inputs, Guests selector, live "Nights × N", "Total PKR", "Free cancellation" badge, and "Check Rooms" CTA -> saves dates/guests and navigates to room-selection.html.
   - Mobile 375px: Full-width banner, 1-row thumbnails, and sticky bottom price + "Check Rooms" CTA bar.

2. /pages/room-selection.html (Rooms & Add-ons):
   - Step indicator: "1 Property — 2 Rooms & Add-ons — 3 Checkout" (shortens to "Step 2 of 3 · Rooms & Add-ons" on mobile 375px).
   - Room category cards (3 categories per property, e.g., Standard, Deluxe, Suite) showing thumbnail, Sleeps N, bed type, PKR / night, and "Select Room" toggle button (highlights active room).
   - Add-ons checkboxes: "Airport Pickup + PKR 3,500" and "Extra Bed + PKR 4,000" (plus optional breakfast toggle).
   - Right sticky "Your stay" summary card (bottom pinned bar on mobile above Continue): updates Room, Add-ons, Nights × N, and live "TOTAL PKR" on every click. "Continue" CTA saves selection to localStorage and goes to booking-checkout.html.

3. /pages/booking-checkout.html (Checkout & Payment):
   - Step indicator with Step 3 active ("Step 3 of 3 · Checkout" on mobile).
   - Guest details form: Full name, Email, Phone (with clear Vanilla JS inline validation).
   - Payment option radios: "Pay at Property" and "Card / Transfer" (shows demo card/IBAN details when selected), plus required "I accept the cancellation policy" checkbox.
   - Right "Booking summary" card: Hotel name, Room · dates, Add-ons, Total PKR, and live-updated selected Payment option.
   - "Confirm Reservation" CTA: validates form + policy checkbox, creates a confirmed booking record (e.g., Ref EL-90514) in localStorage, displays confirmation toast ("✓ Reservation confirmed — Confirmation sent to email") with link/redirect to booking-confirmation.html.

Ensure full desktop (1440px) and mobile (375px) responsiveness and shared header/footer consistency. Output complete code for all files created.

## Assistant [13:46]

Running the syntax and DOM ID cross-check on the newly created booking files; waiting for the check to complete.

## Assistant [13:47]

Built Member 2's portion (**Pages 4–6**) of **EasyLodging** matching the Set 2 desktop (`1440px`) and mobile (`375px`) requirements using semantic HTML5, CSS3, Bootstrap 5 (CDN), and pure Vanilla JavaScript.

### Files Created
- [property-details.html](file:///D:/group%20git/D_Group02_EasyLodging/pages/property-details.html) — Property switcher (`‹ Hotel name ▾ ›`), `← Back` link, 4-photo banner + 3-thumbnail gallery with Vanilla JS lightbox modal, overview, 6-item amenities icon grid (`Wi-Fi`, `Parking`, `Pool`, `Breakfast`, `AC`, `Laundry`), desktop sticky booking card, and mobile bottom price/CTA bar.
- [room-selection.html](file:///D:/group%20git/D_Group02_EasyLodging/pages/room-selection.html) — Responsive step indicator (`1 Property — 2 Rooms & Add-ons — 3 Checkout` / `Step 2 of 3 · Rooms & Add-ons` on mobile), 3 selectable room categories per property (`Standard`, `Deluxe`, `Suite`) with toggle highlighting, add-ons checkboxes (`Airport Pickup + PKR 3,500`, `Extra Bed + PKR 4,000`, `In-Room Breakfast Service + PKR 2,200`), and live `"Your stay"` sticky summary + mobile pinned bar.
- [booking-checkout.html](file:///D:/group%20git/D_Group02_EasyLodging/pages/booking-checkout.html) — Responsive step indicator (`Step 3 of 3 · Checkout` on mobile), guest details form with Vanilla JS inline validation, `"Pay at Property"` / `"Card / Transfer"` radio options (revealing demo Meezan Bank IBAN & card details), required cancellation policy checkbox, live `"Booking summary"` card, and `"Confirm Reservation"` flow with `localStorage` persistence and confirmation toast + link to `booking-confirmation.html`.
- [booking.js](file:///D:/group%20git/D_Group02_EasyLodging/js/booking.js) — Property loader (with `/js/data.js` integration + built-in fallback dataset for **Margalla View Retreat**, **Walled City Heritage Stay**, **Seaview Comfort Suites**, **Cedar Valley Lodge**, and **Hunza Horizon Inn** plus SVG fallback artwork if `/images/*.jpg` files are absent), lightbox modal controller, live PKR calculator, checkout validation, and `localStorage` booking persistence (`el_booking_draft`, `el_confirmed_booking`, `el_bookings`).

### Verification
- Verified all `84` static `getElementById` calls in [booking.js](file:///D:/group%20git/D_Group02_EasyLodging/js/booking.js) match existing `id` attributes across the three HTML pages (`0` missing). *(Note: `node` is not installed in this environment, so `node --check` could not run; no live browser render test was executed in-terminal.)*

---

### Complete Code

#### 1. `/pages/property-details.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Property Details — EasyLodging</title>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="../css/styles.css" />

  <style>
    :root {
      --el-navy: #0F172A;
      --el-ivory: #FAF9F6;
      --el-surface: #FFFFFF;
      --el-teal: #0D9488;
      --el-teal-dark: #0F766E;
      --el-amber: #D97706;
      --el-border: #E2E8F0;
      --el-muted: #64748B;
    }

    body {
      background-color: var(--el-ivory);
      color: var(--el-navy);
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, .el-serif {
      font-family: "Playfair Display", Georgia, serif;
    }

    .text-navy { color: var(--el-navy); }
    .text-teal { color: var(--el-teal); }
    .text-amber { color: var(--el-amber); }

    /* Header & Footer */
    .el-header {
      background-color: var(--el-navy);
      border-bottom: 1px solid rgba(250, 249, 246, 0.12);
    }

    .el-brand {
      font-family: "Playfair Display", Georgia, serif;
      font-weight: 700;
      font-size: 1.4rem;
      color: var(--el-ivory);
      text-decoration: none;
      letter-spacing: -0.01em;
    }

    .el-brand span {
      color: #2DD4BF;
    }

    .el-header .nav-link {
      color: rgba(250, 249, 246, 0.82);
      font-size: 0.92rem;
      font-weight: 500;
      padding: 0.45rem 0.75rem;
      border-radius: 0.5rem;
      transition: color 0.18s ease, background-color 0.18s ease;
    }

    .el-header .nav-link:hover,
    .el-header .nav-link.active {
      color: var(--el-ivory);
      background-color: rgba(255, 255, 255, 0.08);
    }

    .el-currency-pill {
      background: rgba(13, 148, 136, 0.18);
      color: #5EEAD4;
      border: 1px solid rgba(94, 234, 212, 0.35);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.3rem 0.65rem;
      border-radius: 999px;
    }

    /* Sub-header switcher bar */
    .el-subheader {
      background-color: var(--el-surface);
      border-bottom: 1px solid var(--el-border);
    }

    .el-back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--el-navy);
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      padding: 0.38rem 0.75rem;
      border-radius: 0.5rem;
      border: 1px solid var(--el-border);
      background: var(--el-ivory);
      transition: border-color 0.18s ease, background-color 0.18s ease;
    }

    .el-back-link:hover {
      border-color: var(--el-navy);
      color: var(--el-navy);
      background: #F1F5F9;
    }

    .el-switcher-group {
      display: inline-flex;
      align-items: center;
      border: 1px solid var(--el-border);
      border-radius: 999px;
      background: var(--el-ivory);
      padding: 0.18rem;
      max-width: 100%;
    }

    .el-switcher-arrow {
      border: 0;
      background: transparent;
      color: var(--el-navy);
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 1.15rem;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.15s ease;
    }

    .el-switcher-arrow:hover {
      background: #E2E8F0;
    }

    .el-switcher-select {
      border: 0;
      background: transparent;
      color: var(--el-navy);
      font-weight: 600;
      font-size: 0.88rem;
      padding: 0.25rem 0.5rem;
      max-width: 240px;
      cursor: pointer;
    }

    .el-switcher-select:focus {
      outline: none;
    }

    /* Gallery */
    .el-gallery-banner-btn {
      position: relative;
      display: block;
      width: 100%;
      padding: 0;
      border: 0;
      border-radius: 1rem;
      overflow: hidden;
      background: var(--el-navy);
      cursor: zoom-in;
    }

    .el-gallery-banner-img {
      width: 100%;
      height: 430px;
      object-fit: cover;
      display: block;
      transition: transform 0.35s ease;
    }

    .el-gallery-banner-btn:hover .el-gallery-banner-img {
      transform: scale(1.015);
    }

    .el-gallery-counter {
      position: absolute;
      right: 1rem;
      bottom: 1rem;
      background: rgba(15, 23, 42, 0.85);
      color: var(--el-ivory);
      font-size: 0.82rem;
      font-weight: 600;
      padding: 0.35rem 0.78rem;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      letter-spacing: 0.02em;
    }

    .el-thumb-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.75rem;
      margin-top: 0.75rem;
    }

    .el-thumb-btn {
      border: 2px solid transparent;
      border-radius: 0.75rem;
      overflow: hidden;
      padding: 0;
      background: var(--el-navy);
      cursor: zoom-in;
      transition: border-color 0.2s ease, transform 0.2s ease;
    }

    .el-thumb-btn:hover {
      border-color: var(--el-teal);
      transform: translateY(-1px);
    }

    .el-thumb-img {
      width: 100%;
      height: 112px;
      object-fit: cover;
      display: block;
    }

    /* Cards & Amenities */
    .el-card-panel {
      background: var(--el-surface);
      border: 1px solid var(--el-border);
      border-radius: 1rem;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
    }

    .el-badge-amber {
      background: rgba(217, 119, 6, 0.12);
      color: #B45309;
      border: 1px solid rgba(217, 119, 6, 0.25);
      font-weight: 600;
      font-size: 0.78rem;
      padding: 0.32rem 0.7rem;
      border-radius: 999px;
    }

    .el-badge-teal {
      background: rgba(13, 148, 136, 0.1);
      color: var(--el-teal-dark);
      border: 1px solid rgba(13, 148, 136, 0.25);
      font-weight: 600;
      font-size: 0.8rem;
      padding: 0.35rem 0.75rem;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .el-teal-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--el-teal);
      flex-shrink: 0;
    }

    .el-amenity-tile {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.85rem;
      border: 1px solid var(--el-border);
      border-radius: 0.75rem;
      background: var(--el-ivory);
    }

    .el-amenity-icon {
      width: 40px;
      height: 40px;
      border-radius: 0.65rem;
      background: var(--el-surface);
      border: 1px solid var(--el-border);
      color: var(--el-teal);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .el-xs {
      font-size: 0.75rem;
    }

    /* Sticky Right Booking Card */
    .el-sticky-booking {
      position: sticky;
      top: 5.25rem;
    }

    .el-btn-teal {
      background-color: var(--el-teal);
      border-color: var(--el-teal);
      color: #FFFFFF;
      font-weight: 600;
      border-radius: 0.65rem;
      padding: 0.78rem 1.25rem;
      transition: background-color 0.18s ease, transform 0.12s ease;
    }

    .el-btn-teal:hover,
    .el-btn-teal:focus {
      background-color: var(--el-teal-dark);
      border-color: var(--el-teal-dark);
      color: #FFFFFF;
    }

    /* Lightbox Modal */
    .el-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.92);
      z-index: 1080;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .el-lightbox.is-open {
      display: flex;
    }

    .el-lightbox-dialog {
      position: relative;
      max-width: 960px;
      width: 100%;
    }

    .el-lightbox-img {
      width: 100%;
      max-height: 75vh;
      object-fit: cover;
      border-radius: 0.9rem;
      border: 1px solid rgba(255, 255, 255, 0.15);
      display: block;
    }

    .el-lightbox-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.3);
      background: rgba(15, 23, 42, 0.78);
      color: #FFFFFF;
      font-size: 1.5rem;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .el-lightbox-nav:hover {
      background: var(--el-teal);
      border-color: var(--el-teal);
    }

    .el-lightbox-prev { left: 0.75rem; }
    .el-lightbox-next { right: 0.75rem; }

    .el-lightbox-close {
      position: absolute;
      top: -2.85rem;
      right: 0;
      border: 1px solid rgba(255, 255, 255, 0.3);
      background: rgba(15, 23, 42, 0.8);
      color: #FFFFFF;
      border-radius: 999px;
      padding: 0.35rem 0.9rem;
      font-size: 0.85rem;
      font-weight: 600;
    }

    /* Mobile Bottom Sticky Bar */
    .el-mobile-sticky-bar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1040;
      background: var(--el-surface);
      border-top: 1px solid var(--el-border);
      box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.1);
      padding: 0.75rem 1rem;
    }

    /* Footer */
    .el-footer {
      background-color: var(--el-navy);
      color: rgba(250, 249, 246, 0.82);
    }

    .el-footer a {
      color: rgba(250, 249, 246, 0.82);
      text-decoration: none;
    }

    .el-footer a:hover {
      color: #5EEAD4;
      text-decoration: underline;
    }

    @media (max-width: 991.98px) {
      body {
        padding-bottom: 5.25rem;
      }
    }

    @media (max-width: 575.98px) {
      .el-gallery-bleed {
        padding-left: 0;
        padding-right: 0;
      }
      .el-gallery-banner-btn {
        border-radius: 0;
      }
      .el-gallery-banner-img {
        height: 245px;
      }
      .el-thumb-row {
        padding-left: 0.75rem;
        padding-right: 0.75rem;
        gap: 0.5rem;
      }
      .el-thumb-img {
        height: 76px;
      }
      .el-switcher-select {
        max-width: 175px;
        font-size: 0.82rem;
      }
    }
  </style>
</head>
<body data-page="property-details">
  <!-- Shared Header -->
  <header class="sticky-top el-header">
    <nav class="navbar navbar-expand-lg navbar-dark container py-2" aria-label="Primary Navigation">
      <a class="el-brand me-3" href="../index.html">Easy<span>Lodging</span></a>
      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#elMainNav"
        aria-controls="elMainNav"
        aria-expanded="false"
        aria-label="Toggle navigation menu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="elMainNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-1">
          <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="explore-cities.html">Explore Cities</a></li>
          <li class="nav-item"><a class="nav-link" href="search-results.html">Stays</a></li>
          <li class="nav-item"><a class="nav-link active" href="property-details.html" aria-current="page">Property Details</a></li>
          <li class="nav-item"><a class="nav-link" href="saved.html">Saved</a></li>
          <li class="nav-item"><a class="nav-link" href="reviews.html">Reviews</a></li>
        </ul>
        <div class="d-flex align-items-center gap-2">
          <span class="el-currency-pill">PKR</span>
          <a class="btn btn-sm btn-outline-light rounded-pill px-3" href="booking-confirmation.html">My Trips</a>
        </div>
      </div>
    </nav>
  </header>

  <!-- Sub-header: Back link + Property Switcher -->
  <div class="el-subheader py-2">
    <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2">
      <a id="elBackBtn" href="search-results.html" class="el-back-link">
        <span aria-hidden="true">←</span>
        <span>Back</span>
      </a>

      <div class="el-switcher-group" role="region" aria-label="Property switcher">
        <button
          id="elPrevPropertyBtn"
          type="button"
          class="el-switcher-arrow"
          aria-label="Previous property"
          title="Previous property"
        >
          ‹
        </button>
        <label for="elPropertySwitcherSelect" class="visually-hidden">Switch property</label>
        <select id="elPropertySwitcherSelect" class="el-switcher-select" aria-label="Select property">
          <option value="margalla-view-retreat">Margalla View Retreat</option>
        </select>
        <button
          id="elNextPropertyBtn"
          type="button"
          class="el-switcher-arrow"
          aria-label="Next property"
          title="Next property"
        >
          ›
        </button>
      </div>
    </div>
  </div>

  <!-- Main Content -->
  <main class="container py-3 py-lg-4">
    <!-- Photo Gallery -->
    <section class="mb-4" aria-label="Property photo gallery">
      <div class="el-gallery-bleed">
        <button id="elGalleryBannerBtn" type="button" class="el-gallery-banner-btn" aria-label="Open full photo gallery">
          <img id="elGalleryBannerImg" class="el-gallery-banner-img" src="" alt="Property featured view" />
          <span id="elGalleryCounter" class="el-gallery-counter">1 / 4</span>
        </button>

        <div class="el-thumb-row">
          <button id="elThumbBtn1" type="button" class="el-thumb-btn" aria-label="Open photo 2 in gallery">
            <img id="elThumbImg1" class="el-thumb-img" src="" alt="Property gallery thumbnail 2" />
          </button>
          <button id="elThumbBtn2" type="button" class="el-thumb-btn" aria-label="Open photo 3 in gallery">
            <img id="elThumbImg2" class="el-thumb-img" src="" alt="Property gallery thumbnail 3" />
          </button>
          <button id="elThumbBtn3" type="button" class="el-thumb-btn" aria-label="Open photo 4 in gallery">
            <img id="elThumbImg3" class="el-thumb-img" src="" alt="Property gallery thumbnail 4" />
          </button>
        </div>
      </div>
    </section>

    <!-- 2-Column Layout: Overview & Amenities + Sticky Booking Card -->
    <div class="row g-4 align-items-start">
      <div class="col-lg-7 col-xl-8">
        <!-- Property Title & Meta -->
        <section class="el-card-panel p-3 p-md-4 mb-4">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
            <span id="elPropBadge" class="el-badge-amber">Mountain Sanctuary · Islamabad</span>
            <span id="elPropRating" class="small fw-semibold text-navy">4.9 ★ · 148 verified reviews</span>
          </div>

          <h1 id="elPropTitle" class="display-6 fw-bold mb-2 text-navy">Margalla View Retreat</h1>
          <p id="elPropLocation" class="text-muted small mb-2">Hillside Road, Sector E-7, Islamabad</p>
          <p id="elPropTagline" class="lead fs-6 text-secondary mb-3"></p>

          <div class="d-flex flex-wrap align-items-center gap-2 pt-2 border-top small text-muted">
            <span id="elCheckTimes">Check-in 2:00 PM · Check-out 12:00 PM</span>
            <span>•</span>
            <span class="text-teal fw-semibold">Verified Pakistani Hospitality Partner</span>
          </div>
        </section>

        <!-- Overview -->
        <section class="el-card-panel p-3 p-md-4 mb-4" aria-labelledby="overviewHeading">
          <h2 id="overviewHeading" class="h4 fw-bold mb-3 text-navy">Property Overview</h2>
          <p id="elPropOverview" class="text-secondary lh-lg mb-3"></p>
          <ul id="elPropHighlights" class="list-unstyled mb-0 text-secondary small"></ul>
        </section>

        <!-- Amenities Icon Grid -->
        <section class="el-card-panel p-3 p-md-4 mb-4" aria-labelledby="amenitiesHeading">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <h2 id="amenitiesHeading" class="h4 fw-bold mb-0 text-navy">Amenities &amp; Comforts</h2>
            <span class="small text-muted">Included with stay</span>
          </div>
          <div id="elAmenitiesGrid" class="row g-2 g-md-3"></div>
        </section>
      </div>

      <!-- Desktop Right Sticky Booking Card (also provides shared inputs on mobile via responsive layout) -->
      <aside class="col-lg-5 col-xl-4" aria-label="Stay availability and price calculator">
        <div class="el-card-panel p-4 el-sticky-booking">
          <div class="d-flex align-items-baseline justify-content-between mb-3 pb-3 border-bottom">
            <div>
              <span id="elCardNightlyPrice" class="fs-3 fw-bold text-navy">PKR 24,500</span>
              <span class="text-muted small"> / night</span>
            </div>
            <span class="el-badge-teal">Free cancellation</span>
          </div>

          <div class="row g-2 mb-3">
            <div class="col-6">
              <label for="elCheckInInput" class="form-label small fw-semibold text-navy mb-1">Check-in</label>
              <input type="date" id="elCheckInInput" class="form-control form-control-sm" />
            </div>
            <div class="col-6">
              <label for="elCheckOutInput" class="form-label small fw-semibold text-navy mb-1">Check-out</label>
              <input type="date" id="elCheckOutInput" class="form-control form-control-sm" />
            </div>
          </div>

          <div id="elDateError" class="alert alert-danger py-2 px-3 small d-none mb-3" role="alert"></div>

          <div class="mb-3">
            <label for="elGuestsSelect" class="form-label small fw-semibold text-navy mb-1">Guests</label>
            <select id="elGuestsSelect" class="form-select form-select-sm">
              <option value="1">1 Guest</option>
              <option value="2" selected>2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
            </select>
          </div>

          <div class="bg-light rounded-3 p-3 border mb-3">
            <div class="d-flex justify-content-between align-items-center small text-secondary mb-2">
              <span id="elNightsSummaryLabel">Nights × 2</span>
              <span class="text-teal fw-semibold">Taxes included</span>
            </div>
            <div class="d-flex justify-content-between align-items-baseline pt-2 border-top">
              <span class="fw-bold text-navy">Total PKR</span>
              <span id="elCardTotalPkr" class="fs-4 fw-bold text-navy">PKR 49,000</span>
            </div>
          </div>

          <button id="elCheckRoomsBtn" type="button" class="btn el-btn-teal w-100">
            Check Rooms
          </button>
          <p class="text-center text-muted el-xs mt-2 mb-0">
            No immediate charge — select your room category next
          </p>
        </div>
      </aside>
    </div>
  </main>

  <!-- Mobile 375px Sticky Bottom Price + CTA Bar -->
  <div class="el-mobile-sticky-bar d-lg-none" role="region" aria-label="Quick booking bar">
    <div class="d-flex align-items-center justify-content-between gap-3">
      <div>
        <div id="elMobileBarPrice" class="fw-bold text-navy fs-6">PKR 49,000</div>
        <div id="elMobileBarMeta" class="el-xs text-muted">2 nights · 2 guests</div>
      </div>
      <button id="elMobileCheckRoomsBtn" type="button" class="btn el-btn-teal px-4">
        Check Rooms
      </button>
    </div>
  </div>

  <!-- Vanilla JS Lightbox Modal -->
  <div
    id="elLightboxModal"
    class="el-lightbox"
    role="dialog"
    aria-modal="true"
    aria-hidden="true"
    aria-label="Property image gallery lightbox"
  >
    <div class="el-lightbox-dialog">
      <button id="elLightboxClose" type="button" class="el-lightbox-close" aria-label="Close gallery">
        ✕ Close
      </button>
      <div class="position-relative">
        <img id="elLightboxImg" class="el-lightbox-img" src="" alt="" />
        <button id="elLightboxPrev" type="button" class="el-lightbox-nav el-lightbox-prev" aria-label="Previous photo">
          ‹
        </button>
        <button id="elLightboxNext" type="button" class="el-lightbox-nav el-lightbox-next" aria-label="Next photo">
          ›
        </button>
      </div>
      <div class="d-flex justify-content-between align-items-center text-light mt-2 px-1 small">
        <span id="elLightboxCaption"></span>
        <span id="elLightboxCounter" class="fw-semibold">1 / 4</span>
      </div>
    </div>
  </div>

  <!-- Shared Footer -->
  <footer class="el-footer py-4 mt-5">
    <div class="container">
      <div class="row gy-3 align-items-center justify-content-between">
        <div class="col-md-7">
          <p class="mb-1 fw-semibold text-light">EasyLodging · Curated Pakistani Hospitality (Rates in PKR)</p>
          <p class="small mb-0 opacity-75">
            Margalla View Retreat · Walled City Heritage Stay · Seaview Comfort Suites · Cedar Valley Lodge · Hunza Horizon Inn
          </p>
        </div>
        <div class="col-md-5 text-md-end small">
          <a href="property-details.html" class="me-3">Property</a>
          <a href="room-selection.html" class="me-3">Rooms</a>
          <a href="booking-checkout.html" class="me-3">Checkout</a>
          <span class="opacity-75">All prices in PKR</span>
        </div>
      </div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" defer></script>
  <script src="../js/data.js" defer></script>
  <script src="../js/navigation.js" defer></script>
  <script src="../js/booking.js" defer></script>
</body>
</html>
```

#### 2. `/pages/room-selection.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rooms &amp; Add-ons — EasyLodging</title>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="../css/styles.css" />

  <style>
    :root {
      --el-navy: #0F172A;
      --el-ivory: #FAF9F6;
      --el-surface: #FFFFFF;
      --el-teal: #0D9488;
      --el-teal-dark: #0F766E;
      --el-amber: #D97706;
      --el-border: #E2E8F0;
    }

    body {
      background-color: var(--el-ivory);
      color: var(--el-navy);
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, .el-serif {
      font-family: "Playfair Display", Georgia, serif;
    }

    .text-navy { color: var(--el-navy); }
    .text-teal { color: var(--el-teal); }

    /* Header & Footer */
    .el-header {
      background-color: var(--el-navy);
      border-bottom: 1px solid rgba(250, 249, 246, 0.12);
    }

    .el-brand {
      font-family: "Playfair Display", Georgia, serif;
      font-weight: 700;
      font-size: 1.4rem;
      color: var(--el-ivory);
      text-decoration: none;
    }

    .el-brand span {
      color: #2DD4BF;
    }

    .el-header .nav-link {
      color: rgba(250, 249, 246, 0.82);
      font-size: 0.92rem;
      font-weight: 500;
      padding: 0.45rem 0.75rem;
      border-radius: 0.5rem;
    }

    .el-header .nav-link:hover,
    .el-header .nav-link.active {
      color: var(--el-ivory);
      background-color: rgba(255, 255, 255, 0.08);
    }

    .el-currency-pill {
      background: rgba(13, 148, 136, 0.18);
      color: #5EEAD4;
      border: 1px solid rgba(94, 234, 212, 0.35);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.3rem 0.65rem;
      border-radius: 999px;
    }

    /* Step Indicator Bar */
    .el-step-bar {
      background: var(--el-surface);
      border-bottom: 1px solid var(--el-border);
    }

    .el-stepper-desktop {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .el-step-item {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      color: #64748B;
      text-decoration: none;
    }

    .el-step-item.is-done {
      color: var(--el-navy);
    }

    .el-step-item.is-active {
      color: var(--el-teal-dark);
    }

    .el-step-num {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.78rem;
      font-weight: 700;
      background: #E2E8F0;
      color: var(--el-navy);
    }

    .el-step-item.is-done .el-step-num {
      background: var(--el-navy);
      color: var(--el-ivory);
    }

    .el-step-item.is-active .el-step-num {
      background: var(--el-teal);
      color: #FFFFFF;
    }

    .el-step-divider {
      width: 28px;
      height: 2px;
      background: #CBD5E1;
    }

    /* Cards & Room Categories */
    .el-card-panel {
      background: var(--el-surface);
      border: 1px solid var(--el-border);
      border-radius: 1rem;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
    }

    .el-room-card {
      background: var(--el-surface);
      border: 1.5px solid var(--el-border);
      border-radius: 1rem;
      overflow: hidden;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .el-room-card:hover {
      border-color: #94A3B8;
    }

    .el-room-card.is-selected {
      border-color: var(--el-teal);
      box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.14);
    }

    .el-room-thumb-wrap {
      position: relative;
      min-height: 195px;
      background: var(--el-navy);
    }

    .el-room-thumb {
      width: 100%;
      height: 100%;
      min-height: 195px;
      object-fit: cover;
      display: block;
    }

    .el-room-cat-badge {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      background: rgba(15, 23, 42, 0.86);
      color: var(--el-ivory);
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
    }

    .el-sleeps-badge {
      background: rgba(217, 119, 6, 0.12);
      color: #B45309;
      border: 1px solid rgba(217, 119, 6, 0.25);
      font-weight: 600;
      font-size: 0.76rem;
    }

    .el-btn-teal {
      background-color: var(--el-teal);
      border-color: var(--el-teal);
      color: #FFFFFF;
      font-weight: 600;
      border-radius: 0.65rem;
      padding: 0.65rem 1.2rem;
    }

    .el-btn-teal:hover,
    .el-btn-teal:focus {
      background-color: var(--el-teal-dark);
      border-color: var(--el-teal-dark);
      color: #FFFFFF;
    }

    .el-btn-outline-navy {
      border: 1.5px solid var(--el-navy);
      color: var(--el-navy);
      background: transparent;
      font-weight: 600;
      border-radius: 0.65rem;
      padding: 0.6rem 1.15rem;
    }

    .el-btn-outline-navy:hover {
      background: var(--el-navy);
      color: var(--el-ivory);
    }

    /* Add-on Rows */
    .el-addon-row {
      display: block;
      padding: 0.95rem 1rem;
      border: 1.5px solid var(--el-border);
      border-radius: 0.85rem;
      background: var(--el-ivory);
      cursor: pointer;
      transition: border-color 0.18s ease, background-color 0.18s ease;
    }

    .el-addon-row.is-checked {
      border-color: var(--el-teal);
      background: rgba(13, 148, 136, 0.06);
    }

    .el-addon-checkbox:checked {
      background-color: var(--el-teal);
      border-color: var(--el-teal);
    }

    .el-sticky-summary {
      position: sticky;
      top: 5.25rem;
    }

    /* Mobile bottom pinned bar */
    .el-mobile-stay-bar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1040;
      background: var(--el-surface);
      border-top: 1px solid var(--el-border);
      box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.1);
      padding: 0.75rem 1rem;
    }

    .el-xs {
      font-size: 0.76rem;
    }

    .el-footer {
      background-color: var(--el-navy);
      color: rgba(250, 249, 246, 0.82);
    }

    .el-footer a {
      color: rgba(250, 249, 246, 0.82);
      text-decoration: none;
    }

    .el-footer a:hover {
      color: #5EEAD4;
      text-decoration: underline;
    }

    @media (max-width: 991.98px) {
      body {
        padding-bottom: 5.75rem;
      }
    }
  </style>
</head>
<body data-page="room-selection">
  <!-- Shared Header -->
  <header class="sticky-top el-header">
    <nav class="navbar navbar-expand-lg navbar-dark container py-2" aria-label="Primary Navigation">
      <a class="el-brand me-3" href="../index.html">Easy<span>Lodging</span></a>
      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#elMainNav"
        aria-controls="elMainNav"
        aria-expanded="false"
        aria-label="Toggle navigation menu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="elMainNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-1">
          <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="explore-cities.html">Explore Cities</a></li>
          <li class="nav-item"><a class="nav-link" href="search-results.html">Stays</a></li>
          <li class="nav-item"><a class="nav-link" href="property-details.html">Property Details</a></li>
          <li class="nav-item"><a class="nav-link active" href="room-selection.html" aria-current="page">Rooms</a></li>
          <li class="nav-item"><a class="nav-link" href="saved.html">Saved</a></li>
        </ul>
        <div class="d-flex align-items-center gap-2">
          <span class="el-currency-pill">PKR</span>
          <a class="btn btn-sm btn-outline-light rounded-pill px-3" href="booking-confirmation.html">My Trips</a>
        </div>
      </div>
    </nav>
  </header>

  <!-- Step Indicator -->
  <div class="el-step-bar py-3">
    <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2">
      <!-- Desktop Stepper -->
      <nav class="el-stepper-desktop d-none d-md-flex" aria-label="Booking progress">
        <a id="elStep1Link" href="property-details.html" class="el-step-item is-done">
          <span class="el-step-num">1</span>
          <span>Property</span>
        </a>
        <span class="el-step-divider" aria-hidden="true"></span>
        <span class="el-step-item is-active" aria-current="step">
          <span class="el-step-num">2</span>
          <span>Rooms &amp; Add-ons</span>
        </span>
        <span class="el-step-divider" aria-hidden="true"></span>
        <span class="el-step-item">
          <span class="el-step-num">3</span>
          <span>Checkout</span>
        </span>
      </nav>

      <!-- Mobile 375px Stepper -->
      <div class="d-md-none fw-semibold small text-teal">
        Step 2 of 3 · Rooms &amp; Add-ons
      </div>

      <a id="elBackToPropertyLink" href="property-details.html" class="small fw-semibold text-navy text-decoration-none">
        ← Change dates or property
      </a>
    </div>
  </div>

  <!-- Main Content -->
  <main class="container py-4">
    <div class="mb-4">
      <h1 id="elRoomPropertyHeading" class="h2 fw-bold text-navy mb-1">Margalla View Retreat</h1>
      <p id="elRoomStayContext" class="text-muted small mb-0"></p>
    </div>

    <div class="row g-4 align-items-start">
      <!-- Left Column: Room Categories + Add-ons -->
      <div class="col-lg-7 col-xl-8">
        <section aria-labelledby="roomsHeading" class="mb-4">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <h2 id="roomsHeading" class="h4 fw-bold text-navy mb-0">Select Room Category</h2>
            <span class="small text-muted">3 curated options</span>
          </div>

          <div id="elRoomSelectionError" class="alert alert-warning py-2 px-3 small d-none mb-3" role="alert"></div>

          <div id="elRoomsList" class="d-flex flex-column gap-3"></div>
        </section>

        <!-- Add-ons Checkboxes -->
        <section class="el-card-panel p-3 p-md-4" aria-labelledby="addonsHeading">
          <div class="d-flex align-items-center justify-content-between mb-3">
            <div>
              <h2 id="addonsHeading" class="h4 fw-bold text-navy mb-1">Optional Stay Add-ons</h2>
              <p class="small text-muted mb-0">Customize your arrival and room comfort in PKR</p>
            </div>
          </div>

          <div id="elAddonsList" class="d-flex flex-column gap-2"></div>
        </section>
      </div>

      <!-- Right Column: Sticky "Your stay" Summary Card -->
      <aside class="col-lg-5 col-xl-4" aria-label="Your stay summary">
        <div class="el-card-panel p-4 el-sticky-summary">
          <h2 class="h4 fw-bold text-navy mb-3 pb-2 border-bottom">Your stay</h2>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted">Property</div>
            <div id="elSummaryHotel" class="fw-bold text-navy"></div>
          </div>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted">Room</div>
            <div id="elSummaryRoom" class="fw-semibold text-navy small"></div>
          </div>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted mb-1">Add-ons</div>
            <div id="elSummaryAddons" class="d-flex flex-column gap-1"></div>
          </div>

          <div class="bg-light rounded-3 p-3 border mb-3">
            <div id="elSummaryNights" class="small text-secondary mb-2">Nights × 2</div>
            <div class="d-flex justify-content-between align-items-baseline pt-2 border-top">
              <span class="fw-bold text-navy">TOTAL PKR</span>
              <span id="elSummaryTotalPkr" class="fs-4 fw-bold text-navy">PKR 0</span>
            </div>
          </div>

          <button id="elContinueToCheckoutBtn" type="button" class="btn el-btn-teal w-100 py-2">
            Continue
          </button>
          <p class="text-center text-muted el-xs mt-2 mb-0">
            Free cancellation included · Review guest details next
          </p>
        </div>
      </aside>
    </div>
  </main>

  <!-- Mobile Bottom Pinned Bar above Continue -->
  <div class="el-mobile-stay-bar d-lg-none" role="region" aria-label="Mobile stay summary">
    <div class="d-flex align-items-center justify-content-between gap-3">
      <div>
        <div id="elMobileRoomSummary" class="el-xs text-muted text-truncate" style="max-width: 195px;">
          Room · 2 nights
        </div>
        <div id="elMobileTotalPkr" class="fw-bold text-navy fs-6">PKR 0</div>
      </div>
      <button id="elMobileContinueBtn" type="button" class="btn el-btn-teal px-4">
        Continue
      </button>
    </div>
  </div>

  <!-- Shared Footer -->
  <footer class="el-footer py-4 mt-5">
    <div class="container">
      <div class="row gy-3 align-items-center justify-content-between">
        <div class="col-md-7">
          <p class="mb-1 fw-semibold text-light">EasyLodging · Curated Pakistani Hospitality (Rates in PKR)</p>
          <p class="small mb-0 opacity-75">
            Margalla View Retreat · Walled City Heritage Stay · Seaview Comfort Suites · Cedar Valley Lodge · Hunza Horizon Inn
          </p>
        </div>
        <div class="col-md-5 text-md-end small">
          <a href="property-details.html" class="me-3">Property</a>
          <a href="room-selection.html" class="me-3">Rooms</a>
          <a href="booking-checkout.html" class="me-3">Checkout</a>
          <span class="opacity-75">All prices in PKR</span>
        </div>
      </div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" defer></script>
  <script src="../js/data.js" defer></script>
  <script src="../js/navigation.js" defer></script>
  <script src="../js/booking.js" defer></script>
</body>
</html>
```

#### 3. `/pages/booking-checkout.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Checkout &amp; Payment — EasyLodging</title>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="../css/styles.css" />

  <style>
    :root {
      --el-navy: #0F172A;
      --el-ivory: #FAF9F6;
      --el-surface: #FFFFFF;
      --el-teal: #0D9488;
      --el-teal-dark: #0F766E;
      --el-amber: #D97706;
      --el-border: #E2E8F0;
    }

    body {
      background-color: var(--el-ivory);
      color: var(--el-navy);
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, .el-serif {
      font-family: "Playfair Display", Georgia, serif;
    }

    .text-navy { color: var(--el-navy); }
    .text-teal { color: var(--el-teal); }

    /* Header & Footer */
    .el-header {
      background-color: var(--el-navy);
      border-bottom: 1px solid rgba(250, 249, 246, 0.12);
    }

    .el-brand {
      font-family: "Playfair Display", Georgia, serif;
      font-weight: 700;
      font-size: 1.4rem;
      color: var(--el-ivory);
      text-decoration: none;
    }

    .el-brand span {
      color: #2DD4BF;
    }

    .el-header .nav-link {
      color: rgba(250, 249, 246, 0.82);
      font-size: 0.92rem;
      font-weight: 500;
      padding: 0.45rem 0.75rem;
      border-radius: 0.5rem;
    }

    .el-header .nav-link:hover,
    .el-header .nav-link.active {
      color: var(--el-ivory);
      background-color: rgba(255, 255, 255, 0.08);
    }

    .el-currency-pill {
      background: rgba(13, 148, 136, 0.18);
      color: #5EEAD4;
      border: 1px solid rgba(94, 234, 212, 0.35);
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.3rem 0.65rem;
      border-radius: 999px;
    }

    /* Step Indicator */
    .el-step-bar {
      background: var(--el-surface);
      border-bottom: 1px solid var(--el-border);
    }

    .el-stepper-desktop {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .el-step-item {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      color: #64748B;
      text-decoration: none;
    }

    .el-step-item.is-done {
      color: var(--el-navy);
    }

    .el-step-item.is-active {
      color: var(--el-teal-dark);
    }

    .el-step-num {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.78rem;
      font-weight: 700;
      background: #E2E8F0;
      color: var(--el-navy);
    }

    .el-step-item.is-done .el-step-num {
      background: var(--el-navy);
      color: var(--el-ivory);
    }

    .el-step-item.is-active .el-step-num {
      background: var(--el-teal);
      color: #FFFFFF;
    }

    .el-step-divider {
      width: 28px;
      height: 2px;
      background: #CBD5E1;
    }

    /* Cards & Payment Boxes */
    .el-card-panel {
      background: var(--el-surface);
      border: 1px solid var(--el-border);
      border-radius: 1rem;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
    }

    .el-payment-option {
      display: block;
      border: 1.5px solid var(--el-border);
      border-radius: 0.85rem;
      padding: 0.95rem 1rem;
      background: var(--el-ivory);
      cursor: pointer;
    }

    .el-payment-option:has(input:checked) {
      border-color: var(--el-teal);
      background: rgba(13, 148, 136, 0.06);
    }

    .form-check-input:checked {
      background-color: var(--el-teal);
      border-color: var(--el-teal);
    }

    .el-demo-iban-box {
      background: #F8FAFC;
      border: 1px dashed #94A3B8;
      border-radius: 0.75rem;
      padding: 0.9rem 1rem;
    }

    .el-sticky-summary {
      position: sticky;
      top: 5.25rem;
    }

    .el-btn-teal {
      background-color: var(--el-teal);
      border-color: var(--el-teal);
      color: #FFFFFF;
      font-weight: 600;
      border-radius: 0.65rem;
      padding: 0.75rem 1.25rem;
    }

    .el-btn-teal:hover,
    .el-btn-teal:focus {
      background-color: var(--el-teal-dark);
      border-color: var(--el-teal-dark);
      color: #FFFFFF;
    }

    /* Toast notification */
    .el-toast {
      position: fixed;
      top: 4.85rem;
      right: 1rem;
      z-index: 1090;
      max-width: 440px;
      background: var(--el-navy);
      color: var(--el-ivory);
      border: 1px solid rgba(94, 234, 212, 0.45);
      border-left: 5px solid var(--el-teal);
      border-radius: 0.85rem;
      padding: 1rem 1.1rem;
      box-shadow: 0 14px 32px rgba(15, 23, 42, 0.28);
      display: none;
    }

    .el-toast.is-visible {
      display: block;
    }

    /* Mobile bottom pinned bar */
    .el-mobile-checkout-bar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 1040;
      background: var(--el-surface);
      border-top: 1px solid var(--el-border);
      box-shadow: 0 -6px 24px rgba(15, 23, 42, 0.1);
      padding: 0.75rem 1rem;
    }

    .el-xs {
      font-size: 0.76rem;
    }

    .el-footer {
      background-color: var(--el-navy);
      color: rgba(250, 249, 246, 0.82);
    }

    .el-footer a {
      color: rgba(250, 249, 246, 0.82);
      text-decoration: none;
    }

    .el-footer a:hover {
      color: #5EEAD4;
      text-decoration: underline;
    }

    @media (max-width: 991.98px) {
      body {
        padding-bottom: 5.75rem;
      }
      .el-toast {
        left: 0.75rem;
        right: 0.75rem;
        max-width: none;
      }
    }
  </style>
</head>
<body data-page="booking-checkout">
  <!-- Shared Header -->
  <header class="sticky-top el-header">
    <nav class="navbar navbar-expand-lg navbar-dark container py-2" aria-label="Primary Navigation">
      <a class="el-brand me-3" href="../index.html">Easy<span>Lodging</span></a>
      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#elMainNav"
        aria-controls="elMainNav"
        aria-expanded="false"
        aria-label="Toggle navigation menu"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="elMainNav">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-1">
          <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="explore-cities.html">Explore Cities</a></li>
          <li class="nav-item"><a class="nav-link" href="search-results.html">Stays</a></li>
          <li class="nav-item"><a class="nav-link" href="property-details.html">Property Details</a></li>
          <li class="nav-item"><a class="nav-link" href="room-selection.html">Rooms</a></li>
          <li class="nav-item"><a class="nav-link active" href="booking-checkout.html" aria-current="page">Checkout</a></li>
        </ul>
        <div class="d-flex align-items-center gap-2">
          <span class="el-currency-pill">PKR</span>
          <a class="btn btn-sm btn-outline-light rounded-pill px-3" href="booking-confirmation.html">My Trips</a>
        </div>
      </div>
    </nav>
  </header>

  <!-- Step Indicator -->
  <div class="el-step-bar py-3">
    <div class="container d-flex flex-wrap align-items-center justify-content-between gap-2">
      <nav class="el-stepper-desktop d-none d-md-flex" aria-label="Booking progress">
        <a id="elCheckoutStep1Link" href="property-details.html" class="el-step-item is-done">
          <span class="el-step-num">1</span>
          <span>Property</span>
        </a>
        <span class="el-step-divider" aria-hidden="true"></span>
        <a id="elCheckoutStep2Link" href="room-selection.html" class="el-step-item is-done">
          <span class="el-step-num">2</span>
          <span>Rooms &amp; Add-ons</span>
        </a>
        <span class="el-step-divider" aria-hidden="true"></span>
        <span class="el-step-item is-active" aria-current="step">
          <span class="el-step-num">3</span>
          <span>Checkout</span>
        </span>
      </nav>

      <!-- Mobile 375px Stepper -->
      <div class="d-md-none fw-semibold small text-teal">
        Step 3 of 3 · Checkout
      </div>

      <span class="small text-muted">Secure PKR reservation</span>
    </div>
  </div>

  <!-- Confirmation Toast -->
  <div id="elConfirmToast" class="el-toast" role="status" aria-live="polite">
    <div id="elConfirmToastMsg" class="fw-semibold small mb-2">
      ✓ Reservation confirmed — Confirmation sent to email
    </div>
    <a id="elConfirmToastLink" href="booking-confirmation.html" class="btn btn-sm el-btn-teal py-1 px-3">
      View Booking Confirmation →
    </a>
  </div>

  <!-- Main Content -->
  <main class="container py-4">
    <h1 class="h2 fw-bold text-navy mb-1">Checkout &amp; Payment</h1>
    <p class="text-muted small mb-4">Complete guest details and choose your preferred PKR payment option.</p>

    <!-- Confirmed Reservation Banner (appears after valid submit) -->
    <section
      id="elConfirmedBanner"
      class="el-card-panel p-4 mb-4 border-success d-none"
      aria-live="polite"
    >
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <span class="badge text-bg-success mb-2">Reservation Confirmed</span>
          <h2 class="h4 fw-bold text-navy mb-1">
            Booking Reference: <span id="elConfirmedRef" class="text-teal">EL-90514</span>
          </h2>
          <p class="small text-secondary mb-0">
            ✓ Confirmation sent to <strong id="elConfirmedEmail"></strong> and saved to your browser trips.
          </p>
        </div>
        <a id="elConfirmedLink" href="booking-confirmation.html" class="btn el-btn-teal">
          Continue to Confirmation Page →
        </a>
      </div>
    </section>

    <div class="row g-4 align-items-start">
      <!-- Left Column: Guest Details + Payment + Policy -->
      <div class="col-lg-7 col-xl-8">
        <form id="elCheckoutForm" novalidate>
          <!-- Guest Details Card -->
          <section class="el-card-panel p-3 p-md-4 mb-4" aria-labelledby="guestDetailsHeading">
            <h2 id="guestDetailsHeading" class="h4 fw-bold text-navy mb-3">Guest Details</h2>

            <div class="mb-3">
              <label for="elGuestName" class="form-label small fw-semibold text-navy">
                Full name <span class="text-danger">*</span>
              </label>
              <input
                type="text"
                id="elGuestName"
                class="form-control"
                placeholder="e.g. Ayesha Siddiqui"
                autocomplete="name"
                required
              />
              <div id="elGuestNameError" class="invalid-feedback d-block d-none"></div>
            </div>

            <div class="row g-3 mb-3">
              <div class="col-md-6">
                <label for="elGuestEmail" class="form-label small fw-semibold text-navy">
                  Email <span class="text-danger">*</span>
                </label>
                <input
                  type="email"
                  id="elGuestEmail"
                  class="form-control"
                  placeholder="ayesha.siddiqui@example.pk"
                  autocomplete="email"
                  required
                />
                <div id="elGuestEmailError" class="invalid-feedback d-block d-none"></div>
              </div>
              <div class="col-md-6">
                <label for="elGuestPhone" class="form-label small fw-semibold text-navy">
                  Phone <span class="text-danger">*</span>
                </label>
                <input
                  type="tel"
                  id="elGuestPhone"
                  class="form-control"
                  placeholder="+92 300 1234567"
                  autocomplete="tel"
                  required
                />
                <div id="elGuestPhoneError" class="invalid-feedback d-block d-none"></div>
              </div>
            </div>

            <div>
              <label for="elSpecialRequests" class="form-label small fw-semibold text-navy">
                Special requests <span class="text-muted fw-normal">(optional)</span>
              </label>
              <textarea
                id="elSpecialRequests"
                class="form-control"
                rows="2"
                placeholder="Late evening check-in, quiet floor, or flight arrival details..."
              ></textarea>
            </div>
          </section>

          <!-- Payment Option Card -->
          <section class="el-card-panel p-3 p-md-4 mb-4" aria-labelledby="paymentHeading">
            <h2 id="paymentHeading" class="h4 fw-bold text-navy mb-3">Payment Option</h2>

            <div class="d-flex flex-column gap-3">
              <label class="el-payment-option" for="payAtPropertyRadio">
                <div class="d-flex align-items-start gap-2">
                  <input
                    class="form-check-input mt-1"
                    type="radio"
                    name="elPaymentMethod"
                    id="payAtPropertyRadio"
                    value="Pay at Property"
                    checked
                  />
                  <div>
                    <div class="fw-semibold text-navy">Pay at Property</div>
                    <div id="elPayAtPropertyDetails" class="small text-muted mt-1">
                      No upfront transfer required. Pay in PKR via cash or debit/credit card at hotel check-in.
                    </div>
                  </div>
                </div>
              </label>

              <label class="el-payment-option" for="cardTransferRadio">
                <div class="d-flex align-items-start gap-2">
                  <input
                    class="form-check-input mt-1"
                    type="radio"
                    name="elPaymentMethod"
                    id="cardTransferRadio"
                    value="Card / Transfer"
                  />
                  <div class="w-100">
                    <div class="fw-semibold text-navy">Card / Transfer</div>
                    <div class="small text-muted mt-1">
                      Instant IBAN bank transfer or Pakistani debit/credit card authorization.
                    </div>

                    <!-- Demo IBAN / Card Details revealed when selected -->
                    <div id="elCardTransferDetails" class="el-demo-iban-box mt-3 d-none">
                      <div class="el-xs text-uppercase fw-bold text-teal mb-1">
                        Demo IBAN &amp; Card Settlement Details
                      </div>
                      <div class="small text-navy mb-1">
                        <strong>Bank:</strong> Meezan Bank Pakistan · <strong>Title:</strong> EasyLodging Hospitality (Pvt) Ltd
                      </div>
                      <div class="small text-navy mb-2">
                        <strong>IBAN:</strong> <code>PK36 MEZN 0002 1401 0482 9103</code>
                      </div>
                      <div class="row g-2">
                        <div class="col-sm-7">
                          <input
                            type="text"
                            class="form-control form-control-sm"
                            placeholder="Demo Card: 4242 •••• •••• 4242"
                            aria-label="Demo card number"
                          />
                        </div>
                        <div class="col-6 col-sm-3">
                          <input
                            type="text"
                            class="form-control form-control-sm"
                            placeholder="MM/YY"
                            aria-label="Demo card expiry"
                          />
                        </div>
                        <div class="col-6 col-sm-2">
                          <input
                            type="text"
                            class="form-control form-control-sm"
                            placeholder="CVV"
                            aria-label="Demo card CVV"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </section>

          <!-- Cancellation Policy & Desktop Confirm Button -->
          <section class="el-card-panel p-3 p-md-4 mb-4">
            <div class="form-check mb-2">
              <input class="form-check-input" type="checkbox" id="elPolicyCheckbox" required />
              <label class="form-check-label small fw-semibold text-navy" for="elPolicyCheckbox">
                I accept the cancellation policy
              </label>
              <div class="el-xs text-muted mt-1">
                Free cancellation up to 48 hours before check-in. Cancellations within 48 hours incur the first night's rate in PKR.
              </div>
              <div id="elPolicyError" class="invalid-feedback d-block d-none"></div>
            </div>

            <div class="d-none d-lg-block mt-3">
              <button id="elConfirmReservationBtn" type="submit" class="btn el-btn-teal w-100 py-2">
                Confirm Reservation
              </button>
            </div>
          </section>
        </form>
      </div>

      <!-- Right Column: Booking Summary Card -->
      <aside class="col-lg-5 col-xl-4" aria-label="Booking summary">
        <div class="el-card-panel p-4 el-sticky-summary">
          <h2 class="h4 fw-bold text-navy mb-3 pb-2 border-bottom">Booking summary</h2>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted">Hotel name</div>
            <div id="elCheckoutHotel" class="fw-bold text-navy"></div>
          </div>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted">Room · dates</div>
            <div id="elCheckoutRoomDates" class="small fw-semibold text-navy"></div>
          </div>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted mb-1">Add-ons</div>
            <div id="elCheckoutAddons" class="d-flex flex-column gap-1"></div>
          </div>

          <div class="mb-3">
            <div class="el-xs text-uppercase fw-semibold text-muted">Payment option</div>
            <div id="elCheckoutPaymentMode" class="small fw-bold text-teal">Pay at Property</div>
          </div>

          <div class="bg-light rounded-3 p-3 border">
            <div class="d-flex justify-content-between align-items-baseline">
              <span class="fw-bold text-navy">Total PKR</span>
              <span id="elCheckoutTotalPkr" class="fs-4 fw-bold text-navy">PKR 0</span>
            </div>
            <div class="el-xs text-muted mt-1">All local taxes &amp; hospitality fees included</div>
          </div>
        </div>
      </aside>
    </div>
  </main>

  <!-- Mobile Bottom Sticky Bar -->
  <div class="el-mobile-checkout-bar d-lg-none" role="region" aria-label="Confirm reservation mobile bar">
    <div class="d-flex align-items-center justify-content-between gap-3">
      <div>
        <div class="el-xs text-muted">Total PKR</div>
        <div id="elMobileCheckoutTotal" class="fw-bold text-navy fs-6">PKR 0</div>
      </div>
      <button id="elMobileConfirmBtn" type="button" class="btn el-btn-teal px-3">
        Confirm Reservation
      </button>
    </div>
  </div>

  <!-- Shared Footer -->
  <footer class="el-footer py-4 mt-5">
    <div class="container">
      <div class="row gy-3 align-items-center justify-content-between">
        <div class="col-md-7">
          <p class="mb-1 fw-semibold text-light">EasyLodging · Curated Pakistani Hospitality (Rates in PKR)</p>
          <p class="small mb-0 opacity-75">
            Margalla View Retreat · Walled City Heritage Stay · Seaview Comfort Suites · Cedar Valley Lodge · Hunza Horizon Inn
          </p>
        </div>
        <div class="col-md-5 text-md-end small">
          <a href="property-details.html" class="me-3">Property</a>
          <a href="room-selection.html" class="me-3">Rooms</a>
          <a href="booking-checkout.html" class="me-3">Checkout</a>
          <span class="opacity-75">All prices in PKR</span>
        </div>
      </div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" defer></script>
  <script src="../js/data.js" defer></script>
  <script src="../js/navigation.js" defer></script>
  <script src="../js/booking.js" defer></script>
</body>
</html>
```

#### 4. `/js/booking.js`
```javascript
/**
 * EasyLodging — Member 2 (Pages 4–6: Property Details, Room Selection, Checkout)
 * Pure Vanilla JavaScript (no frameworks/libraries).
 * Integrates with shared /js/data.js and /js/navigation.js when present,
 * with built-in Pakistani hospitality dataset & fallback artwork for standalone use.
 */
(function () {
  "use strict";

  const STORAGE_DRAFT_KEY = "el_booking_draft";
  const STORAGE_CONFIRMED_KEY = "el_confirmed_booking";
  const STORAGE_BOOKINGS_LIST_KEY = "el_bookings";

  // Add-ons catalog (PKR)
  const ADDONS_CATALOG = [
    {
      id: "airport-pickup",
      label: "Airport Pickup",
      description: "Private chauffeur transfer from nearest airport / terminal",
      price: 3500,
      required: false
    },
    {
      id: "extra-bed",
      label: "Extra Bed",
      description: "Rollaway comfort mattress with cotton percale linens",
      price: 4000,
      required: false
    },
    {
      id: "artisanal-breakfast",
      label: "In-Room Breakfast Service",
      description: "Optional morning tray: Halwa Puri, Kashmiri Chai & seasonal fruit",
      price: 2200,
      required: false
    }
  ];

  // Canonical 5 Pakistani hospitality properties (Set 2 prototype)
  const DEFAULT_PROPERTIES = [
    {
      id: "margalla-view-retreat",
      name: "Margalla View Retreat",
      city: "Islamabad",
      location: "Hillside Road, Sector E-7, Islamabad",
      tagline: "Quiet hillside sanctuary framed by pine trails and panoramic capital views",
      rating: 4.9,
      reviewsCount: 148,
      basePrice: 24500,
      badge: "Mountain Sanctuary",
      checkInTime: "2:00 PM",
      checkOutTime: "12:00 PM",
      overview:
        "Tucked along the quiet green edge of Sector E-7, Margalla View Retreat pairs contemporary Pakistani limestone architecture with warm cedar interiors. Wake to birdsong above the Trail 5 canopy, enjoy freshly brewed kahwa on sun-drenched verandas, and unwind minutes from Diplomatic Enclave and Faisal Mosque.",
      highlights: [
        "Private terrace views overlooking Margalla Hills National Park",
        "Complimentary Pakistani & continental breakfast served till 10:30 AM",
        "24-hour concierge for hiking permits and Islamabad city transfers"
      ],
      amenities: [
        { key: "wifi", label: "Wi-Fi", detail: "100 Mbps Fiber" },
        { key: "parking", label: "Parking", detail: "Secured Valet" },
        { key: "pool", label: "Pool", detail: "Heated Courtyard" },
        { key: "breakfast", label: "Breakfast", detail: "Included Daily" },
        { key: "ac", label: "AC", detail: "Inverter Climate" },
        { key: "laundry", label: "Laundry", detail: "Same-day Press" }
      ],
      gallery: [
        {
          src: "../images/margalla-view-retreat-1.jpg",
          caption: "Margalla View Retreat — Limestone facade & terraced gardens at dusk",
          palette: ["#0F172A", "#0D9488", "#D97706"],
          variant: "exterior"
        },
        {
          src: "../images/margalla-view-retreat-2.jpg",
          caption: "Foothill Terrace — Morning kahwa overlooking the Margalla ridge",
          palette: ["#1E293B", "#0F766E", "#F59E0B"],
          variant: "terrace"
        },
        {
          src: "../images/margalla-view-retreat-3.jpg",
          caption: "Heated Courtyard Plunge Pool & cedar lounge deck",
          palette: ["#0F172A", "#14B8A6", "#E2E8F0"],
          variant: "pool"
        },
        {
          src: "../images/margalla-view-retreat-4.jpg",
          caption: "Signature Lounge — Hand-knotted rugs & walnut woodwork",
          palette: ["#1E293B", "#D97706", "#FAF9F6"],
          variant: "lounge"
        }
      ],
      rooms: [
        {
          id: "margalla-standard",
          category: "Standard",
          name: "Margalla Courtyard Room",
          sleeps: 2,
          bed: "1 Queen Bed",
          size: "310 sq ft",
          price: 24500,
          perks: "Garden courtyard window · Rain shower · Work desk",
          image: "../images/margalla-view-retreat-room-standard.jpg"
        },
        {
          id: "margalla-deluxe",
          category: "Deluxe",
          name: "Deluxe Foothill Terrace",
          sleeps: 3,
          bed: "1 King Bed",
          size: "420 sq ft",
          price: 32000,
          perks: "Private hill-view balcony · Espresso bar · Seating nook",
          image: "../images/margalla-view-retreat-room-deluxe.jpg"
        },
        {
          id: "margalla-suite",
          category: "Suite",
          name: "Executive Margalla Panorama Suite",
          sleeps: 4,
          bed: "1 King + Lounge Sofa Bed",
          size: "680 sq ft",
          price: 46500,
          perks: "Separate living room · Soaking tub · Panoramic glass corner",
          image: "../images/margalla-view-retreat-room-suite.jpg"
        }
      ]
    },
    {
      id: "walled-city-heritage-stay",
      name: "Walled City Heritage Stay",
      city: "Lahore",
      location: "Shahi Guzargah, Androon Shehr, Lahore",
      tagline: "Restored 19th-century haveli with carved jharokas steps from Badshahi Mosque",
      rating: 4.8,
      reviewsCount: 214,
      basePrice: 19500,
      badge: "Heritage Haveli",
      checkInTime: "2:00 PM",
      checkOutTime: "12:00 PM",
      overview:
        "Behind hand-carved sheesham doors along the historic Royal Trail, Walled City Heritage Stay revives Lahori haveli living with modern comfort. Sip cardamom tea beside arched brickwork courtyards, watch sunset over Wazir Khan Mosque domes from the rooftop terrace, and savor slow-cooked Lahori breakfasts.",
      highlights: [
        "Authentic Mughal-era brick courtyard with evening lantern lighting",
        "Rooftop dining terrace facing Lahore Fort and Badshahi domes",
        "Curated heritage walking tour departing daily at 4:30 PM"
      ],
      amenities: [
        { key: "wifi", label: "Wi-Fi", detail: "Mesh Coverage" },
        { key: "parking", label: "Parking", detail: "Delhi Gate Shuttle" },
        { key: "pool", label: "Pool", detail: "Courtyard Dip" },
        { key: "breakfast", label: "Breakfast", detail: "Lahori Specialty" },
        { key: "ac", label: "AC", detail: "Quiet Split AC" },
        { key: "laundry", label: "Laundry", detail: "Express Service" }
      ],
      gallery: [
        {
          src: "../images/walled-city-heritage-stay-1.jpg",
          caption: "Walled City Heritage Stay — Restored brick courtyard & arches",
          palette: ["#0F172A", "#B45309", "#0D9488"],
          variant: "exterior"
        },
        {
          src: "../images/walled-city-heritage-stay-2.jpg",
          caption: "Carved Jharoka Balcony overlooking the old city skyline",
          palette: ["#1E293B", "#D97706", "#FDE68A"],
          variant: "terrace"
        },
        {
          src: "../images/walled-city-heritage-stay-3.jpg",
          caption: "Serene Courtyard Plunge Pool framed by marble columns",
          palette: ["#0F172A", "#0D9488", "#F59E0B"],
          variant: "pool"
        },
        {
          src: "../images/walled-city-heritage-stay-4.jpg",
          caption: "Diwan Tea Salon — Brass lanterns & Multani tilework",
          palette: ["#1E293B", "#92400E", "#FAF9F6"],
          variant: "lounge"
        }
      ],
      rooms: [
        {
          id: "lahore-standard",
          category: "Standard",
          name: "Haveli Standard Chamber",
          sleeps: 2,
          bed: "1 Queen Bed",
          size: "290 sq ft",
          price: 19500,
          perks: "Hand-painted ceiling · Courtyard access · Brass fixtures",
          image: "../images/walled-city-heritage-stay-room-standard.jpg"
        },
        {
          id: "lahore-deluxe",
          category: "Deluxe",
          name: "Deluxe Jharoka Balcony Room",
          sleeps: 3,
          bed: "1 King Bed",
          size: "400 sq ft",
          price: 27000,
          perks: "Private carved jharoka · Chaise lounge · Rooftop tea access",
          image: "../images/walled-city-heritage-stay-room-deluxe.jpg"
        },
        {
          id: "lahore-suite",
          category: "Suite",
          name: "Royal Badshahi Rooftop Suite",
          sleeps: 4,
          bed: "1 King + Diwan Daybed",
          size: "650 sq ft",
          price: 41000,
          perks: "Private dome-view veranda · Living salon · Bespoke dining",
          image: "../images/walled-city-heritage-stay-room-suite.jpg"
        }
      ]
    },
    {
      id: "seaview-comfort-suites",
      name: "Seaview Comfort Suites",
      city: "Karachi",
      location: "Clifton Block 4, Marine Promenade, Karachi",
      tagline: "Breezy Arabian Sea suites crafted for coastal calm and executive stays",
      rating: 4.7,
      reviewsCount: 186,
      basePrice: 22000,
      badge: "Coastal Suites",
      checkInTime: "3:00 PM",
      checkOutTime: "12:00 PM",
      overview:
        "Rising above Clifton's coastal boulevard, Seaview Comfort Suites pairs sunlit maritime tones with soundproofed comfort tailored for both leisure escapes and Karachi business trips. Enjoy sea-breeze balconies, a temperature-controlled infinity deck, and fresh coastal dining minutes from Boat Basin and Dolmen Mall.",
      highlights: [
        "Floor-to-ceiling ocean horizon views across Clifton Beach",
        "Dedicated high-speed fiber workspace and executive boardroom access",
        "Rooftop infinity pool with sunset mocktail & grill lounge"
      ],
      amenities: [
        { key: "wifi", label: "Wi-Fi", detail: "Dual Fiber 200M" },
        { key: "parking", label: "Parking", detail: "Covered Basement" },
        { key: "pool", label: "Pool", detail: "Rooftop Infinity" },
        { key: "breakfast", label: "Breakfast", detail: "Buffet & A la Carte" },
        { key: "ac", label: "AC", detail: "Central Chilled" },
        { key: "laundry", label: "Laundry", detail: "Valet Dry Clean" }
      ],
      gallery: [
        {
          src: "../images/seaview-comfort-suites-1.jpg",
          caption: "Seaview Comfort Suites — Clifton promenade oceanfront tower",
          palette: ["#0F172A", "#0D9488", "#38BDF8"],
          variant: "exterior"
        },
        {
          src: "../images/seaview-comfort-suites-2.jpg",
          caption: "Ocean Horizon Balcony — Golden hour over the Arabian Sea",
          palette: ["#0F172A", "#D97706", "#0D9488"],
          variant: "terrace"
        },
        {
          src: "../images/seaview-comfort-suites-3.jpg",
          caption: "Infinity Pool Deck with coastal cabanas",
          palette: ["#0F172A", "#0EA5E9", "#14B8A6"],
          variant: "pool"
        },
        {
          src: "../images/seaview-comfort-suites-4.jpg",
          caption: "Coastal Atrium Lounge & specialty coffee bar",
          palette: ["#1E293B", "#0D9488", "#FAF9F6"],
          variant: "lounge"
        }
      ],
      rooms: [
        {
          id: "karachi-standard",
          category: "Standard",
          name: "Coastal Standard Studio",
          sleeps: 2,
          bed: "1 Queen Bed",
          size: "330 sq ft",
          price: 22000,
          perks: "Partial sea view · Acoustic glazing · Ergonomic desk",
          image: "../images/seaview-comfort-suites-room-standard.jpg"
        },
        {
          id: "karachi-deluxe",
          category: "Deluxe",
          name: "Deluxe Arabian Sea View",
          sleeps: 3,
          bed: "1 King Bed",
          size: "440 sq ft",
          price: 29500,
          perks: "Full ocean balcony · Nespresso machine · Rain shower",
          image: "../images/seaview-comfort-suites-room-deluxe.jpg"
        },
        {
          id: "karachi-suite",
          category: "Suite",
          name: "Clifton Oceanfront Residence Suite",
          sleeps: 4,
          bed: "1 King + 1 Twin Daybed",
          size: "720 sq ft",
          price: 44000,
          perks: "Wrap-around sea terrace · Kitchenette · Dining for 4",
          image: "../images/seaview-comfort-suites-room-suite.jpg"
        }
      ]
    },
    {
      id: "cedar-valley-lodge",
      name: "Cedar Valley Lodge",
      city: "Swat",
      location: "Pine Ridge Road, Malam Jabba, Swat",
      tagline: "Warm deodar-timber alpine lodge surrounded by mist-draped Swat peaks",
      rating: 4.9,
      reviewsCount: 119,
      basePrice: 21000,
      badge: "Alpine Retreat",
      checkInTime: "2:00 PM",
      checkOutTime: "11:30 AM",
      overview:
        "Built from sustainably sourced Swati cedar and river stone, Cedar Valley Lodge offers cozy mountain warmth at 8,500 feet. Gather around the evening bonfire after chairlift rides, wake to crisp pine air, and recharge in heated timber suites with panoramic valley glazing.",
      highlights: [
        "Radiant floor heating and wood-burning hearth in common lounges",
        "8 minutes from Malam Jabba ski slopes and zipline ridge",
        "Fresh Swat trout and Peshawari green tea served slope-side"
      ],
      amenities: [
        { key: "wifi", label: "Wi-Fi", detail: "Starlink Backup" },
        { key: "parking", label: "Parking", detail: "4x4 Heated Bay" },
        { key: "pool", label: "Pool", detail: "Indoor Thermal" },
        { key: "breakfast", label: "Breakfast", detail: "Warm Hearth" },
        { key: "ac", label: "AC", detail: "Dual Heat & AC" },
        { key: "laundry", label: "Laundry", detail: "Gear Drying" }
      ],
      gallery: [
        {
          src: "../images/cedar-valley-lodge-1.jpg",
          caption: "Cedar Valley Lodge — Deodar timber chalet amid Swat pines",
          palette: ["#0F172A", "#0F766E", "#D97706"],
          variant: "exterior"
        },
        {
          src: "../images/cedar-valley-lodge-2.jpg",
          caption: "Pine Ridge Deck overlooking misty Malam Jabba slopes",
          palette: ["#1E293B", "#0D9488", "#CBD5E1"],
          variant: "terrace"
        },
        {
          src: "../images/cedar-valley-lodge-3.jpg",
          caption: "Indoor Thermal Plunge Pool framed by cedar beams",
          palette: ["#0F172A", "#14B8A6", "#F59E0B"],
          variant: "pool"
        },
        {
          src: "../images/cedar-valley-lodge-4.jpg",
          caption: "Stone Hearth Lounge with Swati embroidered cushions",
          palette: ["#1E293B", "#D97706", "#FAF9F6"],
          variant: "lounge"
        }
      ],
      rooms: [
        {
          id: "swat-standard",
          category: "Standard",
          name: "Standard Timber Cabin",
          sleeps: 2,
          bed: "1 Queen Bed",
          size: "300 sq ft",
          price: 21000,
          perks: "Cedar paneling · Thermal blanket · Forest window",
          image: "../images/cedar-valley-lodge-room-standard.jpg"
        },
        {
          id: "swat-deluxe",
          category: "Deluxe",
          name: "Deluxe Deodar Forest View",
          sleeps: 3,
          bed: "1 King Bed",
          size: "430 sq ft",
          price: 28500,
          perks: "Valley balcony · Electric hearth · Heated bathroom floor",
          image: "../images/cedar-valley-lodge-room-deluxe.jpg"
        },
        {
          id: "swat-suite",
          category: "Suite",
          name: "Alpine Fireplace Family Suite",
          sleeps: 5,
          bed: "1 King + 2 Twin Beds",
          size: "740 sq ft",
          price: 42500,
          perks: "Two sleeping zones · Wood fireplace · Mountain veranda",
          image: "../images/cedar-valley-lodge-room-suite.jpg"
        }
      ]
    },
    {
      id: "hunza-horizon-inn",
      name: "Hunza Horizon Inn",
      city: "Hunza",
      location: "Baltit Fort Ridge, Karimabad, Hunza",
      tagline: "Front-row Rakaposhi & Ultar Sar vistas in the heart of Karimabad",
      rating: 5.0,
      reviewsCount: 163,
      basePrice: 26000,
      badge: "Karakoram Icon",
      checkInTime: "2:00 PM",
      checkOutTime: "12:00 PM",
      overview:
        "Perched among terraced apricot orchards just below historic Baltit Fort, Hunza Horizon Inn frames uninterrupted 270-degree views of Rakaposhi, Diran, and Ladyfinger Peak. Crafted with local granite and warm walnut timber, it offers organic Hunza cuisine, stargazing decks, and serene alpine hospitality.",
      highlights: [
        "Direct unobstructed sunrise views of Rakaposhi (7,788m)",
        "Orchard-to-table breakfast with fresh apricots, walnut bread & tumoro tea",
        "Private cultural evenings and Attabad / Passu excursion desk"
      ],
      amenities: [
        { key: "wifi", label: "Wi-Fi", detail: "High-Speed Fiber" },
        { key: "parking", label: "Parking", detail: "Private Courtyard" },
        { key: "pool", label: "Pool", detail: "Glacier-View Spa" },
        { key: "breakfast", label: "Breakfast", detail: "Organic Orchard" },
        { key: "ac", label: "AC", detail: "Climate & Heater" },
        { key: "laundry", label: "Laundry", detail: "Daily Fold" }
      ],
      gallery: [
        {
          src: "../images/hunza-horizon-inn-1.jpg",
          caption: "Hunza Horizon Inn — Granite stone inn below Baltit Fort",
          palette: ["#0F172A", "#0D9488", "#F59E0B"],
          variant: "exterior"
        },
        {
          src: "../images/hunza-horizon-inn-2.jpg",
          caption: "Rakaposhi Sunrise Deck surrounded by apricot blossoms",
          palette: ["#0F172A", "#D97706", "#38BDF8"],
          variant: "terrace"
        },
        {
          src: "../images/hunza-horizon-inn-3.jpg",
          caption: "Heated Glass-Enclosed Hydro Pool facing the Karakoram",
          palette: ["#0F172A", "#14B8A6", "#E2E8F0"],
          variant: "pool"
        },
        {
          src: "../images/hunza-horizon-inn-4.jpg",
          caption: "Walnut Library & Stargazing Observatory Lounge",
          palette: ["#1E293B", "#D97706", "#FAF9F6"],
          variant: "lounge"
        }
      ],
      rooms: [
        {
          id: "hunza-standard",
          category: "Standard",
          name: "Standard Apricot Orchard Room",
          sleeps: 2,
          bed: "1 Queen Bed",
          size: "310 sq ft",
          price: 26000,
          perks: "Orchard terrace · Stone-walled warmth · Tea kettle",
          image: "../images/hunza-horizon-inn-room-standard.jpg"
        },
        {
          id: "hunza-deluxe",
          category: "Deluxe",
          name: "Deluxe Rakaposhi View Room",
          sleeps: 3,
          bed: "1 King Bed",
          size: "450 sq ft",
          price: 34500,
          perks: "Full peak-facing balcony · Binoculars · Radiant heat",
          image: "../images/hunza-horizon-inn-room-deluxe.jpg"
        },
        {
          id: "hunza-suite",
          category: "Suite",
          name: "Karakoram Panoramic Glass Suite",
          sleeps: 4,
          bed: "1 King + Heated Lounge Bed",
          size: "760 sq ft",
          price: 51000,
          perks: "Corner glass wall · Private stargazing deck · Deep tub",
          image: "../images/hunza-horizon-inn-room-suite.jpg"
        }
      ]
    }
  ];

  // ---------- Helpers ----------

  function formatPKR(amount) {
    const num = Number(amount) || 0;
    return "PKR " + Math.round(num).toLocaleString("en-PK");
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getISOOffset(daysFromToday) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + daysFromToday);
    return d.toISOString().slice(0, 10);
  }

  function calculateNights(checkInStr, checkOutStr) {
    if (!checkInStr || !checkOutStr) return 1;
    const start = new Date(checkInStr + "T12:00:00");
    const end = new Date(checkOutStr + "T12:00:00");
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  function formatShortDate(isoStr) {
    if (!isoStr) return "";
    const d = new Date(isoStr + "T12:00:00");
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleDateString("en-PK", { day: "numeric", month: "short" });
  }

  /**
   * Merge properties from external /js/data.js if loaded, keeping our full Set 2 schema.
   */
  function getPropertiesList() {
    const external =
      window.EL_PROPERTIES ||
      (window.EasyLodgingData && window.EasyLodgingData.properties) ||
      window.PROPERTIES ||
      null;

    if (!Array.isArray(external) || external.length === 0) {
      return DEFAULT_PROPERTIES;
    }

    return DEFAULT_PROPERTIES.map((defProp) => {
      const match = external.find(
        (ext) =>
          ext &&
          (ext.id === defProp.id ||
            ext.slug === defProp.id ||
            (ext.name && ext.name.toLowerCase() === defProp.name.toLowerCase()))
      );
      if (!match) return defProp;
      return {
        ...defProp,
        basePrice: Number(match.pricePerNight || match.price || match.basePrice) || defProp.basePrice,
        rating: Number(match.rating) || defProp.rating,
        reviewsCount: Number(match.reviewsCount || match.reviews) || defProp.reviewsCount
      };
    });
  }

  function getPropertyById(id) {
    const props = getPropertiesList();
    if (!id) return props[0];
    const normalized = String(id).toLowerCase().trim();
    return (
      props.find(
        (p) =>
          p.id.toLowerCase() === normalized ||
          p.name.toLowerCase() === normalized ||
          p.city.toLowerCase() === normalized
      ) || props[0]
    );
  }

  function readDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (_) {
      // Ignore storage errors
    }
    const defaultIn = getISOOffset(2);
    const defaultOut = getISOOffset(4);
    return {
      propertyId: DEFAULT_PROPERTIES[0].id,
      checkIn: defaultIn,
      checkOut: defaultOut,
      nights: 2,
      guests: 2,
      roomId: DEFAULT_PROPERTIES[0].rooms[1].id,
      addons: [],
      paymentMethod: "Pay at Property"
    };
  }

  function saveDraft(patch) {
    const current = readDraft();
    const next = { ...current, ...patch };
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(next));
    } catch (_) {
      // Ignore storage errors
    }
    return next;
  }

  /**
   * Generates crisp inline SVG architectural hospitality artwork as a data URI
   * when /images/*.jpg is not yet present in the workspace.
   */
  function buildFallbackSvgUri(title, subtitle, palette, variant) {
    const c1 = (palette && palette[0]) || "#0F172A";
    const c2 = (palette && palette[1]) || "#0D9488";
    const c3 = (palette && palette[2]) || "#D97706";

    let sceneElements = "";
    if (variant === "pool") {
      sceneElements = `
        <rect x="0" y="250" width="960" height="290" fill="${c2}" opacity="0.28"/>
        <path d="M0 300 Q240 275 480 300 T960 300 L960 540 L0 540 Z" fill="${c2}" opacity="0.45"/>
        <path d="M0 350 Q240 325 480 350 T960 350 L960 540 L0 540 Z" fill="${c2}" opacity="0.65"/>
        <rect x="110" y="120" width="740" height="150" rx="8" fill="#FAF9F6" opacity="0.12"/>
        <circle cx="780" cy="95" r="38" fill="${c3}" opacity="0.85"/>
      `;
    } else if (variant === "terrace") {
      sceneElements = `
        <polygon points="0,380 280,190 540,340 760,160 960,310 960,540 0,540" fill="${c2}" opacity="0.32"/>
        <polygon points="0,420 210,270 460,390 690,230 960,380 960,540 0,540" fill="${c1}" opacity="0.55"/>
        <rect x="0" y="425" width="960" height="115" fill="${c3}" opacity="0.18"/>
        <circle cx="740" cy="115" r="44" fill="${c3}" opacity="0.85"/>
      `;
    } else if (variant === "lounge" || variant === "room") {
      sceneElements = `
        <rect x="90" y="95" width="780" height="335" rx="14" fill="#FAF9F6" opacity="0.09" stroke="#FAF9F6" stroke-opacity="0.22" stroke-width="2"/>
        <rect x="180" y="250" width="600" height="125" rx="12" fill="${c2}" opacity="0.35"/>
        <rect x="220" y="210" width="240" height="65" rx="10" fill="#FAF9F6" opacity="0.28"/>
        <rect x="500" y="210" width="240" height="65" rx="10" fill="#FAF9F6" opacity="0.28"/>
        <circle cx="480" cy="120" r="24" fill="${c3}" opacity="0.85"/>
      `;
    } else {
      // exterior
      sceneElements = `
        <polygon points="0,360 220,210 440,320 670,170 960,340 960,540 0,540" fill="${c2}" opacity="0.28"/>
        <rect x="170" y="180" width="620" height="230" rx="6" fill="#FAF9F6" opacity="0.13" stroke="#FAF9F6" stroke-opacity="0.25" stroke-width="2"/>
        <rect x="230" y="220" width="110" height="130" rx="4" fill="${c3}" opacity="0.45"/>
        <rect x="425" y="220" width="110" height="130" rx="4" fill="${c3}" opacity="0.45"/>
        <rect x="620" y="220" width="110" height="130" rx="4" fill="${c3}" opacity="0.45"/>
        <circle cx="790" cy="105" r="40" fill="${c3}" opacity="0.82"/>
      `;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="55%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill="url(#bg)"/>
      ${sceneElements}
      <rect x="0" y="420" width="960" height="120" fill="${c1}" opacity="0.78"/>
      <text x="48" y="472" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#FAF9F6">${escapeHtml(title)}</text>
      <text x="48" y="505" font-family="system-ui, sans-serif" font-size="16" fill="#CBD5E1">${escapeHtml(subtitle)}</text>
    </svg>`;

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function applyImageWithFallback(imgEl, primarySrc, title, subtitle, palette, variant) {
    if (!imgEl) return;
    const fallbackUri = buildFallbackSvgUri(title, subtitle, palette, variant);
    imgEl.dataset.fallbackApplied = "";
    imgEl.onerror = function () {
      if (imgEl.dataset.fallbackApplied === "1") return;
      imgEl.dataset.fallbackApplied = "1";
      imgEl.src = fallbackUri;
    };
    imgEl.src = primarySrc;
  }

  function getAmenitySvg(key) {
    const icons = {
      wifi: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
      parking: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',
      pool: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M2 20c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/><path d="M8 12V6a2 2 0 1 1 4 0"/><path d="M14 12V7a2 2 0 1 1 4 0"/></svg>',
      breakfast: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
      ac: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20"/><path d="M2 12h20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>',
      laundry: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="2" width="18" height="20" rx="3"/><circle cx="12" cy="13" r="5"/><path d="M7 6h2"/><path d="M15 6h2"/></svg>'
    };
    return icons[key] || icons.wifi;
  }

  function resolveInitialProperty() {
    const params = new URLSearchParams(window.location.search);
    const urlProp = params.get("property") || params.get("id");
    const draft = readDraft();
    const prop = getPropertyById(urlProp || draft.propertyId);
    if (urlProp && prop.id !== draft.propertyId) {
      saveDraft({ propertyId: prop.id, roomId: prop.rooms[0].id });
    }
    return prop;
  }

  // =========================================================================
  // PAGE 4: PROPERTY DETAILS
  // =========================================================================
  function initPropertyDetailsPage() {
    const props = getPropertiesList();
    let currentProp = resolveInitialProperty();
    let draft = readDraft();
    let lightboxIndex = 0;

    // Elements
    const backBtn = document.getElementById("elBackBtn");
    const prevPropBtn = document.getElementById("elPrevPropertyBtn");
    const nextPropBtn = document.getElementById("elNextPropertyBtn");
    const propSelect = document.getElementById("elPropertySwitcherSelect");

    const heroImg = document.getElementById("elGalleryBannerImg");
    const heroBtn = document.getElementById("elGalleryBannerBtn");
    const counterBadge = document.getElementById("elGalleryCounter");
    const thumbButtons = [
      document.getElementById("elThumbBtn1"),
      document.getElementById("elThumbBtn2"),
      document.getElementById("elThumbBtn3")
    ];
    const thumbImgs = [
      document.getElementById("elThumbImg1"),
      document.getElementById("elThumbImg2"),
      document.getElementById("elThumbImg3")
    ];

    const propBadge = document.getElementById("elPropBadge");
    const propTitle = document.getElementById("elPropTitle");
    const propLocation = document.getElementById("elPropLocation");
    const propRating = document.getElementById("elPropRating");
    const propTagline = document.getElementById("elPropTagline");
    const propOverview = document.getElementById("elPropOverview");
    const propHighlights = document.getElementById("elPropHighlights");
    const amenitiesGrid = document.getElementById("elAmenitiesGrid");
    const checkTimes = document.getElementById("elCheckTimes");

    // Sticky desktop booking card controls
    const cardNightlyPrice = document.getElementById("elCardNightlyPrice");
    const checkInInput = document.getElementById("elCheckInInput");
    const checkOutInput = document.getElementById("elCheckOutInput");
    const guestsSelect = document.getElementById("elGuestsSelect");
    const dateErrorEl = document.getElementById("elDateError");
    const nightsSummaryLabel = document.getElementById("elNightsSummaryLabel");
    const totalPkrEl = document.getElementById("elCardTotalPkr");
    const checkRoomsBtn = document.getElementById("elCheckRoomsBtn");

    // Mobile bottom sticky bar elements
    const mobileBarPrice = document.getElementById("elMobileBarPrice");
    const mobileBarMeta = document.getElementById("elMobileBarMeta");
    const mobileCheckRoomsBtn = document.getElementById("elMobileCheckRoomsBtn");

    // Lightbox modal elements
    const lightboxModal = document.getElementById("elLightboxModal");
    const lightboxImg = document.getElementById("elLightboxImg");
    const lightboxCaption = document.getElementById("elLightboxCaption");
    const lightboxCounter = document.getElementById("elLightboxCounter");
    const lightboxClose = document.getElementById("elLightboxClose");
    const lightboxPrev = document.getElementById("elLightboxPrev");
    const lightboxNext = document.getElementById("elLightboxNext");

    // Populate switcher dropdown
    if (propSelect) {
      propSelect.innerHTML = props
        .map(
          (p) =>
            `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${escapeHtml(p.city)}</option>`
        )
        .join("");
    }

    // Back button behavior
    if (backBtn) {
      backBtn.addEventListener("click", function (e) {
        if (window.history.length > 1 && document.referrer) {
          e.preventDefault();
          window.history.back();
        }
      });
    }

    function syncDatesToInputs() {
      const today = getISOOffset(0);
      if (checkInInput) {
        checkInInput.min = today;
        checkInInput.value = draft.checkIn && draft.checkIn >= today ? draft.checkIn : getISOOffset(2);
      }
      if (checkOutInput) {
        checkOutInput.min = getISOOffset(1);
        checkOutInput.value =
          draft.checkOut && draft.checkOut > (checkInInput ? checkInInput.value : today)
            ? draft.checkOut
            : getISOOffset(4);
      }
      if (guestsSelect) {
        guestsSelect.value = String(draft.guests || 2);
      }
    }

    function updateBookingTotals() {
      const checkInVal = checkInInput ? checkInInput.value : draft.checkIn;
      const checkOutVal = checkOutInput ? checkOutInput.value : draft.checkOut;
      const guestsVal = Number(guestsSelect ? guestsSelect.value : draft.guests) || 2;
      const nights = calculateNights(checkInVal, checkOutVal);

      if (nights <= 0) {
        if (dateErrorEl) {
          dateErrorEl.textContent = "Check-out date must be after check-in date.";
          dateErrorEl.classList.remove("d-none");
        }
        if (nightsSummaryLabel) nightsSummaryLabel.textContent = "Select valid dates";
        if (totalPkrEl) totalPkrEl.textContent = formatPKR(currentProp.basePrice);
        if (mobileBarMeta) mobileBarMeta.textContent = "Select valid dates";
        return false;
      }

      if (dateErrorEl) {
        dateErrorEl.textContent = "";
        dateErrorEl.classList.add("d-none");
      }

      const total = currentProp.basePrice * nights;
      if (nightsSummaryLabel) {
        nightsSummaryLabel.textContent = `Nights × ${nights} (${formatPKR(currentProp.basePrice)} / night)`;
      }
      if (totalPkrEl) totalPkrEl.textContent = formatPKR(total);
      if (mobileBarPrice) mobileBarPrice.textContent = formatPKR(total);
      if (mobileBarMeta) {
        mobileBarMeta.textContent = `${nights} night${nights > 1 ? "s" : ""} · ${guestsVal} guest${guestsVal > 1 ? "s" : ""}`;
      }

      draft = saveDraft({
        propertyId: currentProp.id,
        checkIn: checkInVal,
        checkOut: checkOutVal,
        nights: nights,
        guests: guestsVal
      });
      return true;
    }

    function renderProperty(prop) {
      currentProp = prop;
      document.title = `${prop.name} — EasyLodging`;

      if (propSelect) propSelect.value = prop.id;
      if (propBadge) propBadge.textContent = `${prop.badge} · ${prop.city}`;
      if (propTitle) propTitle.textContent = prop.name;
      if (propLocation) propLocation.textContent = prop.location;
      if (propRating) propRating.textContent = `${prop.rating.toFixed(1)} ★ · ${prop.reviewsCount} verified reviews`;
      if (propTagline) propTagline.textContent = prop.tagline;
      if (propOverview) propOverview.textContent = prop.overview;
      if (checkTimes) {
        checkTimes.textContent = `Check-in ${prop.checkInTime} · Check-out ${prop.checkOutTime}`;
      }

      if (propHighlights) {
        propHighlights.innerHTML = prop.highlights
          .map(
            (item) =>
              `<li class="d-flex align-items-start gap-2 mb-2"><span class="el-teal-dot mt-1" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`
          )
          .join("");
      }

      // Gallery: Banner (index 0) + 3 Thumbnails (indices 1, 2, 3)
      const g0 = prop.gallery[0];
      if (heroImg && g0) {
        heroImg.alt = g0.caption;
        applyImageWithFallback(heroImg, g0.src, prop.name, g0.caption, g0.palette, g0.variant);
      }
      if (counterBadge) counterBadge.textContent = `1 / ${prop.gallery.length}`;

      thumbImgs.forEach((imgEl, idx) => {
        const g = prop.gallery[idx + 1];
        if (!imgEl || !g) return;
        imgEl.alt = g.caption;
        applyImageWithFallback(imgEl, g.src, prop.name, g.caption, g.palette, g.variant);
      });

      // Amenities icon grid
      if (amenitiesGrid) {
        amenitiesGrid.innerHTML = prop.amenities
          .map(
            (a) => `
            <div class="col-6 col-md-4">
              <div class="el-amenity-tile h-100">
                <div class="el-amenity-icon">${getAmenitySvg(a.key)}</div>
                <div>
                  <div class="fw-semibold text-navy small">${escapeHtml(a.label)}</div>
                  <div class="text-muted el-xs">${escapeHtml(a.detail)}</div>
                </div>
              </div>
            </div>`
          )
          .join("");
      }

      if (cardNightlyPrice) cardNightlyPrice.textContent = formatPKR(prop.basePrice);
      updateBookingTotals();
    }

    function switchPropertyByOffset(offset) {
      const idx = props.findIndex((p) => p.id === currentProp.id);
      const nextIdx = (idx + offset + props.length) % props.length;
      const nextProp = props[nextIdx];
      draft = saveDraft({
        propertyId: nextProp.id,
        roomId: nextProp.rooms[0].id
      });
      const url = new URL(window.location.href);
      url.searchParams.set("property", nextProp.id);
      window.history.replaceState({}, "", url.toString());
      renderProperty(nextProp);
    }

    function switchPropertyById(id) {
      const nextProp = getPropertyById(id);
      draft = saveDraft({
        propertyId: nextProp.id,
        roomId: nextProp.rooms[0].id
      });
      const url = new URL(window.location.href);
      url.searchParams.set("property", nextProp.id);
      window.history.replaceState({}, "", url.toString());
      renderProperty(nextProp);
    }

    // Lightbox modal logic
    function renderLightboxSlide() {
      const slide = currentProp.gallery[lightboxIndex];
      if (!slide) return;
      if (lightboxImg) {
        lightboxImg.alt = slide.caption;
        applyImageWithFallback(
          lightboxImg,
          slide.src,
          currentProp.name,
          slide.caption,
          slide.palette,
          slide.variant
        );
      }
      if (lightboxCaption) lightboxCaption.textContent = slide.caption;
      if (lightboxCounter) {
        lightboxCounter.textContent = `${lightboxIndex + 1} / ${currentProp.gallery.length}`;
      }
    }

    function openLightbox(index) {
      lightboxIndex = (index + currentProp.gallery.length) % currentProp.gallery.length;
      renderLightboxSlide();
      if (lightboxModal) {
        lightboxModal.classList.add("is-open");
        lightboxModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("overflow-hidden");
        if (lightboxClose) lightboxClose.focus();
      }
    }

    function closeLightbox() {
      if (lightboxModal) {
        lightboxModal.classList.remove("is-open");
        lightboxModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("overflow-hidden");
      }
    }

    if (heroBtn) heroBtn.addEventListener("click", () => openLightbox(0));
    thumbButtons.forEach((btn, idx) => {
      if (btn) btn.addEventListener("click", () => openLightbox(idx + 1));
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", () => {
        lightboxIndex = (lightboxIndex - 1 + currentProp.gallery.length) % currentProp.gallery.length;
        renderLightboxSlide();
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener("click", () => {
        lightboxIndex = (lightboxIndex + 1) % currentProp.gallery.length;
        renderLightboxSlide();
      });
    }
    if (lightboxModal) {
      lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (!lightboxModal || !lightboxModal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxPrev) lightboxPrev.click();
      if (e.key === "ArrowRight" && lightboxNext) lightboxNext.click();
    });

    // Switcher events
    if (prevPropBtn) prevPropBtn.addEventListener("click", () => switchPropertyByOffset(-1));
    if (nextPropBtn) nextPropBtn.addEventListener("click", () => switchPropertyByOffset(1));
    if (propSelect) {
      propSelect.addEventListener("change", (e) => switchPropertyById(e.target.value));
    }

    // Date & guests change listeners
    if (checkInInput) checkInInput.addEventListener("change", updateBookingTotals);
    if (checkOutInput) checkOutInput.addEventListener("change", updateBookingTotals);
    if (guestsSelect) guestsSelect.addEventListener("change", updateBookingTotals);

    function handleCheckRooms() {
      if (!updateBookingTotals()) {
        if (checkOutInput) checkOutInput.focus();
        return;
      }
      window.location.href = `room-selection.html?property=${encodeURIComponent(currentProp.id)}`;
    }

    if (checkRoomsBtn) checkRoomsBtn.addEventListener("click", handleCheckRooms);
    if (mobileCheckRoomsBtn) mobileCheckRoomsBtn.addEventListener("click", handleCheckRooms);

    syncDatesToInputs();
    renderProperty(currentProp);
  }

  // =========================================================================
  // PAGE 5: ROOM SELECTION & ADD-ONS
  // =========================================================================
  function initRoomSelectionPage() {
    const prop = resolveInitialProperty();
    let draft = readDraft();

    // Ensure valid dates/nights
    const nights = Math.max(1, calculateNights(draft.checkIn, draft.checkOut) || Number(draft.nights) || 2);
    const guests = Number(draft.guests) || 2;

    // Default to matching room on property or first room if switched property
    let selectedRoomId = prop.rooms.some((r) => r.id === draft.roomId) ? draft.roomId : prop.rooms[0].id;
    let selectedAddonIds = Array.isArray(draft.addons) ? [...draft.addons] : [];

    const contextHeading = document.getElementById("elRoomPropertyHeading");
    const contextMeta = document.getElementById("elRoomStayContext");
    const backToPropLink = document.getElementById("elBackToPropertyLink");
    const step1Link = document.getElementById("elStep1Link");
    const roomsListEl = document.getElementById("elRoomsList");
    const addonsListEl = document.getElementById("elAddonsList");
    const roomValidationEl = document.getElementById("elRoomSelectionError");

    // Desktop right sticky card
    const sumHotelEl = document.getElementById("elSummaryHotel");
    const sumRoomEl = document.getElementById("elSummaryRoom");
    const sumAddonsEl = document.getElementById("elSummaryAddons");
    const sumNightsEl = document.getElementById("elSummaryNights");
    const sumTotalEl = document.getElementById("elSummaryTotalPkr");
    const continueBtn = document.getElementById("elContinueToCheckoutBtn");

    // Mobile pinned bottom bar
    const mobBarRoomEl = document.getElementById("elMobileRoomSummary");
    const mobBarTotalEl = document.getElementById("elMobileTotalPkr");
    const mobContinueBtn = document.getElementById("elMobileContinueBtn");

    if (contextHeading) contextHeading.textContent = prop.name;
    if (contextMeta) {
      contextMeta.textContent = `${prop.city} · ${formatShortDate(draft.checkIn)} – ${formatShortDate(
        draft.checkOut
      )} (${nights} night${nights > 1 ? "s" : ""}) · ${guests} guest${guests > 1 ? "s" : ""}`;
    }
    const propHref = `property-details.html?property=${encodeURIComponent(prop.id)}`;
    if (backToPropLink) backToPropLink.href = propHref;
    if (step1Link) step1Link.href = propHref;

    function getSelectedRoom() {
      return prop.rooms.find((r) => r.id === selectedRoomId) || null;
    }

    function getSelectedAddons() {
      return ADDONS_CATALOG.filter((a) => selectedAddonIds.includes(a.id));
    }

    function persistCurrentSelection() {
      const room = getSelectedRoom();
      const addons = getSelectedAddons();
      const roomSubtotal = room ? room.price * nights : 0;
      const addonsSubtotal = addons.reduce((acc, a) => acc + a.price, 0);
      const totalPkr = roomSubtotal + addonsSubtotal;

      draft = saveDraft({
        propertyId: prop.id,
        nights: nights,
        guests: guests,
        roomId: room ? room.id : "",
        roomCategory: room ? room.category : "",
        roomName: room ? room.name : "",
        roomRate: room ? room.price : 0,
        addons: addons.map((a) => a.id),
        totalPkr: totalPkr
      });
      return { room, addons, roomSubtotal, addonsSubtotal, totalPkr };
    }

    function renderSummary() {
      const { room, addons, roomSubtotal, totalPkr } = persistCurrentSelection();

      if (sumHotelEl) sumHotelEl.textContent = prop.name;
      if (sumRoomEl) {
        sumRoomEl.textContent = room
          ? `${room.name} (${formatPKR(room.price)}/night)`
          : "No room selected";
      }
      if (sumAddonsEl) {
        if (addons.length === 0) {
          sumAddonsEl.innerHTML = '<span class="text-muted">None selected</span>';
        } else {
          sumAddonsEl.innerHTML = addons
            .map(
              (a) =>
                `<div class="d-flex justify-content-between small"><span>${escapeHtml(
                  a.label
                )}</span><span class="fw-semibold">+ ${formatPKR(a.price)}</span></div>`
            )
            .join("");
        }
      }
      if (sumNightsEl) {
        sumNightsEl.textContent = room
          ? `Nights × ${nights} (${formatPKR(roomSubtotal)})`
          : `Nights × ${nights}`;
      }
      if (sumTotalEl) sumTotalEl.textContent = formatPKR(totalPkr);

      if (mobBarRoomEl) {
        mobBarRoomEl.textContent = room
          ? `${room.category} · ${nights} night${nights > 1 ? "s" : ""}${
              addons.length ? ` + ${addons.length} add-on${addons.length > 1 ? "s" : ""}` : ""
            }`
          : "Select a room category";
      }
      if (mobBarTotalEl) mobBarTotalEl.textContent = formatPKR(totalPkr);
    }

    function renderRooms() {
      if (!roomsListEl) return;
      roomsListEl.innerHTML = prop.rooms
        .map((room, idx) => {
          const isActive = room.id === selectedRoomId;
          return `
            <article class="el-room-card ${isActive ? "is-selected" : ""}" data-room-id="${escapeHtml(room.id)}">
              <div class="row g-0 align-items-stretch">
                <div class="col-sm-4">
                  <div class="el-room-thumb-wrap h-100">
                    <img id="elRoomImg_${idx}" class="el-room-thumb" alt="${escapeHtml(room.name)}" />
                    <span class="el-room-cat-badge">${escapeHtml(room.category)}</span>
                  </div>
                </div>
                <div class="col-sm-8">
                  <div class="p-3 p-md-4 d-flex flex-column justify-content-between h-100">
                    <div>
                      <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-1">
                        <h2 class="h5 el-serif fw-bold mb-0 text-navy">${escapeHtml(room.name)}</h2>
                        <span class="badge el-sleeps-badge">Sleeps ${room.sleeps}</span>
                      </div>
                      <p class="small text-muted mb-2">${escapeHtml(room.bed)} · ${escapeHtml(room.size)}</p>
                      <p class="small text-secondary mb-3">${escapeHtml(room.perks)}</p>
                    </div>
                    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
                      <div>
                        <span class="fs-5 fw-bold text-navy">${formatPKR(room.price)}</span>
                        <span class="small text-muted"> / night</span>
                      </div>
                      <button
                        type="button"
                        class="btn ${isActive ? "el-btn-teal" : "el-btn-outline-navy"} el-select-room-btn"
                        data-select-room="${escapeHtml(room.id)}"
                        aria-pressed="${isActive ? "true" : "false"}"
                      >
                        ${isActive ? "✓ Selected" : "Select Room"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      prop.rooms.forEach((room, idx) => {
        const imgEl = document.getElementById(`elRoomImg_${idx}`);
        const gallerySample = prop.gallery[idx % prop.gallery.length];
        applyImageWithFallback(
          imgEl,
          room.image,
          room.name,
          `${prop.name} · ${room.bed}`,
          gallerySample ? gallerySample.palette : ["#0F172A", "#0D9488", "#D97706"],
          "room"
        );
      });

      roomsListEl.querySelectorAll("[data-select-room]").forEach((btn) => {
        btn.addEventListener("click", function () {
          const clickedId = btn.getAttribute("data-select-room");
          // Toggle button behavior: clicking active room deselects; clicking another switches active room
          selectedRoomId = selectedRoomId === clickedId ? "" : clickedId;
          if (roomValidationEl) {
            roomValidationEl.classList.add("d-none");
            roomValidationEl.textContent = "";
          }
          renderRooms();
          renderSummary();
        });
      });
    }

    function renderAddons() {
      if (!addonsListEl) return;
      addonsListEl.innerHTML = ADDONS_CATALOG.map((addon) => {
        const checked = selectedAddonIds.includes(addon.id);
        return `
          <label class="el-addon-row ${checked ? "is-checked" : ""}" for="addon_${escapeHtml(addon.id)}">
            <div class="d-flex align-items-start gap-3">
              <input
                class="form-check-input mt-1 el-addon-checkbox"
                type="checkbox"
                id="addon_${escapeHtml(addon.id)}"
                value="${escapeHtml(addon.id)}"
                ${checked ? "checked" : ""}
              />
              <div>
                <div class="fw-semibold text-navy">
                  ${escapeHtml(addon.label)}
                  <span class="text-teal ms-1">+ ${formatPKR(addon.price)}</span>
                </div>
                <div class="small text-muted">${escapeHtml(addon.description)}</div>
              </div>
            </div>
          </label>
        `;
      }).join("");

      addonsListEl.querySelectorAll(".el-addon-checkbox").forEach((cb) => {
        cb.addEventListener("change", function () {
          const id = cb.value;
          if (cb.checked) {
            if (!selectedAddonIds.includes(id)) selectedAddonIds.push(id);
          } else {
            selectedAddonIds = selectedAddonIds.filter((item) => item !== id);
          }
          renderAddons();
          renderSummary();
        });
      });
    }

    function handleContinue() {
      if (!getSelectedRoom()) {
        if (roomValidationEl) {
          roomValidationEl.textContent = "Please select a room category above before continuing to checkout.";
          roomValidationEl.classList.remove("d-none");
          roomValidationEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }
      persistCurrentSelection();
      window.location.href = `booking-checkout.html?property=${encodeURIComponent(prop.id)}`;
    }

    if (continueBtn) continueBtn.addEventListener("click", handleContinue);
    if (mobContinueBtn) mobContinueBtn.addEventListener("click", handleContinue);

    renderRooms();
    renderAddons();
    renderSummary();
  }

  // =========================================================================
  // PAGE 6: CHECKOUT & PAYMENT
  // =========================================================================
  function initCheckoutPage() {
    const prop = resolveInitialProperty();
    let draft = readDraft();

    const nights = Math.max(1, calculateNights(draft.checkIn, draft.checkOut) || Number(draft.nights) || 2);
    const guests = Number(draft.guests) || 2;
    const room = prop.rooms.find((r) => r.id === draft.roomId) || prop.rooms[0];
    const selectedAddonIds = Array.isArray(draft.addons) ? draft.addons : [];
    const addons = ADDONS_CATALOG.filter((a) => selectedAddonIds.includes(a.id));
    const roomSubtotal = room.price * nights;
    const addonsSubtotal = addons.reduce((sum, a) => sum + a.price, 0);
    const totalPkr = roomSubtotal + addonsSubtotal;

    // Elements
    const step1Link = document.getElementById("elCheckoutStep1Link");
    const step2Link = document.getElementById("elCheckoutStep2Link");
    const checkoutForm = document.getElementById("elCheckoutForm");

    const fullNameInput = document.getElementById("elGuestName");
    const emailInput = document.getElementById("elGuestEmail");
    const phoneInput = document.getElementById("elGuestPhone");
    const requestsInput = document.getElementById("elSpecialRequests");
    const policyCheckbox = document.getElementById("elPolicyCheckbox");

    const nameError = document.getElementById("elGuestNameError");
    const emailError = document.getElementById("elGuestEmailError");
    const phoneError = document.getElementById("elGuestPhoneError");
    const policyError = document.getElementById("elPolicyError");

    const paymentRadios = document.querySelectorAll('input[name="elPaymentMethod"]');
    const payPropertyBox = document.getElementById("elPayAtPropertyDetails");
    const cardTransferBox = document.getElementById("elCardTransferDetails");

    // Right Booking Summary card
    const sumHotelEl = document.getElementById("elCheckoutHotel");
    const sumRoomDatesEl = document.getElementById("elCheckoutRoomDates");
    const sumAddonsEl = document.getElementById("elCheckoutAddons");
    const sumTotalEl = document.getElementById("elCheckoutTotalPkr");
    const sumPaymentEl = document.getElementById("elCheckoutPaymentMode");

    // Mobile bottom bar
    const mobCheckoutTotalEl = document.getElementById("elMobileCheckoutTotal");
    const mobConfirmBtn = document.getElementById("elMobileConfirmBtn");

    // Toast & inline confirmed banner
    const toastEl = document.getElementById("elConfirmToast");
    const toastMsgEl = document.getElementById("elConfirmToastMsg");
    const toastLinkEl = document.getElementById("elConfirmToastLink");
    const confirmedPanel = document.getElementById("elConfirmedBanner");
    const confirmedRefEl = document.getElementById("elConfirmedRef");
    const confirmedEmailEl = document.getElementById("elConfirmedEmail");
    const confirmedLinkEl = document.getElementById("elConfirmedLink");

    if (step1Link) step1Link.href = `property-details.html?property=${encodeURIComponent(prop.id)}`;
    if (step2Link) step2Link.href = `room-selection.html?property=${encodeURIComponent(prop.id)}`;

    function getSelectedPaymentMethod() {
      const checked = document.querySelector('input[name="elPaymentMethod"]:checked');
      return checked ? checked.value : "Pay at Property";
    }

    function renderCheckoutSummary() {
      const paymentMethod = getSelectedPaymentMethod();
      if (sumHotelEl) sumHotelEl.textContent = `${prop.name} · ${prop.city}`;
      if (sumRoomDatesEl) {
        sumRoomDatesEl.textContent = `${room.name} · ${formatShortDate(draft.checkIn)} – ${formatShortDate(
          draft.checkOut
        )} (${nights} night${nights > 1 ? "s" : ""}) · ${guests} guest${guests > 1 ? "s" : ""}`;
      }
      if (sumAddonsEl) {
        if (addons.length === 0) {
          sumAddonsEl.innerHTML = '<span class="text-muted">None</span>';
        } else {
          sumAddonsEl.innerHTML = addons
            .map(
              (a) =>
                `<div class="d-flex justify-content-between small"><span>${escapeHtml(
                  a.label
                )}</span><span class="fw-semibold">${formatPKR(a.price)}</span></div>`
            )
            .join("");
        }
      }
      if (sumTotalEl) sumTotalEl.textContent = formatPKR(totalPkr);
      if (mobCheckoutTotalEl) mobCheckoutTotalEl.textContent = formatPKR(totalPkr);
      if (sumPaymentEl) sumPaymentEl.textContent = paymentMethod;

      if (payPropertyBox && cardTransferBox) {
        if (paymentMethod === "Card / Transfer") {
          cardTransferBox.classList.remove("d-none");
          payPropertyBox.classList.add("d-none");
        } else {
          payPropertyBox.classList.remove("d-none");
          cardTransferBox.classList.add("d-none");
        }
      }

      saveDraft({ paymentMethod });
    }

    // Restore saved payment selection if any
    if (draft.paymentMethod) {
      paymentRadios.forEach((r) => {
        if (r.value === draft.paymentMethod) r.checked = true;
      });
    }

    paymentRadios.forEach((radio) => {
      radio.addEventListener("change", renderCheckoutSummary);
    });

    // Inline validation helpers
    function setFieldError(inputEl, errorEl, message) {
      if (inputEl) {
        if (message) {
          inputEl.classList.add("is-invalid");
          inputEl.setAttribute("aria-invalid", "true");
        } else {
          inputEl.classList.remove("is-invalid");
          inputEl.setAttribute("aria-invalid", "false");
        }
      }
      if (errorEl) {
        errorEl.textContent = message || "";
        errorEl.classList.toggle("d-none", !message);
      }
    }

    function validateName() {
      const val = fullNameInput ? fullNameInput.value.trim() : "";
      if (val.length < 3 || !/^[A-Za-z\s.'-]+$/.test(val)) {
        setFieldError(fullNameInput, nameError, "Please enter your full name (at least 3 letters).");
        return false;
      }
      setFieldError(fullNameInput, nameError, "");
      return true;
    }

    function validateEmail() {
      const val = emailInput ? emailInput.value.trim() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address (e.g. ayesha@example.pk).");
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    function validatePhone() {
      const val = phoneInput ? phoneInput.value.trim() : "";
      const digits = val.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        setFieldError(phoneInput, phoneError, "Please enter a valid phone number (e.g. +92 300 1234567).");
        return false;
      }
      setFieldError(phoneInput, phoneError, "");
      return true;
    }

    function validatePolicy() {
      const ok = !!(policyCheckbox && policyCheckbox.checked);
      if (!ok) {
        setFieldError(policyCheckbox, policyError, "You must accept the cancellation policy to confirm.");
        return false;
      }
      setFieldError(policyCheckbox, policyError, "");
      return true;
    }

    if (fullNameInput) fullNameInput.addEventListener("blur", validateName);
    if (emailInput) emailInput.addEventListener("blur", validateEmail);
    if (phoneInput) phoneInput.addEventListener("blur", validatePhone);
    if (policyCheckbox) policyCheckbox.addEventListener("change", validatePolicy);

    function submitReservation() {
      const validName = validateName();
      const validEmail = validateEmail();
      const validPhone = validatePhone();
      const validPolicy = validatePolicy();

      if (!validName || !validEmail || !validPhone || !validPolicy) {
        const firstInvalid = document.querySelector(".is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      const refCode = "EL-" + Math.floor(10000 + Math.random() * 90000);
      const guestEmail = emailInput.value.trim();
      const bookingRecord = {
        ref: refCode,
        status: "Confirmed",
        createdAt: new Date().toISOString(),
        propertyId: prop.id,
        propertyName: prop.name,
        city: prop.city,
        location: prop.location,
        roomId: room.id,
        roomCategory: room.category,
        roomName: room.name,
        roomRate: room.price,
        checkIn: draft.checkIn,
        checkOut: draft.checkOut,
        nights: nights,
        guests: guests,
        addons: addons.map((a) => ({ id: a.id, label: a.label, price: a.price })),
        totalPkr: totalPkr,
        paymentMethod: getSelectedPaymentMethod(),
        guest: {
          fullName: fullNameInput.value.trim(),
          email: guestEmail,
          phone: phoneInput.value.trim(),
          specialRequests: requestsInput ? requestsInput.value.trim() : ""
        }
      };

      try {
        localStorage.setItem(STORAGE_CONFIRMED_KEY, JSON.stringify(bookingRecord));
        const existingList = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS_LIST_KEY) || "[]");
        const updatedList = Array.isArray(existingList) ? [bookingRecord, ...existingList] : [bookingRecord];
        localStorage.setItem(STORAGE_BOOKINGS_LIST_KEY, JSON.stringify(updatedList));
      } catch (_) {
        // Ignore storage quota errors
      }

      const confirmationHref = `booking-confirmation.html?ref=${encodeURIComponent(refCode)}`;

      if (toastMsgEl) {
        toastMsgEl.textContent = `✓ Reservation confirmed — Confirmation sent to email (${guestEmail}) · Ref ${refCode}`;
      }
      if (toastLinkEl) {
        toastLinkEl.href = confirmationHref;
      }
      if (toastEl) {
        toastEl.classList.add("is-visible");
      }

      if (confirmedPanel) {
        if (confirmedRefEl) confirmedRefEl.textContent = refCode;
        if (confirmedEmailEl) confirmedEmailEl.textContent = guestEmail;
        if (confirmedLinkEl) confirmedLinkEl.href = confirmationHref;
        confirmedPanel.classList.remove("d-none");
        confirmedPanel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (checkoutForm) {
      checkoutForm.addEventListener("submit", function (e) {
        e.preventDefault();
        submitReservation();
      });
    }
    if (mobConfirmBtn) {
      mobConfirmBtn.addEventListener("click", function () {
        submitReservation();
      });
    }

    renderCheckoutSummary();
  }

  // =========================================================================
  // BOOTSTRAP INITIALIZER
  // =========================================================================
  document.addEventListener("DOMContentLoaded", function () {
    const pageType = document.body.getAttribute("data-page");
    if (pageType === "property-details") initPropertyDetailsPage();
    if (pageType === "room-selection") initRoomSelectionPage();
    if (pageType === "booking-checkout") initCheckoutPage();
  });

  // Expose minimal namespace for external scripts if needed
  window.EasyLodgingBooking = {
    getPropertiesList,
    getPropertyById,
    formatPKR,
    ADDONS_CATALOG
  };
})();
```
