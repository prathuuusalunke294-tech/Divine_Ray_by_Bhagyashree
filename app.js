/* =====================================================================
   DIVINE RAY BY BHAGYASHREE — ENTERPRISE MULTIPAGE CORE ENGINE v2.0
   Live Cloud Sync + Myntra-Style Product Pages + Swipe Gallery + Reviews + PDFs
===================================================================== */
const API_CONFIG = {
  USE_BACKEND: true,
  BASE_URL: "https://divineray.pythonanywhere.com/api",
  INTERNAL_MAX_PRICE: 5000,
  WHATSAPP_NUMBER: "917977990075"
};

const isCloudConfigured = () => API_CONFIG.USE_BACKEND && !API_CONFIG.BASE_URL.includes("YOUR_USERNAME");

/* =====================================================================
   FIREBASE PHONE AUTH CONFIG (ONE-TIME MOBILE OTP ON SIGNUP)
   Paste your Firebase Web App config from Firebase Console -> Project Settings
===================================================================== */
const FIREBASE_CONFIG = {
  ENABLED: true,
  apiKey: "AIzaSyCJYNKXBTBg6tAtCBJS0nUHjixBg_ZJvQg",
  authDomain: "divine-ray-by-bhagyashree.firebaseapp.com",
  projectId: "divine-ray-by-bhagyashree",
  storageBucket: "divine-ray-by-bhagyashree.firebasestorage.app",
  messagingSenderId: "116940873092",
  appId: "1:116940873092:web:29070289a7baa2763f91d1"
};

const isFirebaseConfigured = () =>
  Boolean(
    FIREBASE_CONFIG.ENABLED &&
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.includes("YOUR_") &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.projectId.includes("YOUR_")
  );

function normalizeIndianPhone(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : "";
}

const DEFAULT_PRODUCTS = [
  { id: "DR-SAR-01", name: "Mul Cotton Saree", category: "Handloom & Prints", price: 1450, color: "Ivory Cream & Soft Gold Zari", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: true, img: "", gallery: [], palette: ["#6D4C3D", "#D9C3A3", "#2A1B14"], desc: "Feather-light, breathable handspun mulmul cotton drape finished with a delicate zari border—effortless grace for warm Indian days." },
  { id: "DR-SAR-02", name: "Super Net Saree", category: "Contemporary Drapes", price: 1850, color: "Blush Rose & Champagne", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#6B2D3E", "#C98A99", "#240D15"], desc: "Graceful airy super net drape featuring subtle shimmer motifs and crisp scalloped edging for receptions and evening gatherings." },
  { id: "DR-SAR-03", name: "Patola Silk", category: "Heritage Silks", price: 4650, color: "Royal Garnet & Mustard Gold", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "Limited Pieces", featured: true, img: "", gallery: [], palette: ["#6A1D30", "#D4AF5A", "#1E4D40"], desc: "Iconic Patola-inspired geometric silk weave in jewel hues with a richly woven pallu—a standout celebratory heirloom drape." },
  { id: "DR-SAR-04", name: "Katan Silk", category: "Heritage Silks", price: 4450, color: "Deep Emerald & Antique Gold", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#153B34", "#D4AF5A", "#0D2420"], desc: "Lustrous twisted-yarn Katan silk boasting intricate floral butis and a regal Banarasi-inspired zari border." },
  { id: "DR-SAR-05", name: "Mashru Silk", category: "Heritage Silks", price: 3950, color: "Saffron Plum & Satin Sheen", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#5E2341", "#D49B4B", "#2A0F1D"], desc: "Traditional satin-faced Mashru weave offering liquid silk gleam outside and soft breathable cotton comfort within." },
  { id: "DR-SAR-06", name: "Maheshwari", category: "Handloom & Prints", price: 3250, color: "Peacock Teal & Temple Zari", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: true, img: "", gallery: [], palette: ["#1A4B5C", "#D4AF37", "#0E2933"], desc: "Timeless Narmada-inspired Maheshwari weave crafted with reversible geometric borders and understated royal sheen." },
  { id: "DR-SAR-07", name: "Bagru Printed", category: "Handloom & Prints", price: 1950, color: "Indigo & Madder Earth", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#24344D", "#C76B4E", "#121B29"], desc: "Authentic Rajasthan Bagru block-printed weave crafted in earthy natural tones with rhythmic botanical motifs." },
  { id: "DR-SAR-08", name: "Chiffon", category: "Contemporary Drapes", price: 1650, color: "Midnight Wine & Silver Dust", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#4A1A2E", "#A65A76", "#1D0912"], desc: "Fluid, weightless chiffon that drapes like silk mist—tailored for effortless poise from daytime luncheons to soirées." },
  { id: "DR-SAR-09", name: "Georgette", category: "Contemporary Drapes", price: 2150, color: "Champagne Mauve & Fine Zari", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#523247", "#C6939D", "#23141F"], desc: "Textured flowy georgette drape with crisp pleats, flattering silhouette, and luminous festive border detailing." },
  { id: "DR-SAR-10", name: "Bandhani Printed Saree", category: "Handloom & Prints", price: 2450, color: "Sindoor Crimson & Gold Dots", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#8B1E24", "#E2B14C", "#3D0A0F"], desc: "Vibrant festive Bandhani print studded with traditional dot motifs and contrast golden edging." },
  { id: "DR-SAR-11", name: "Paithani", category: "Heritage Silks", price: 4950, color: "Maharashtrian Magenta & Peacock Gold", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "Limited Pieces", featured: true, img: "", gallery: [], palette: ["#7A163F", "#E3C16F", "#1B5647"], desc: "Pride of Maharashtra—luminous Paithani specialty drape graced with signature peacock-motif pallu and oblique square borders." },
  { id: "DR-SAR-12", name: "Tussar", category: "Heritage Silks", price: 4200, color: "Raw Honey Gold & Temple Rust", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", gallery: [], palette: ["#8F6836", "#DFC08A", "#3B2416"], desc: "Richly textured Tussar silk featuring organic raw-gold slub lustre and artisanal hand-inspired borders for dignified elegance." }
];

const STORAGE_KEYS = {
  PRODUCTS: "dr_v3_products",
  ORDERS: "dr_v3_orders",
  CUSTOMERS: "dr_v3_customers",
  BOOKINGS: "dr_v3_bookings",
  REVIEWS: "dr_v3_reviews",
  CART: "dr_v3_cart",
  WISHLIST: "dr_v3_wishlist",
  USER: "dr_v3_active_user",
  ADMIN: "dr_v3_admin_session",
  ADMIN_TOKEN: "dr_v3_admin_token",
  A11Y: "dr_v3_a11y"
};

const loadLS = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } };
const saveLS = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); return true; }
  catch { showToast("Device storage limit reached! Use Cloud Sync or direct media URLs."); return false; }
};

function normalizeProducts(list) {
  return (list || []).map(p => ({
    ...p,
    gallery: Array.isArray(p.gallery) ? p.gallery.filter(Boolean) : []
  }));
}

/* Per-Account Scoped Cart & Wishlist Keys (Never Shared Across Users) */
function userBagScopeKey(user = null) {
  const email = (user?.email || "").trim().toLowerCase();
  return email ? email : "guest";
}
function getScopedCartKey(user = null) {
  return `${STORAGE_KEYS.CART}_${userBagScopeKey(user)}`;
}
function getScopedWishlistKey(user = null) {
  return `${STORAGE_KEYS.WISHLIST}_${userBagScopeKey(user)}`;
}
// Clean up legacy unscoped keys so old shared carts cannot bleed across accounts
try {
  localStorage.removeItem(STORAGE_KEYS.CART);
  localStorage.removeItem(STORAGE_KEYS.WISHLIST);
} catch {}

// Purge legacy placeholder demo account/orders from browser storage on upgrade
const _rawUser = loadLS(STORAGE_KEYS.USER, null);
const _initialUser = (_rawUser && String(_rawUser.email || "").toLowerCase() === "ananya.demo@example.com") ? null : _rawUser;
if (!_initialUser && _rawUser) saveLS(STORAGE_KEYS.USER, null);
const _cleanInitialOrders = (loadLS(STORAGE_KEYS.ORDERS, []) || []).filter(o => !(o.id === "DR-1042" && o.customerEmail === "ananya.demo@example.com"));
const _cleanInitialCustomers = (loadLS(STORAGE_KEYS.CUSTOMERS, []) || []).filter(c => String(c.email || "").toLowerCase() !== "ananya.demo@example.com");

let state = {
  products: normalizeProducts(loadLS(STORAGE_KEYS.PRODUCTS, null) || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS))),
  orders: _cleanInitialOrders,
  customers: _cleanInitialCustomers,
  bookings: loadLS(STORAGE_KEYS.BOOKINGS, []),
  reviews: loadLS(STORAGE_KEYS.REVIEWS, []),
  activeUser: _initialUser,
  cart: loadLS(getScopedCartKey(_initialUser), []),
  wishlist: loadLS(getScopedWishlistKey(_initialUser), []),
  isAdmin: loadLS(STORAGE_KEYS.ADMIN, false),
  adminToken: loadLS(STORAGE_KEYS.ADMIN_TOKEN, ""),
  a11y: loadLS(STORAGE_KEYS.A11Y, { scale: 1, highContrast: false, readableFont: false, reducedMotion: false }),
  cloudOnline: false,
  activeCategory: "All",
  maxPriceFilter: 5000,
  couponApplied: false,
  cartAuthPromptOpen: false,
  cartAuthMode: "login",
  currentPage: document.body.dataset.page || "home",
  currentPdpId: null,
  currentPdpReviews: [],
  editorGallery: []
};

function mergeCartItems(baseCart = [], extraCart = []) {
  const map = new Map();
  [...baseCart, ...extraCart].forEach(item => {
    if (!item?.id) return;
    const prev = map.get(item.id);
    if (prev) prev.qty = Number(prev.qty || 1) + Number(item.qty || 1);
    else map.set(item.id, { ...item, qty: Number(item.qty || 1) });
  });
  return Array.from(map.values());
}

function mergeWishlistIds(baseList = [], extraList = []) {
  return Array.from(new Set([...(baseList || []), ...(extraList || [])].filter(Boolean)));
}

function persistUserBag(syncCloud = true) {
  saveLS(getScopedCartKey(state.activeUser), state.cart);
  saveLS(getScopedWishlistKey(state.activeUser), state.wishlist);
  if (syncCloud && state.activeUser?.email) {
    apiRequest("/customers/bag", "PUT", {
      email: state.activeUser.email,
      cart: state.cart,
      wishlist: state.wishlist
    });
  }
}

async function activateCustomerBagOnSignIn(user, cloudCart = null, cloudWish = null) {
  const guestCart = loadLS(getScopedCartKey(null), []);
  const guestWish = loadLS(getScopedWishlistKey(null), []);
  const localAccountCart = loadLS(getScopedCartKey(user), []);
  const localAccountWish = loadLS(getScopedWishlistKey(user), []);

  let accountCart = Array.isArray(cloudCart) ? cloudCart : localAccountCart;
  let accountWish = Array.isArray(cloudWish) ? cloudWish : localAccountWish;

  if (!Array.isArray(cloudCart) && user?.email) {
    const bagRes = await apiRequest(`/customers/bag?email=${encodeURIComponent(user.email)}`, "GET");
    if (bagRes && !bagRes._error) {
      if (Array.isArray(bagRes.cart)) accountCart = bagRes.cart;
      if (Array.isArray(bagRes.wishlist)) accountWish = bagRes.wishlist;
    }
  }

  // Merge any items added as guest right before signing in, then clear temporary guest bag
  state.cart = mergeCartItems(accountCart, guestCart);
  state.wishlist = mergeWishlistIds(accountWish, guestWish);
  saveLS(getScopedCartKey(null), []);
  saveLS(getScopedWishlistKey(null), []);
  persistUserBag(true);
  updateHeaderBadges();
}

function syncWishlistButtonsInDOM() {
  const wishSet = new Set(state.wishlist || []);
  document.querySelectorAll("[data-wish-id]").forEach(btn => {
    const pid = btn.getAttribute("data-wish-id");
    const active = wishSet.has(pid);
    btn.classList.toggle("active", active);
    if (btn.dataset.wishMode === "label") {
      btn.textContent = active ? "♥ Saved in Wishlist" : "♡ Save to Wishlist";
    } else {
      btn.textContent = active ? "♥" : "♡";
    }
  });
}

async function syncLoggedInCustomerBag() {
  if (!state.activeUser?.email) return;
  const res = await apiRequest(`/customers/bag?email=${encodeURIComponent(state.activeUser.email)}`, "GET");
  if (res && !res._error && Array.isArray(res.cart)) {
    state.cart = res.cart;
    state.wishlist = Array.isArray(res.wishlist) ? res.wishlist : state.wishlist;
    saveLS(getScopedCartKey(state.activeUser), state.cart);
    saveLS(getScopedWishlistKey(state.activeUser), state.wishlist);
    updateHeaderBadges();
    syncWishlistButtonsInDOM();
    if (state.currentPage === "account") renderAccountView();
  }
}
saveLS(STORAGE_KEYS.PRODUCTS, state.products);

function escapeHTML(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getProductMediaList(prod) {
  const list = [];
  const main = (prod?.img || "").trim();
  if (main) list.push(main);
  if (Array.isArray(prod?.gallery)) {
    prod.gallery.forEach(item => {
      const clean = String(item || "").trim();
      if (clean && !list.includes(clean)) list.push(clean);
    });
  }
  return list;
}

function productUrl(id) {
  return `product.html?id=${encodeURIComponent(id)}`;
}

/* =====================================================================
   SHARED CHROME INJECTION (HEADER, FOOTER, DRAWERS, MODALS, CTAs)
===================================================================== */
function getCustomerFirstName(user = state.activeUser) {
  const full = (user?.name || "").trim();
  if (!full) return "";
  return full.split(/\s+/)[0];
}

function renderSiteHeader() {
  const headerSlot = document.getElementById("siteHeader");
  if (!headerSlot) return;

  const page = state.currentPage;
  const isAdminPage = page === "admin";
  const user = state.activeUser;
  const firstName = getCustomerFirstName(user);
  const initials = (user?.name || "G").trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const customerNavItems = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "shop", href: "shop.html", label: "Collection" },
    { id: "services", href: "services.html", label: "Services" },
    { id: "about", href: "about.html", label: "About" },
    { id: "contact", href: "contact.html", label: "Contact" }
  ];

  // Top bar right-hand CTA beside Instagram (Customer-first: Sign In / Create Account or Hello Name)
  const topBarRightCta = isAdminPage
    ? `<a class="top-bar-auth" href="index.html">View Storefront ↗</a>`
    : (user
        ? `<a class="top-bar-auth" href="account.html">✦ Hello ${escapeHTML(firstName)}</a>`
        : `<a class="top-bar-auth" href="account.html#register">Sign In / Create Account</a>`);

  // Desktop nav account item + sign out
  const desktopAccountHtml = user
    ? `<a class="nav-link ${page === "account" ? "active" : ""}" href="account.html">Hello ${escapeHTML(firstName)}</a>
       <button type="button" class="nav-signout-btn" onclick="logoutCustomer()">Sign Out</button>`
    : `<a class="nav-link ${page === "account" ? "active" : ""}" href="account.html">Sign In</a>`;

  // Mobile menu top account card (personalized greeting + Sign Out OR Sign In / Create Account)
  const mobileAccountHeader = user
    ? `<div class="mobile-user-card">
         <a class="mobile-user-info" href="account.html">
           <span class="mobile-user-avatar">${escapeHTML(initials)}</span>
           <div style="min-width:0;">
             <div class="mobile-user-greeting">Hello ${escapeHTML(firstName)}</div>
             <span class="mobile-user-sub">My Account & Orders →</span>
           </div>
         </a>
         <button type="button" class="btn btn-ghost btn-sm" style="padding:0.42rem 0.85rem; flex-shrink:0;" onclick="logoutCustomer()">Sign Out</button>
       </div>`
    : `<div class="mobile-auth-cta">
         <a class="btn btn-outline btn-sm" href="account.html">Sign In</a>
         <a class="btn btn-gold btn-sm" href="account.html#register">Create Account</a>
       </div>`;

  headerSlot.innerHTML = `
    <div class="top-bar">
      <div>Jawahar Nagar Square, Akola • Luxury Women's Boutique</div>
      <div class="top-bar-center">${isAdminPage ? "✦ Executive Admin Workspace ✦" : "✦ Strict Policy: No Return, No Exchange ✦"}</div>
      <div class="top-bar-links">
        <a href="tel:+917977990075">📞 7977990075</a>
        <a href="https://www.instagram.com/divineray_by_bhagyashree" target="_blank" rel="noopener">Instagram ↗</a>
        ${topBarRightCta}
      </div>
    </div>
    <header>
      <div class="nav-wrap">
        <a class="brand" href="index.html" aria-label="Divine Ray Home">
          <div class="brand-monogram">
            <img src="logo.png" alt="Divine Ray Logo" />
          </div>
          <div class="brand-text">
            <span class="brand-title">DIVINE RAY</span>
            <span class="brand-sub">${isAdminPage ? "Admin Desk" : "by Bhagyashree"}</span>
          </div>
        </a>

        <nav class="nav-links" aria-label="Main Navigation">
          ${customerNavItems.map(n => `<a class="nav-link ${(page === n.id || (page === "product" && n.id === "shop")) ? "active" : ""}" href="${n.href}">${n.label}</a>`).join("")}
          ${desktopAccountHtml}
          ${isAdminPage ? `<a class="nav-link active" href="admin.html">Admin Desk</a>` : ""}
        </nav>

        <div class="nav-actions">
          <button class="icon-btn" onclick="openA11yModal()" title="Accessibility Tools" aria-label="Accessibility Tools">♿</button>
          <a class="icon-btn" href="account.html#wishlist" title="Wishlist" aria-label="Wishlist">♡ <span class="badge" id="wishCount">0</span></a>
          <button class="icon-btn" onclick="openCart()" title="Shopping Bag" aria-label="Shopping Bag">🛍 <span class="badge" id="cartCount">0</span></button>
          <button class="icon-btn mobile-menu-btn" onclick="toggleMobileMenu()" aria-label="Toggle Menu">☰</button>
        </div>
      </div>

      <div class="mobile-nav" id="mobileNav">
        ${mobileAccountHeader}
        ${customerNavItems.map(n => `<a class="nav-link ${(page === n.id || (page === "product" && n.id === "shop")) ? "active" : ""}" href="${n.href}">${n.label}</a>`).join("")}
        ${user ? `<a class="nav-link ${page === "account" ? "active" : ""}" href="account.html">My Account & Orders</a>` : ""}
        <div class="mobile-staff-divider">
          <span class="mobile-staff-label">Boutique Staff Only</span>
          <a class="mobile-staff-link ${isAdminPage ? "active" : ""}" href="admin.html">🔒 Admin Desk</a>
        </div>
      </div>
    </header>
  `;
  updateHeaderBadges();
}

function injectGlobalShell() {
  const page = state.currentPage;
  const isAdminPage = page === "admin";

  if (!document.querySelector(".ambient-stage")) {
    document.body.insertAdjacentHTML("afterbegin", `
      <div class="ambient-stage" aria-hidden="true"></div>
      <div class="ambient-grid" aria-hidden="true"></div>
      <div class="orb orb-1" aria-hidden="true"></div>
      <div class="orb orb-2" aria-hidden="true"></div>
    `);
  }

  renderSiteHeader();

  const footerSlot = document.getElementById("siteFooter");
  if (footerSlot) {
    footerSlot.innerHTML = `
      <footer>
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-title" style="font-size:1.8rem;">DIVINE RAY</div>
              <div style="color:var(--gold); font-size:0.74rem; letter-spacing:0.22em; text-transform:uppercase; margin-bottom:0.8rem;">by Bhagyashree</div>
              <p style="font-family:var(--font-serif); font-style:italic; font-size:1.18rem; color:var(--gold-light); margin-bottom:0.6rem;">“Where Tradition Meets Elegance”</p>
              <p style="font-size:0.85rem;">Luxury Women's Boutique at Jawahar Nagar Square, Akola celebrating timeless Indian artistry and refined elegance.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="shop.html">Collection & Pricing (INR)</a></li>
                <li><a href="services.html">Video Shopping & Styling</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="account.html">Customer Account</a></li>
                <li><a href="admin.html">Admin Desk</a></li>
              </ul>
            </div>
            <div>
              <h4>Legal & Policies</h4>
              <ul>
                <li><a href="terms.html">Terms & Conditions</a></li>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="refund.html">Cancellation & Refund Policy</a></li>
                <li><a href="shipping.html">Shipping & Delivery Policy</a></li>
                <li><a href="contact.html#grievance">Grievance Redressal</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact Us</h4>
              <ul>
                <li>📍 Jawahar Nagar Square, Akola, Maharashtra</li>
                <li>📞 <a href="tel:+917977990075">+91 79779 90075</a></li>
                <li>✉️ <a href="mailto:Bhagyashree.rane45@gmail.com">Bhagyashree.rane45@gmail.com</a></li>
                <li>📸 <a href="https://www.instagram.com/divineray_by_bhagyashree" target="_blank" rel="noopener">@divineray_by_bhagyashree ↗</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <div>© ${new Date().getFullYear()} Divine Ray by Bhagyashree. All rights reserved.</div>
            <div>Where Tradition Meets Elegance • Strict No Return, No Exchange Policy</div>
          </div>
        </div>
      </footer>
    `;
  }

  if (!document.getElementById("overlay")) {
    const floatingCtas = isAdminPage ? "" : `
      <a class="ig-float" href="https://www.instagram.com/divineray_by_bhagyashree" target="_blank" rel="noopener" aria-label="Follow Divine Ray on Instagram">
        <span>📸</span> <span>Instagram</span>
      </a>
      <a class="wa-float" href="https://wa.me/917977990075?text=Hello%20Divine%20Ray%20by%20Bhagyashree%2C%20I%20would%20like%20to%20enquire%20about%20your%20collection." target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span>💬</span> <span>WhatsApp 7977990075</span>
      </a>
    `;

    document.body.insertAdjacentHTML("beforeend", `
      ${floatingCtas}
      <div class="overlay" id="overlay" onclick="closeAllOverlays()"></div>

      <aside class="drawer" id="cartDrawer" aria-label="Shopping Bag">
        <div class="drawer-head">
          <div>
            <div style="font-family:var(--font-serif); font-size:1.45rem; font-weight:600;">Your Shopping Bag</div>
            <div style="font-size:0.7rem; letter-spacing:0.14em; text-transform:uppercase; opacity:0.8;">Divine Ray • Akola</div>
          </div>
          <button class="close-x" onclick="closeAllOverlays()" aria-label="Close bag">✕</button>
        </div>
        <div class="drawer-body" id="cartBody"></div>
        <div class="drawer-foot" id="cartFooter"></div>
      </aside>

      <div class="modal" id="quickViewModal" role="dialog" aria-modal="true" aria-label="Product Details">
        <div class="drawer-head" style="border-radius:23px 23px 0 0;">
          <div style="font-family:var(--font-serif); font-size:1.45rem;">Signature Piece Preview</div>
          <button class="close-x" onclick="closeAllOverlays()" aria-label="Close preview">✕</button>
        </div>
        <div id="quickViewBody" style="padding:1.5rem;"></div>
      </div>

      <div class="modal" id="a11yModal" style="max-width:460px;" role="dialog" aria-modal="true" aria-label="Accessibility Settings">
        <div class="drawer-head" style="border-radius:23px 23px 0 0;">
          <div style="font-family:var(--font-serif); font-size:1.45rem;">Accessibility Suite</div>
          <button class="close-x" onclick="closeAllOverlays()" aria-label="Close accessibility">✕</button>
        </div>
        <div style="padding:1.5rem; display:grid; gap:0.9rem;">
          <div>
            <label class="form-label">Text Size</label>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" onclick="setFontScale(0.92)">A-</button>
              <button class="btn btn-outline btn-sm" onclick="setFontScale(1)">Default</button>
              <button class="btn btn-outline btn-sm" onclick="setFontScale(1.12)">A+</button>
              <button class="btn btn-outline btn-sm" onclick="setFontScale(1.24)">A++</button>
            </div>
          </div>
          <button class="btn btn-ghost" onclick="toggleA11yClass('high-contrast')">Toggle High Contrast Mode</button>
          <button class="btn btn-ghost" onclick="toggleA11yClass('readable-font')">Toggle High-Readability Font</button>
          <button class="btn btn-ghost" onclick="toggleA11yClass('reduced-motion')">Toggle Reduced Motion</button>
          <button class="btn btn-outline btn-sm" onclick="resetA11y()">Reset All Preferences</button>
        </div>
      </div>

      <div class="toast-stack" id="toastStack" aria-live="polite"></div>
      <div id="firebaseRecaptchaContainer" style="position:fixed;bottom:0;left:0;z-index:2000;"></div>
    `);
  }
}

function toggleMobileMenu() {
  document.getElementById("mobileNav")?.classList.toggle("open");
}

/* =====================================================================
   LIVE CLOUD SYNC ENGINE
===================================================================== */
async function apiRequest(endpoint, method = "GET", payload = null, auth = false) {
  if (!isCloudConfigured()) return null;
  try {
    const headers = {};
    if (auth && state.adminToken) headers["X-Admin-Token"] = state.adminToken;
    let body;
    if (payload instanceof FormData) {
      body = payload;
    } else if (payload !== null) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(payload);
    }
    const res = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, { method, headers, body });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { _error: data.error || `HTTP ${res.status}`, _status: res.status };
    state.cloudOnline = true;
    updateCloudBadge();
    return data;
  } catch (err) {
    state.cloudOnline = false;
    updateCloudBadge();
    return null;
  }
}

function updateCloudBadge() {
  const el = document.getElementById("cloudStatusBadge");
  if (!el) return;
  if (!isCloudConfigured()) {
    el.innerHTML = `<span style="color:#FFE082;">🟡 Local Mode</span>`;
  } else if (state.cloudOnline) {
    el.innerHTML = `<span style="color:#9CF2C4;">🟢 Live Cloud Synced (PythonAnywhere)</span>`;
  } else {
    el.innerHTML = `<span style="color:#FFB3BA;">🟠 Cloud Unreachable — Local Fallback</span>`;
  }
}

function buildProductFingerprint(prod) {
  if (!prod) return "";
  return JSON.stringify([
    prod.id, prod.name, prod.category, prod.price, prod.color,
    prod.spec, prod.stock, prod.featured, prod.desc, prod.img,
    prod.gallery || [], prod.avgRating || 0, prod.reviewCount || 0
  ]);
}

async function syncPublicCatalogue() {
  const res = await apiRequest("/products", "GET");
  if (res && Array.isArray(res.products) && res.products.length) {
    const incoming = normalizeProducts(res.products);
    const prevAllFp = JSON.stringify(state.products.map(buildProductFingerprint));
    const nextAllFp = JSON.stringify(incoming.map(buildProductFingerprint));
    const prevActivePdpFp = state.currentPage === "product"
      ? buildProductFingerprint(state.products.find(p => p.id === state.currentPdpId))
      : "";

    state.products = incoming;
    saveLS(STORAGE_KEYS.PRODUCTS, state.products);

    // Skip expensive full-DOM rebuilds (which wipe & re-decode loaded images/videos) when nothing changed
    if (prevAllFp === nextAllFp) return;

    if (state.currentPage === "home") renderHome();
    if (state.currentPage === "shop") renderShop();
    if (state.currentPage === "account") renderAccountView();
    if (state.currentPage === "product") {
      const nextActivePdpFp = buildProductFingerprint(state.products.find(p => p.id === state.currentPdpId));
      if (prevActivePdpFp !== nextActivePdpFp) renderProductPage();
    }
  }
}

async function syncCustomerOrders() {
  if (!state.activeUser?.email) return;
  const res = await apiRequest(`/orders?email=${encodeURIComponent(state.activeUser.email)}`, "GET");
  if (res && Array.isArray(res.orders)) {
    const otherOrders = state.orders.filter(o => o.customerEmail !== state.activeUser.email);
    state.orders = [...res.orders, ...otherOrders];
    saveLS(STORAGE_KEYS.ORDERS, state.orders);
    if (state.currentPage === "account") renderAccountView();
  }
}

async function syncAdminDashboardFromCloud(silent = false) {
  if (!state.isAdmin || !state.adminToken) return;
  const res = await apiRequest("/admin/dashboard", "GET", null, true);
  if (res && !res._error) {
    if (Array.isArray(res.products)) state.products = normalizeProducts(res.products);
    if (Array.isArray(res.orders)) state.orders = res.orders;
    if (Array.isArray(res.bookings)) state.bookings = res.bookings;
    if (Array.isArray(res.customers)) state.customers = res.customers;
    if (Array.isArray(res.reviews)) state.reviews = res.reviews;
    saveLS(STORAGE_KEYS.PRODUCTS, state.products);
    saveLS(STORAGE_KEYS.ORDERS, state.orders);
    saveLS(STORAGE_KEYS.BOOKINGS, state.bookings);
    saveLS(STORAGE_KEYS.CUSTOMERS, state.customers);
    saveLS(STORAGE_KEYS.REVIEWS, state.reviews);
    renderAdminView(false);
    if (!silent) showToast("Synced live data from cloud ☁️");
  }
}

/* =====================================================================
   MEDIA RENDERER (IMAGES + VIDEOS + BESPOKE WOVEN SVG FALLBACK)
===================================================================== */
function isVideoMedia(src) {
  const s = String(src || "");
  return /\.(mp4|webm|mov|m4v|3gp)(\?.*)?$/i.test(s) || s.includes("/video/upload/") || s.startsWith("data:video");
}

function optimizeCloudinaryImageUrl(src, variant = "card") {
  const s = String(src || "").trim();
  if (!s || !s.includes("res.cloudinary.com/") || !s.includes("/image/upload/")) return s;
  // ONE shared fast HD URL across Hero, Collection Cards & Product Page -> 0ms instant reuse across pages!
  const SHARED_HD = "c_limit,w_840,h_1050,f_auto,q_auto:good";
  const transforms = {
    thumb: "c_fill,w_200,h_200,g_auto,f_auto,q_auto:eco",
    card:  SHARED_HD,
    hero:  SHARED_HD,
    pdp:   SHARED_HD
  };
  const tr = transforms[variant] || SHARED_HD;
  // 1. Standard Cloudinary URL with /v123456/ version segment (replaces any prior transform cleanly)
  if (/\/image\/upload\/(?:[^/]+\/)?v(\d+)\//.test(s)) {
    return s.replace(/\/image\/upload\/(?:[^/]+\/)?v(\d+)\//, `/image/upload/${tr}/v$1/`);
  }
  // 2. Versionless Cloudinary URL that already has a transform segment (contains comma or transform prefix)
  const parts = s.split("/image/upload/");
  if (parts.length === 2) {
    const rest = parts[1];
    const slashIdx = rest.indexOf("/");
    const firstSeg = slashIdx > -1 ? rest.slice(0, slashIdx) : "";
    const isTransformSeg = firstSeg && (firstSeg.includes(",") || /^(?:c|w|h|f|q|e|g|dpr|ar)_/i.test(firstSeg));
    if (isTransformSeg) {
      return `${parts[0]}/image/upload/${tr}/${rest.slice(slashIdx + 1)}`;
    }
    return `${parts[0]}/image/upload/${tr}/${rest}`;
  }
  return s;
}

function getInstantMediaBackdropStyle(src, variant = "pdp") {
  const clean = String(src || "").trim();
  if (!clean || !isVideoMedia(clean)) return "";
  // Only set poster backdrop for videos (avoids firing a second blur HTTP request for every photo!)
  const bgUrl = getCloudinaryVideoPoster(clean, variant);
  if (!bgUrl) return "";
  return ` style="background-image:url('${escapeHTML(bgUrl)}');background-size:cover;background-position:center;"`;
}

function getCloudinaryVideoPoster(src, variant = "pdp") {
  const s = String(src || "");
  if (!s.includes("res.cloudinary.com/") || !s.includes("/video/upload/")) return "";
  const SHARED_POSTER = "so_auto,c_limit,w_840,h_1050,f_jpg,q_auto:good";
  const posterTr = variant === "thumb"
    ? "so_auto,c_fill,w_200,h_200,g_auto,f_jpg,q_auto:eco"
    : SHARED_POSTER;
  if (/\/video\/upload\/(?:[^/]+\/)?v(\d+)\//.test(s)) {
    return s
      .replace(/\/video\/upload\/(?:[^/]+\/)?v(\d+)\//, `/video/upload/${posterTr}/v$1/`)
      .replace(/\.(mp4|mov|webm|m4v|3gp)(\?.*)?$/i, ".jpg");
  }
  return s
    .replace("/video/upload/", `/video/upload/${posterTr}/`)
    .replace(/\.(mp4|mov|webm|m4v|3gp)(\?.*)?$/i, ".jpg");
}

/* ===== UNIVERSAL CROSS-BROWSER VIDEO PLAYBACK ENGINE =====
   Fixes Firefox, Safari/iOS, Brave, Samsung Internet & Edge playback:
   - Forces muted/playsInline IDL properties BEFORE load/play (fixes innerHTML muted bug)
   - Retries cleanly on loadeddata/canplay (fixes readyState===0 AbortError stalls)
   - Auto-falls back to universal 8-bit H.264 Main Profile + AAC 720p MP4 on codec error/stall
   - Unlocks strict browser autoplay blockers automatically on first touch/tap */
function getUniversalCompatVideoUrl(src) {
  const s = String(src || "").trim().replace(/[?&]_r=\d+/g, "");
  if (!s || !s.includes("res.cloudinary.com/") || !s.includes("/video/upload/")) return s;
  const compatTr = "c_limit,w_720,f_mp4,vc_h264:main:3.1,ac_aac,q_auto:good";
  if (/\/video\/upload\/(?:[^/]+\/)?v(\d+)\//.test(s)) {
    return s
      .replace(/\/video\/upload\/(?:[^/]+\/)?v(\d+)\//, `/video/upload/${compatTr}/v$1/`)
      .replace(/\.(mov|webm|m4v|3gp)(\?.*)?$/i, ".mp4");
  }
  return s
    .replace("/video/upload/", `/video/upload/${compatTr}/`)
    .replace(/\.(mov|webm|m4v|3gp)(\?.*)?$/i, ".mp4");
}

function normalizeInitialVideoUrl(src) {
  const s = String(src || "").trim();
  if (!s || !s.includes("res.cloudinary.com/") || !s.includes("/video/upload/")) return s;
  // Raw .mov or vc_auto (which can serve HEVC/AV1/VP9 that stalls non-Chrome browsers) -> convert immediately
  if (/\.(mov|3gp)(\?.*)?$/i.test(s) || /vc_auto/i.test(s)) {
    return getUniversalCompatVideoUrl(s);
  }
  return s;
}

function prepareVideoElement(vid) {
  if (!vid) return;
  // Respect explicit user unmute if they tapped the Sound On button
  if (vid.dataset.userUnmuted !== "1") {
    vid.defaultMuted = true;
    vid.muted = true;
    vid.setAttribute("muted", "");
  }
  vid.loop = true;
  vid.playsInline = true;
  vid.setAttribute("playsinline", "");
  vid.setAttribute("webkit-playsinline", "");
}

function clearVideoStallTimer(vid) {
  if (vid && vid._drStallTimer) {
    clearTimeout(vid._drStallTimer);
    vid._drStallTimer = null;
  }
}

function pauseVideoClean(vid) {
  if (!vid) return;
  vid.dataset.wantPlay = "0";
  clearVideoStallTimer(vid);
  if (!vid.paused) {
    try { vid.pause(); } catch {}
  }
}

function retryCloudinaryVideo(videoEl, immediateCompat = false) {
  if (!videoEl) return;
  const attempts = Number(videoEl.dataset.retryCount || 0);
  if (attempts >= 4) return;
  videoEl.dataset.retryCount = String(attempts + 1);
  const baseSrc = videoEl.dataset.baseSrc || videoEl.getAttribute("src") || videoEl.dataset.src || "";
  if (!baseSrc) return;
  videoEl.dataset.baseSrc = baseSrc;

  // On decode/codec error or stall in non-Chrome browsers, switch to universal 8-bit H.264 Main Profile 720p MP4
  const compatUrl = getUniversalCompatVideoUrl(baseSrc);
  const useCompat = (immediateCompat || attempts === 0) && compatUrl && compatUrl !== baseSrc;
  const nextUrl = useCompat ? compatUrl : baseSrc;
  const delayMs = useCompat ? 250 : 3200;

  clearVideoStallTimer(videoEl);
  setTimeout(() => {
    if (!document.contains(videoEl)) return;
    prepareVideoElement(videoEl);
    const sep = nextUrl.includes("?") ? "&" : "?";
    videoEl.src = useCompat ? nextUrl : `${nextUrl}${sep}_r=${Date.now()}`;
    videoEl.preload = "auto";
    videoEl.load();
    if (videoEl.dataset.wantPlay === "1") {
      tryPlayVideoSafe(videoEl, videoEl.dataset.allowTap === "1");
    }
  }, delayMs);
}

let _gridVideoObserver = null;
function observeViewportVideos(root = document) {
  const vids = (root || document).querySelectorAll("video[data-viewport-play='1']");
  if (!vids.length) return;
  if (!("IntersectionObserver" in window)) {
    vids.forEach(v => {
      prepareVideoElement(v);
      if (!v.getAttribute("src") && v.dataset.src) {
        v.src = v.dataset.src;
        v.preload = "auto";
        v.load();
      }
      tryPlayVideoSafe(v, false);
    });
    return;
  }
  if (!_gridVideoObserver) {
    _gridVideoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting) {
          prepareVideoElement(v);
          // Pre-buffer the video ~1 screen ahead so it plays seamlessly with zero loading
          if (!v.getAttribute("src") && v.dataset.src) {
            v.src = v.dataset.src;
            v.preload = "auto";
            v.load();
          }
          if (entry.intersectionRatio >= 0.2) {
            tryPlayVideoSafe(v, false);
          }
        } else {
          pauseVideoClean(v);
        }
      });
    }, { threshold: [0, 0.2], rootMargin: "450px 0px" });
  }
  vids.forEach(v => _gridVideoObserver.observe(v));
}

function clearVideoTapOverlay(vid) {
  const host = vid?.parentElement;
  if (!host) return;
  host.querySelectorAll(".video-tap-play-btn").forEach(b => b.remove());
}

function showVideoTapOverlay(vid) {
  const host = vid?.parentElement;
  if (!host || host.querySelector(".video-tap-play-btn")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "video-tap-play-btn";
  btn.setAttribute("aria-label", "Play saree video");
  btn.innerHTML = "▶ Tap to Play";
  btn.addEventListener("click", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    vid.dataset.wantPlay = "1";
    prepareVideoElement(vid);
    if (!vid.getAttribute("src") && vid.dataset.src) {
      vid.src = vid.dataset.src;
      vid.preload = "auto";
      vid.load();
    }
    const p = vid.play();
    if (p && typeof p.then === "function") {
      p.then(() => clearVideoTapOverlay(vid)).catch(() => {});
    } else {
      clearVideoTapOverlay(vid);
    }
  });
  host.appendChild(btn);
}

function tryPlayVideoSafe(vid, allowTapFallback = true) {
  if (!vid) return;
  vid.dataset.wantPlay = "1";
  vid.dataset.allowTap = allowTapFallback ? "1" : "0";
  prepareVideoElement(vid);

  if (!vid.dataset.playBound) {
    vid.dataset.playBound = "1";
    const onReady = () => {
      if (vid.dataset.wantPlay === "1" && vid.paused) {
        prepareVideoElement(vid);
        const rp = vid.play();
        if (rp && typeof rp.catch === "function") {
          rp.catch((err) => {
            if (err && err.name === "NotAllowedError" && vid.dataset.allowTap === "1") {
              showVideoTapOverlay(vid);
            }
          });
        }
      }
    };
    vid.addEventListener("loadeddata", onReady);
    vid.addEventListener("canplay", onReady);
    vid.addEventListener("playing", () => {
      clearVideoTapOverlay(vid);
      clearVideoStallTimer(vid);
      vid.dataset.autoplayBlocked = "0";
    });
    // Allow tapping directly on a paused PDP video to start playback on any mobile browser
    if (vid.closest(".pdp-slide")) {
      vid.addEventListener("click", () => {
        if (vid.paused) {
          vid.dataset.wantPlay = "1";
          prepareVideoElement(vid);
          vid.play().then(() => clearVideoTapOverlay(vid)).catch(() => {});
        }
      });
    }
  }

  // If previous error occurred, trigger universal codec recovery immediately
  if (vid.error) {
    retryCloudinaryVideo(vid, true);
    return;
  }

  // Watchdog: if a non-Chrome browser gets stuck at readyState < 2 (codec/profile hang), auto-switch to universal H.264 Main 720p
  clearVideoStallTimer(vid);
  vid._drStallTimer = setTimeout(() => {
    if (!document.contains(vid) || vid.dataset.wantPlay !== "1") return;
    if (vid.dataset.autoplayBlocked === "1") return;
    if (vid.paused && vid.readyState < 2 && Number(vid.dataset.retryCount || 0) < 2) {
      retryCloudinaryVideo(vid, true);
    }
  }, 4200);

  const p = vid.play();
  if (p && typeof p.catch === "function") {
    p.catch((err) => {
      const name = err?.name || "";
      // Still buffering (AbortError / NotSupportedError while readyState < 2) -> let loadeddata/canplay resume seamlessly
      if ((name === "AbortError" || vid.readyState < 2) && name !== "NotAllowedError") {
        return;
      }
      // Retry explicitly muted once more before flagging browser autoplay block
      vid.defaultMuted = true;
      vid.muted = true;
      const p2 = vid.play();
      if (p2 && typeof p2.catch === "function") {
        p2.catch((err2) => {
          const n2 = err2?.name || name;
          if (n2 === "NotAllowedError") {
            vid.dataset.autoplayBlocked = "1";
            if (allowTapFallback) showVideoTapOverlay(vid);
          } else if (n2 === "NotSupportedError") {
            retryCloudinaryVideo(vid, true);
          }
        });
      }
    });
  }
}

function unlockBlockedVideosOnGesture() {
  if (document.hidden) return;
  document.querySelectorAll("video[data-want-play='1']").forEach(v => {
    if (v.paused) {
      prepareVideoElement(v);
      const p = v.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          clearVideoTapOverlay(v);
          v.dataset.autoplayBlocked = "0";
        }).catch(() => {});
      }
    }
  });
}

function resumeVisibleVideosOnReturn() {
  if (document.hidden) return;
  if (state.currentPage === "product") {
    syncPdpSlideVideoPlayback(_pdpActiveIdx);
  }
  document.querySelectorAll("video[data-viewport-play='1']").forEach(v => {
    const r = v.getBoundingClientRect();
    const visible = r.bottom > 0 && r.top < (window.innerHeight || 800);
    if (visible && v.getAttribute("src") && v.paused) {
      tryPlayVideoSafe(v, false);
    }
  });
}

if (!window._drVisibilityVideoHooked) {
  window._drVisibilityVideoHooked = true;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseAllPdpVideos();
      document.querySelectorAll("video[data-viewport-play='1']").forEach(v => pauseVideoClean(v));
    } else {
      resumeVisibleVideosOnReturn();
    }
  });
  window.addEventListener("pageshow", () => resumeVisibleVideosOnReturn());
  // Automatically wake muted videos blocked by Firefox/Brave/Safari/Samsung Internet on first touch
  ["touchstart", "pointerdown", "click"].forEach(ev => {
    document.addEventListener(ev, unlockBlockedVideosOnGesture, { passive: true });
  });
}

function generateWovenSVG(prod) {
  const [c1, c2, c3] = prod.palette || ["#6A1D30", "#D4AF5A", "#1C0C12"];
  const uid = (prod.id || "dr").replace(/[^a-zA-Z0-9]/g, "") + Math.floor(Math.random() * 999);
  const safeName = escapeHTML(prod.name || "Divine Ray");
  const displayName = safeName.length > 17 ? safeName.slice(0, 16) + "…" : safeName;
  return `
    <svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safeName}">
      <defs>
        <linearGradient id="bg-${uid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1}" /><stop offset="58%" stop-color="${c3}" /><stop offset="100%" stop-color="#0B0608" /></linearGradient>
        <linearGradient id="zari-${uid}" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#C59A45" /><stop offset="50%" stop-color="#F7E4B4" /><stop offset="100%" stop-color="#B08432" /></linearGradient>
        <pattern id="weave-${uid}" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M13 2 L24 13 L13 24 L2 13 Z" fill="none" stroke="${c2}" stroke-opacity="0.22" stroke-width="1"/><circle cx="13" cy="13" r="2" fill="${c2}" fill-opacity="0.34"/></pattern>
      </defs>
      <rect width="400" height="320" fill="url(#bg-${uid})" />
      <rect width="400" height="320" fill="url(#weave-${uid})" />
      <path d="M-20 255 Q115 178 235 248 T430 205 L430 340 L-20 340 Z" fill="${c2}" fill-opacity="0.14" />
      <rect x="0" y="264" width="400" height="3.5" fill="url(#zari-${uid})" />
      <rect x="0" y="272" width="400" height="17" fill="${c1}" fill-opacity="0.9" />
      <rect x="0" y="293" width="400" height="3" fill="url(#zari-${uid})" />
      <g fill="url(#zari-${uid})" opacity="0.88">${Array.from({ length: 14 }, (_, i) => `<polygon points="${i * 30 + 15},274 ${i * 30 + 21},280.5 ${i * 30 + 15},287 ${i * 30 + 9},280.5"/>`).join("")}</g>
      <circle cx="200" cy="132" r="58" fill="rgba(14,8,11,0.52)" stroke="url(#zari-${uid})" stroke-width="1.4" />
      <circle cx="200" cy="132" r="49" fill="none" stroke="rgba(247,228,180,0.34)" stroke-dasharray="3 3" />
      <text x="200" y="121" text-anchor="middle" fill="#F3DC9F" font-family="Cormorant Garamond, Georgia, serif" font-size="13" letter-spacing="4">DIVINE RAY</text>
      <text x="200" y="144" text-anchor="middle" fill="#FFFFFF" font-family="Cormorant Garamond, Georgia, serif" font-size="19" font-weight="600">${displayName}</text>
      <text x="200" y="162" text-anchor="middle" fill="#E4C98E" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" letter-spacing="2">SIGNATURE EDITION</text>
    </svg>
  `;
}

function onMediaImgLoaded(imgEl) {
  if (!imgEl) return;
  imgEl.classList.add("img-ready");
  const mediaBox = imgEl.closest(".product-media, .pdp-slide, .hero-motif");
  if (mediaBox && mediaBox.style.backgroundImage) {
    setTimeout(() => {
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        mediaBox.style.backgroundImage = "none";
      }
    }, 240);
  }
}

function onMediaImgError(imgEl) {
  if (!imgEl) return;
  imgEl.classList.add("img-ready");
  const raw = imgEl.dataset.rawSrc || "";
  if (raw && imgEl.dataset.fallbackTried !== "1" && imgEl.src !== raw) {
    imgEl.dataset.fallbackTried = "1";
    imgEl.src = raw;
  }
}

function hydrateReadyImages(root = document) {
  const scope = root || document;
  scope.querySelectorAll("img.dr-fade-img").forEach(img => {
    img.classList.add("img-ready");
    if (img.complete && img.naturalWidth > 0) {
      const mediaBox = img.closest(".product-media, .pdp-slide, .hero-motif");
      if (mediaBox && mediaBox.style.backgroundImage) {
        mediaBox.style.backgroundImage = "none";
      }
    }
  });
}

/* ===== SPEED-AWARE ZERO-BLANK SOFT GLIDE REVEAL =====
   Cards are ALWAYS opacity 1 by default (zero dim/blank frames on fast flings).
   During gentle browsing scroll, entering cards glide softly in and release
   their temporary animation layer immediately on finish. */
let _drRevealObserver = null;
let _drLastRevealY = 0;
let _drLastRevealT = 0;

function playGentleGlide(el) {
  if (!el || el.dataset.drRevealDone) return;
  el.dataset.drRevealDone = "1";
  el.classList.add("dr-glide-in");
  const cleanup = () => el.classList.remove("dr-glide-in");
  el.addEventListener("animationend", cleanup, { once: true });
  setTimeout(cleanup, 420);
}

function initSmoothScrollReveal(root = document) {
  const container = root || document;
  const targets = Array.from(
    container.querySelectorAll(".product-card, .lux-card, .lux-card-highlight, .review-card, .info-tile")
  ).filter(el => !el.dataset.drRevealInit);

  if (!targets.length) return;

  const reduced = document.body.classList.contains("reduced-motion");
  const vh = window.innerHeight || 800;

  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(el => {
      el.dataset.drRevealInit = "1";
      el.dataset.drRevealDone = "1";
    });
    return;
  }

  if (!_drRevealObserver) {
    _drLastRevealY = window.scrollY || 0;
    _drLastRevealT = performance.now();
    _drRevealObserver = new IntersectionObserver((entries) => {
      const now = performance.now();
      const y = window.scrollY || 0;
      const dt = Math.max(16, now - _drLastRevealT);
      const speedPxPerSec = Math.abs(y - _drLastRevealY) / (dt / 1000);
      _drLastRevealY = y;
      _drLastRevealT = now;

      const entering = entries.filter(e => e.isIntersecting);
      if (!entering.length) return;

      // On fast flings (>1200 px/s or 3+ cards sweeping in together), skip animation so scroll stays 100% flat & instant
      const isFastFling = speedPxPerSec > 1200 || entering.length >= 3;
      entering.forEach(entry => {
        const el = entry.target;
        _drRevealObserver.unobserve(el);
        if (isFastFling) {
          el.dataset.drRevealDone = "1";
        } else {
          playGentleGlide(el);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px 40px 0px" });
  }

  targets.forEach(el => {
    el.dataset.drRevealInit = "1";
    const rect = el.getBoundingClientRect();
    if (rect.top < vh) {
      el.dataset.drRevealDone = "1";
      return;
    }
    _drRevealObserver.observe(el);
  });
}

function renderMediaTag(src, altText = "Divine Ray Creation", withMuteBtn = false, opts = {}) {
  const clean = (src || "").trim();
  const variant = opts.variant || (withMuteBtn ? "pdp" : "card");
  const isEager = Boolean(opts.eager);
  const deferVideo = Boolean(opts.deferVideo);

  if (isVideoMedia(clean)) {
    const videoSrc = normalizeInitialVideoUrl(clean);
    const poster = getCloudinaryVideoPoster(clean, variant);
    // Thumbnails NEVER spawn heavy video decoders — render crisp lightweight poster JPG instead
    if (variant === "thumb") {
      if (poster) {
        return `<img src="${escapeHTML(poster)}" alt="${escapeHTML(altText)}" loading="lazy" decoding="async" />`;
      }
      return `<video src="${escapeHTML(videoSrc)}" muted playsinline webkit-playsinline preload="metadata"></video>`;
    }
    const muteControl = withMuteBtn
      ? `<button type="button" class="pdp-mute-btn" onclick="toggleSlideMute(this)">🔇 Sound Off</button>`
      : "";
    const posterAttr = poster ? ` poster="${escapeHTML(poster)}"` : "";
    // Inactive PDP slides & offscreen grid videos hydrate via prewarmPdpSlideBitmaps / observeViewportVideos
    if (deferVideo) {
      return `<video data-src="${escapeHTML(videoSrc)}"${posterAttr} muted loop playsinline webkit-playsinline preload="none" onerror="retryCloudinaryVideo(this)" aria-label="${escapeHTML(altText)}"></video>${muteControl}`;
    }
    if (variant === "card") {
      return `<video data-src="${escapeHTML(videoSrc)}" data-viewport-play="1"${posterAttr} muted loop playsinline webkit-playsinline preload="none" onerror="retryCloudinaryVideo(this)" aria-label="${escapeHTML(altText)}"></video>${muteControl}`;
    }
    return `<video src="${escapeHTML(videoSrc)}"${posterAttr} autoplay muted loop playsinline webkit-playsinline preload="auto" onerror="retryCloudinaryVideo(this)" aria-label="${escapeHTML(altText)}"></video>${muteControl}`;
  }

  const optimizedSrc = optimizeCloudinaryImageUrl(clean, variant);
  const priorityAttr = opts.highPriority ? ` fetchpriority="high"` : "";
  const loadAttr = isEager ? `loading="eager"${priorityAttr}` : `loading="lazy"`;
  const decodeAttr = isEager ? `decoding="auto"` : `decoding="async"`;
  const rawAttr = optimizedSrc !== clean ? ` data-raw-src="${escapeHTML(clean)}"` : "";
  return `<img class="dr-fade-img img-ready" src="${escapeHTML(optimizedSrc)}"${rawAttr} alt="${escapeHTML(altText)}" ${loadAttr} ${decodeAttr} onload="onMediaImgLoaded(this)" onerror="onMediaImgError(this)" />`;
}

function renderProductMedia(prod, variant = "card", eager = false) {
  const mediaList = getProductMediaList(prod);
  if (mediaList.length) {
    const isEager = eager || variant === "hero";
    return renderMediaTag(mediaList[0], prod.name, false, { variant, eager: isEager, highPriority: variant === "hero" });
  }
  return generateWovenSVG(prod);
}

/* =====================================================================
   MYNTRA-STYLE PRODUCT DETAIL PAGE (product.html?id=...)
===================================================================== */
function getProductFromUrl() {
  const id = new URLSearchParams(location.search).get("id");
  if (id) {
    const found = state.products.find(p => p.id === id);
    if (found) return found;
  }
  return state.products[0] || null;
}

function toggleSlideMute(btn) {
  const video = btn.parentElement?.querySelector("video");
  if (!video) return;
  video.muted = !video.muted;
  video.dataset.userUnmuted = video.muted ? "0" : "1";
  btn.textContent = video.muted ? "🔇 Sound Off" : "🔊 Sound On";
  if (video.paused) {
    video.play().then(() => clearVideoTapOverlay(video)).catch(() => {});
  }
}

let _pdpActiveIdx = 0;
let _pdpTotalSlides = 1;
let _pdpScrollLockUntil = 0;
let _pdpCache = { track: null, slides: [], dots: [], thumbs: [], counter: null };

function refreshPdpCache() {
  const track = document.getElementById("pdpSwipeTrack");
  _pdpCache = {
    track,
    slides: track ? Array.from(track.querySelectorAll(".pdp-slide")) : [],
    dots: Array.from(document.querySelectorAll("#pdpDots .pdp-dot")),
    thumbs: Array.from(document.querySelectorAll("#pdpThumbs .pdp-thumb")),
    counter: document.getElementById("pdpCounter")
  };
  _pdpTotalSlides = _pdpCache.slides.length || 1;
}

function scrollThumbIntoStripHorizontally(thumbEl) {
  const strip = document.getElementById("pdpThumbs");
  if (!strip || !thumbEl) return;
  const targetLeft = thumbEl.offsetLeft - (strip.clientWidth - thumbEl.offsetWidth) / 2;
  const maxLeft = Math.max(0, strip.scrollWidth - strip.clientWidth);
  strip.scrollLeft = Math.max(0, Math.min(targetLeft, maxLeft));
}

function setPdpIndicatorsOnly(activeIdx) {
  _pdpActiveIdx = activeIdx;
  if (_pdpCache.counter) _pdpCache.counter.textContent = `${activeIdx + 1} / ${_pdpTotalSlides}`;
  for (let i = 0; i < _pdpCache.dots.length; i++) {
    _pdpCache.dots[i].classList.toggle("active", i === activeIdx);
  }
  for (let i = 0; i < _pdpCache.thumbs.length; i++) {
    const isAct = i === activeIdx;
    _pdpCache.thumbs[i].classList.toggle("active", isAct);
    if (isAct) scrollThumbIntoStripHorizontally(_pdpCache.thumbs[i]);
  }
}

function pauseAllPdpVideos() {
  for (let i = 0; i < _pdpCache.slides.length; i++) {
    const vid = _pdpCache.slides[i].querySelector("video");
    if (vid) pauseVideoClean(vid);
  }
}

function syncPdpSlideVideoPlayback(activeIdx) {
  const slides = _pdpCache.slides;
  for (let i = 0; i < slides.length; i++) {
    const vid = slides[i].querySelector("video");
    if (!vid) continue;
    if (i === activeIdx) {
      prepareVideoElement(vid);
      if (!vid.getAttribute("src") && vid.dataset.src) {
        vid.src = vid.dataset.src;
        vid.preload = "auto";
        vid.load();
      } else if (vid.readyState === 0 && vid.networkState !== 2 && vid.getAttribute("src")) {
        // Wake suspended off-screen video decoder in Firefox/Safari/Samsung Internet carousels
        vid.preload = "auto";
        vid.load();
      }
      if (vid.paused) {
        tryPlayVideoSafe(vid, true);
      } else {
        clearVideoTapOverlay(vid);
      }
    } else {
      pauseVideoClean(vid);
    }
  }
}

function prewarmPdpSlideBitmaps() {
  // 1. Pre-warm remaining slide photos right after Slide #1 is ready
  const firstImg = _pdpCache.slides[0]?.querySelector("img");
  const restImgs = _pdpCache.slides
    .slice(1)
    .map(s => s.querySelector("img"))
    .filter(Boolean);

  // 2. Pre-buffer off-screen PDP videos in the background (kept PAUSED until swiped onto so playback is instant with zero loading)
  const vids = _pdpCache.slides
    .map((s, idx) => ({ vid: s.querySelector("video"), idx }))
    .filter(x => x.vid && x.idx > 0);

  const startWarming = () => {
    restImgs.forEach((img, i) => {
      setTimeout(() => {
        if (!document.contains(img)) return;
        if (img.loading === "lazy") img.loading = "eager";
        if (img.complete && typeof img.decode === "function") {
          img.decode().catch(() => {});
        } else {
          img.addEventListener("load", () => {
            if (typeof img.decode === "function") img.decode().catch(() => {});
          }, { once: true });
        }
      }, i * 120);
    });

    vids.forEach(({ vid }, n) => {
      setTimeout(() => {
        if (!document.contains(vid)) return;
        if (!vid.getAttribute("src") && vid.dataset.src) {
          prepareVideoElement(vid);
          vid.src = vid.dataset.src;
          vid.preload = "auto";
          vid.load();
        }
      }, 150 + n * 220);
    });
  };

  if (!restImgs.length && !vids.length) return;
  if (!firstImg || firstImg.complete) {
    const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 180));
    schedule(startWarming);
  } else {
    let started = false;
    const go = () => { if (!started) { started = true; startWarming(); } };
    firstImg.addEventListener("load", go, { once: true });
    firstImg.addEventListener("error", go, { once: true });
    setTimeout(go, 900);
  }
}

function jumpPdpTrackInstantly(track, targetLeft) {
  // Temporarily disable scroll-snap for 1 frame so Safari & Firefox never bounce back mid-jump
  track.style.scrollSnapType = "none";
  try {
    track.scrollTo({ left: targetLeft, behavior: "instant" });
  } catch {
    track.scrollLeft = targetLeft;
  }
  requestAnimationFrame(() => {
    track.style.scrollSnapType = "";
  });
}

function scrollToPdpSlide(idx) {
  if (!_pdpCache.track) refreshPdpCache();
  const track = _pdpCache.track;
  if (!track) return;
  const targetIdx = Math.max(0, Math.min(idx, _pdpTotalSlides - 1));
  if (targetIdx === _pdpActiveIdx) return;

  const distance = Math.abs(targetIdx - _pdpActiveIdx);
  // Pause running video immediately so GPU decoder is completely free during transition
  pauseAllPdpVideos();
  setPdpIndicatorsOnly(targetIdx);

  // Instant zero-lag jump for random/non-adjacent clicks; native smooth slide for adjacent steps
  const targetLeft = targetIdx * track.clientWidth;
  if (distance > 1) {
    _pdpScrollLockUntil = performance.now() + 140;
    jumpPdpTrackInstantly(track, targetLeft);
    requestAnimationFrame(() => syncPdpSlideVideoPlayback(targetIdx));
  } else {
    _pdpScrollLockUntil = performance.now() + 360;
    track.scrollTo({ left: targetLeft, behavior: "smooth" });
    setTimeout(() => {
      if (_pdpActiveIdx === targetIdx) syncPdpSlideVideoPlayback(targetIdx);
    }, 240);
  }
}

function stepPdpSlide(delta) {
  if (!_pdpCache.track) refreshPdpCache();
  if (!_pdpTotalSlides) return;
  scrollToPdpSlide((_pdpActiveIdx + delta + _pdpTotalSlides) % _pdpTotalSlides);
}

let _pdpResizeTimer = null;
function realignPdpOnResize() {
  if (state.currentPage !== "product") return;
  clearTimeout(_pdpResizeTimer);
  _pdpResizeTimer = setTimeout(() => {
    const track = document.getElementById("pdpSwipeTrack");
    if (!track) return;
    _pdpScrollLockUntil = performance.now() + 150;
    jumpPdpTrackInstantly(track, _pdpActiveIdx * track.clientWidth);
  }, 120);
}

if (!window._drPdpResizeHooked) {
  window._drPdpResizeHooked = true;
  window.addEventListener("resize", realignPdpOnResize, { passive: true });
  window.addEventListener("orientationchange", realignPdpOnResize, { passive: true });
}

function bindDesktopMouseDragSwipe(track) {
  if (!track || track.dataset.mouseDragBound) return;
  track.dataset.mouseDragBound = "1";
  let isDown = false, startX = 0, startScroll = 0, dragged = false;

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (e.target.closest("button, a")) return;
    isDown = true;
    dragged = false;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    track.classList.add("is-dragging");
    track.style.scrollSnapType = "none";
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) dragged = true;
    track.scrollLeft = startScroll - dx;
  });

  const finishDrag = (e) => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
    const dx = (e?.clientX ?? startX) - startX;
    const w = track.clientWidth || 1;
    let target = _pdpActiveIdx;
    if (dragged && Math.abs(dx) > Math.min(70, w * 0.16)) {
      target = Math.max(0, Math.min(_pdpActiveIdx + (dx < 0 ? 1 : -1), _pdpTotalSlides - 1));
    }
    track.style.scrollSnapType = "";
    _pdpScrollLockUntil = performance.now() + 340;
    pauseAllPdpVideos();
    setPdpIndicatorsOnly(target);
    track.scrollTo({ left: target * w, behavior: "smooth" });
    setTimeout(() => {
      if (_pdpActiveIdx === target) syncPdpSlideVideoPlayback(target);
    }, 220);
  };

  window.addEventListener("pointerup", finishDrag);
  window.addEventListener("pointercancel", finishDrag);
}

function bindPdpSwipeObserver() {
  refreshPdpCache();
  const track = _pdpCache.track;
  if (!track) return;
  _pdpActiveIdx = 0;

  let rafPending = false;
  let settleTimer = null;

  const readIdx = () => {
    const w = track.clientWidth || 1;
    return Math.max(0, Math.min(Math.round(track.scrollLeft / w), _pdpTotalSlides - 1));
  };

  const onSettle = () => {
    if (performance.now() < _pdpScrollLockUntil) return;
    const idx = readIdx();
    if (idx !== _pdpActiveIdx) setPdpIndicatorsOnly(idx);
    syncPdpSlideVideoPlayback(idx);
  };

  track.addEventListener("scroll", () => {
    if (performance.now() < _pdpScrollLockUntil) return;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const idx = readIdx();
        if (idx !== _pdpActiveIdx) setPdpIndicatorsOnly(idx);
      });
    }
    clearTimeout(settleTimer);
    settleTimer = setTimeout(onSettle, 140);
  }, { passive: true });

  if ("onscrollend" in window) {
    track.addEventListener("scrollend", () => {
      clearTimeout(settleTimer);
      onSettle();
    }, { passive: true });
  }

  bindDesktopMouseDragSwipe(track);
  syncPdpSlideVideoPlayback(0);
  prewarmPdpSlideBitmaps();
}

function copyTextUniversalFallback(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    ta.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

async function shareCurrentProduct(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  const url = `${location.origin}${location.pathname}?id=${encodeURIComponent(p.id)}`;
  const shareData = {
    title: `${p.name} | Divine Ray by Bhagyashree`,
    text: `Check out ${p.name} (₹${Number(p.price).toLocaleString("en-IN")}) from Divine Ray by Bhagyashree, Akola:`,
    url
  };
  if (navigator.share) {
    try { await navigator.share(shareData); return; } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      showToast("Product link copied! Ready to share 🔗");
      return;
    } catch {}
  }
  if (copyTextUniversalFallback(url)) {
    showToast("Product link copied! Ready to share 🔗");
  } else {
    showToast(url);
  }
}

function getFabricCareHint(p) {
  const cat = (p.category || "").toLowerCase();
  if (cat.includes("silk") || /paithani|patola|katan|mashru|tussar/i.test(p.name)) {
    return "Strict Dry Clean only. Store wrapped in breathable white muslin cloth away from direct sunlight. Refold every 3–4 months along opposite creases to protect delicate zari threads.";
  }
  return "Gentle cold hand wash separately using mild liquid detergent, or soft dry clean. Dry in natural shade and warm-iron on reverse to preserve weave sheen and artisanal prints.";
}

function renderProductPage() {
  const container = document.getElementById("pdpContainer");
  if (!container) return;

  const p = getProductFromUrl();
  if (!p) {
    container.innerHTML = `<div class="lux-card" style="text-align:center; padding:3rem;">Product not found. <a href="shop.html" style="color:var(--gold-light); text-decoration:underline;">Return to Collection</a></div>`;
    return;
  }

  state.currentPdpId = p.id;
  document.title = `${p.name} | DIVINE RAY by Bhagyashree`;
  updateProductSeoAndSchema(p, state.currentPdpReviews);
  const crumb = document.getElementById("pdpCrumbName");
  if (crumb) crumb.textContent = p.name;

  const mediaList = getProductMediaList(p);
  const hasSlides = mediaList.length > 0;
  const totalSlides = hasSlides ? mediaList.length : 1;
  const wished = state.wishlist.includes(p.id);
  const isOut = p.stock === "Out of Stock";

  const liveUrl = `${location.origin}${location.pathname}?id=${encodeURIComponent(p.id)}`;
  const waText = encodeURIComponent(
    `Hello Divine Ray by Bhagyashree! I would like a Live WhatsApp Video Preview for:\n• ${p.name} (${p.id})\n• Price: ₹${Number(p.price).toLocaleString("en-IN")}\n• Link: ${liveUrl}`
  );

  // Build Swipe Slides HTML (Slide #1 gets immediate top priority; Slides 2+ warm right after Slide #1 finishes)
  const slidesHTML = hasSlides
    ? mediaList.map((src, i) => {
        const bgStyle = getInstantMediaBackdropStyle(src, "pdp");
        return `<div class="pdp-slide"${bgStyle}>${renderMediaTag(src, `${p.name} view ${i + 1}`, true, { variant: "pdp", eager: i === 0, highPriority: i === 0, deferVideo: i > 0 })}</div>`;
      }).join("")
    : `<div class="pdp-slide">${generateWovenSVG(p)}</div>`;

  // Build Ultra-Lightweight Thumbnail Strip (200px Cloudinary images & video JPG posters — zero video decoders!)
  const thumbsHTML = totalSlides > 1
    ? `<div class="pdp-thumbs" id="pdpThumbs">
        ${mediaList.map((src, i) => {
          const isVid = isVideoMedia(src);
          const thumbInner = isVid
            ? `${renderMediaTag(src, `${p.name} video thumbnail ${i + 1}`, false, { variant: "thumb" })}<span class="pdp-thumb-play">▶</span>`
            : `<img src="${escapeHTML(optimizeCloudinaryImageUrl(src, "thumb"))}" alt="Thumbnail ${i + 1}" loading="eager" decoding="async" />`;
          return `
          <button type="button" class="pdp-thumb ${i === 0 ? "active" : ""}" onclick="scrollToPdpSlide(${i})" aria-label="View angle ${i + 1}">
            ${thumbInner}
          </button>`;
        }).join("")}
      </div>`
    : "";

  const dotsHTML = totalSlides > 1
    ? `<div class="pdp-dots" id="pdpDots">
        ${mediaList.map((_, i) => `<button type="button" class="pdp-dot ${i === 0 ? "active" : ""}" onclick="scrollToPdpSlide(${i})" aria-label="Slide ${i + 1}"></button>`).join("")}
      </div>`
    : "";

  const arrowsHTML = totalSlides > 1
    ? `<button type="button" class="pdp-arrow prev" onclick="stepPdpSlide(-1)" aria-label="Previous image">‹</button>
       <button type="button" class="pdp-arrow next" onclick="stepPdpSlide(1)" aria-label="Next image">›</button>`
    : "";

  // Rating badge preview (updated live when reviews fetch finishes)
  const revCount = state.currentPdpReviews.length || p.reviewCount || 0;
  const avgVal = state.currentPdpReviews.length
    ? (state.currentPdpReviews.reduce((s, r) => s + Number(r.rating), 0) / state.currentPdpReviews.length).toFixed(1)
    : (p.avgRating ? Number(p.avgRating).toFixed(1) : "New");

  container.innerHTML = `
    <div class="pdp-layout">
      <!-- LEFT: MYNTRA-STYLE SWIPEABLE GALLERY -->
      <div class="pdp-gallery-col">
        <div class="pdp-gallery-frame">
          <div class="pdp-swipe-track" id="pdpSwipeTrack">
            ${slidesHTML}
          </div>
          <span class="product-cat-tag">${escapeHTML(p.category)}</span>
          <button class="wish-btn ${wished ? "active" : ""}" data-wish-id="${p.id}" onclick="toggleWishlist('${p.id}')" title="Save to Wishlist" aria-label="Save ${escapeHTML(p.name)}">${wished ? "♥" : "♡"}</button>
          ${arrowsHTML}
          ${totalSlides > 1 ? `<span class="pdp-counter" id="pdpCounter">1 / ${totalSlides}</span>` : ""}
        </div>
        ${dotsHTML}
        ${thumbsHTML}
      </div>

      <!-- RIGHT: PRODUCT DETAILS & BUYING OPTIONS -->
      <div>
        <div class="pdp-header-meta">
          <span class="eyebrow" style="margin-bottom:0;">${escapeHTML(p.category)}</span>
          <span class="pdp-code">Code: ${escapeHTML(p.id)}</span>
        </div>
        <h1 class="pdp-title">${escapeHTML(p.name)}</h1>

        <div class="pdp-rating-row">
          <button type="button" class="pdp-rating-chip" id="pdpTopRatingChip" onclick="document.getElementById('pdpReviewsSection').scrollIntoView({behavior:'smooth'})">
            <span>★ ${avgVal}</span>
            <span style="opacity:0.75; font-weight:500;">(${revCount} ${revCount === 1 ? "Review" : "Reviews"})</span>
          </button>
          <span class="stock-pill ${isOut ? "out" : ""}">${escapeHTML(p.stock)}</span>
        </div>

        <div class="pdp-price-box">
          <div class="pdp-price-main">₹${Number(p.price).toLocaleString("en-IN")}</div>
          <div class="pdp-price-sub">✦ Transparent INR Pricing • Hand-Inspected Quality • Free Akola Store Pickup</div>
        </div>

        <p style="color:var(--text-soft); font-size:0.96rem; margin-bottom:1.35rem;">${escapeHTML(p.desc)}</p>

        <div class="pdp-actions-desktop">
          <button class="btn btn-gold" ${isOut ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""} onclick="addToCart('${p.id}')">
            🛍 ${isOut ? "Currently Sold Out" : "Add to Shopping Bag"}
          </button>
          <a class="btn btn-primary" href="https://wa.me/${API_CONFIG.WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener">
            📹 Live Video Check
          </a>
        </div>
        <div class="pdp-actions-secondary">
          <button class="btn btn-outline btn-sm" data-wish-id="${p.id}" data-wish-mode="label" onclick="toggleWishlist('${p.id}')">${wished ? "♥ Saved in Wishlist" : "♡ Save to Wishlist"}</button>
          <button class="btn btn-ghost btn-sm" onclick="shareCurrentProduct('${p.id}')">🔗 Share Product</button>
          <a class="btn btn-ghost btn-sm" href="services.html">📅 Book Boutique Visit</a>
        </div>

        <div class="pdp-spec-grid">
          <div class="pdp-spec-tile">
            <div class="pdp-spec-lbl">Featured Shade & Motif</div>
            <div class="pdp-spec-val">${escapeHTML(p.color || "Signature Boutique Shade")}</div>
          </div>
          <div class="pdp-spec-tile">
            <div class="pdp-spec-lbl">Dimensions & Blouse</div>
            <div class="pdp-spec-val">${escapeHTML(p.spec || "5.5m Saree + Unstitched Blouse Piece")}</div>
          </div>
        </div>

        <div class="pdp-accordions">
          <details class="pdp-accordion" open>
            <summary>Atelier Fabric Care Instructions</summary>
            <div class="pdp-accordion-body">${getFabricCareHint(p)}</div>
          </details>
          <details class="pdp-accordion">
            <summary>Delivery & Free Akola Store Pickup</summary>
            <div class="pdp-accordion-body">
              Ready for complimentary pickup at <strong>Jawahar Nagar Square, Akola</strong> within 24 hours, or dispatched Pan-India within 1–3 business days (4–10 business days delivery). <a href="shipping.html" style="color:var(--gold-light); text-decoration:underline;">View Shipping Policy →</a>
            </div>
          </details>
          <details class="pdp-accordion">
            <summary>Strict No Return, No Exchange Policy</summary>
            <div class="pdp-accordion-body">
              Due to the handcrafted silk and zari nature of our garments, Divine Ray by Bhagyashree maintains a strict <strong>No Return and No Exchange Policy</strong> (except verified unboxing-video damage/wrong item claims within 24 hours). Request a complimentary live WhatsApp Video Preview before confirming. <a href="refund.html" style="color:var(--gold-light); text-decoration:underline;">Read Full Policy →</a>
            </div>
          </details>
        </div>
      </div>
    </div>
  `;

  // Sticky Mobile Buying Bar
  const stickyBar = document.getElementById("pdpStickyBar");
  if (stickyBar) {
    stickyBar.innerHTML = `
      <button class="icon-btn" style="height:44px; min-width:44px;" data-wish-id="${p.id}" onclick="toggleWishlist('${p.id}')" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
      <a class="btn btn-outline btn-sm" style="height:44px; padding:0 0.85rem; white-space:nowrap;" href="https://wa.me/${API_CONFIG.WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener">📹 Live</a>
      <button class="btn btn-gold" style="flex:1; height:44px; padding:0 1rem;" ${isOut ? "disabled style='flex:1;height:44px;opacity:0.45;'" : ""} onclick="addToCart('${p.id}')">
        ${isOut ? "Sold Out" : `Add to Bag • ₹${Number(p.price).toLocaleString("en-IN")}`}
      </button>
    `;
  }

  // Similar Creations Grid
  const simGrid = document.getElementById("pdpSimilarGrid");
  if (simGrid) {
    let similar = state.products.filter(x => x.id !== p.id && x.category === p.category);
    if (similar.length < 4) {
      const others = state.products.filter(x => x.id !== p.id && x.category !== p.category);
      similar = [...similar, ...others];
    }
    simGrid.innerHTML = similar.slice(0, 4).map(productCardHTML).join("");
    hydrateReadyImages(simGrid);
    observeViewportVideos(simGrid);
    initSmoothScrollReveal(simGrid);
  }

  // Auto-fill reviewer name if signed in
  const revNameInp = document.getElementById("revNameInput");
  if (revNameInp && !revNameInp.value && state.activeUser?.name) {
    revNameInp.value = state.activeUser.name;
  }

  document.getElementById("pdpReviewsSection").style.display = "block";
  hydrateReadyImages(container);
  bindPdpSwipeObserver();
  loadProductReviews(p.id);
}

/* =====================================================================
   PUBLIC PRODUCT REVIEWS ENGINE
===================================================================== */
function setReviewRating(val) {
  const inp = document.getElementById("revRatingInput");
  if (inp) inp.value = val;
  document.querySelectorAll("#reviewStarPicker .star-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx < val);
  });
}

async function loadProductReviews(productId) {
  // Show local cached reviews immediately first
  state.currentPdpReviews = state.reviews.filter(r => r.productId === productId);
  renderReviewsUI();

  // Then fetch live cloud reviews
  const res = await apiRequest(`/products/${encodeURIComponent(productId)}/reviews`, "GET");
  if (res && Array.isArray(res.reviews)) {
    state.currentPdpReviews = res.reviews;
    const otherLocal = state.reviews.filter(r => r.productId !== productId);
    state.reviews = [...res.reviews, ...otherLocal];
    saveLS(STORAGE_KEYS.REVIEWS, state.reviews);
    renderReviewsUI();
  }
}

function renderReviewsUI() {
  const reviews = state.currentPdpReviews || [];
  const count = reviews.length;
  const avg = count ? (reviews.reduce((s, r) => s + Number(r.rating), 0) / count) : 0;
  const avgStr = count ? avg.toFixed(1) : "0.0";

  // Refresh Product JSON-LD with live aggregate rating
  const activeProd = state.products.find(x => x.id === state.currentPdpId);
  if (activeProd) updateProductSeoAndSchema(activeProd, reviews);

  // Update top rating chip on PDP
  const topChip = document.getElementById("pdpTopRatingChip");
  if (topChip) {
    topChip.innerHTML = count
      ? `<span>★ ${avgStr}</span><span style="opacity:0.78; font-weight:500;">(${count} ${count === 1 ? "Review" : "Reviews"})</span>`
      : `<span>★ New Arrival</span><span style="opacity:0.78; font-weight:500;">(Be the first to review)</span>`;
  }

  // Summary + Star Breakdown Bars
  const sumEl = document.getElementById("pdpRatingSummary");
  if (sumEl) {
    const barsHTML = [5, 4, 3, 2, 1].map(star => {
      const c = reviews.filter(r => Number(r.rating) === star).length;
      const pct = count ? Math.round((c / count) * 100) : 0;
      return `
        <div class="rating-bar-row">
          <span>${star} ★</span>
          <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${pct}%;"></div></div>
          <span style="text-align:right;">${c}</span>
        </div>`;
    }).join("");

    sumEl.innerHTML = `
      <div class="rating-big-row">
        <div class="rating-big-num">${count ? avgStr : "—"}</div>
        <div>
          <div class="review-stars" style="font-size:1.15rem;">${"★".repeat(Math.round(avg))}${"☆".repeat(5 - Math.round(avg))}</div>
          <div style="font-size:0.82rem; color:var(--text-soft); margin-top:0.2rem;">
            Based on <strong>${count}</strong> public ${count === 1 ? "review" : "reviews"}
          </div>
        </div>
      </div>
      <div style="display:grid; gap:0.42rem;">${barsHTML}</div>
    `;
  }

  // Reviews Feed
  const listEl = document.getElementById("pdpReviewsList");
  if (listEl) {
    if (!count) {
      listEl.innerHTML = `
        <div class="lux-card" style="text-align:center; padding:2.5rem 1.4rem;">
          <div style="font-size:2rem; color:var(--gold-light); margin-bottom:0.4rem;">✦</div>
          <h3 style="font-family:var(--font-serif); font-size:1.55rem; color:#fff;">No Reviews Yet</h3>
          <p style="color:var(--text-soft); font-size:0.88rem; margin-top:0.35rem;">Be the first to share your experience with this creation using the review form.</p>
        </div>
      `;
    } else {
      listEl.innerHTML = reviews.map(r => {
        const initials = (r.customerName || "C").trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
        const stars = "★".repeat(Math.max(1, Math.min(5, Number(r.rating)))) + "☆".repeat(5 - Math.max(1, Math.min(5, Number(r.rating))));
        return `
          <article class="review-card">
            <div class="review-head">
              <div class="review-author-wrap">
                <div class="review-avatar">${escapeHTML(initials)}</div>
                <div>
                  <strong style="color:#fff; font-size:0.94rem;">${escapeHTML(r.customerName)}</strong>
                  <div style="font-size:0.72rem; color:var(--muted);">${escapeHTML(r.date || "")} • Public Client Review</div>
                </div>
              </div>
              <div class="review-stars" aria-label="${r.rating} out of 5 stars">${stars}</div>
            </div>
            <p style="color:var(--text-soft); font-size:0.9rem; line-height:1.6;">${escapeHTML(r.comment)}</p>
          </article>`;
      }).join("");
    }
  }
}

async function submitProductReview(e) {
  e.preventDefault();
  if (!state.currentPdpId) return;
  const customerName = document.getElementById("revNameInput").value.trim();
  const comment = document.getElementById("revCommentInput").value.trim();
  const rating = Number(document.getElementById("revRatingInput").value || 5);
  if (customerName.length < 2 || comment.length < 4) {
    showToast("Please enter your name and a brief review.");
    return;
  }

  const localReview = {
    id: "REV-" + Math.floor(10000 + Math.random() * 89999),
    productId: state.currentPdpId,
    customerName,
    rating,
    comment,
    date: new Date().toLocaleDateString("en-IN")
  };

  const res = await apiRequest(`/products/${encodeURIComponent(state.currentPdpId)}/reviews`, "POST", localReview);
  if (res?._error) {
    showToast(res._error);
    return;
  }
  const savedReview = res?.review || localReview;
  state.currentPdpReviews.unshift(savedReview);
  state.reviews.unshift(savedReview);
  saveLS(STORAGE_KEYS.REVIEWS, state.reviews);

  document.getElementById("revCommentInput").value = "";
  setReviewRating(5);
  renderReviewsUI();
  showToast("Thank you! Your public review is now live ★");
}

/* =====================================================================
   AUTOMATED BRANDED PDF ENGINE (RECEIPTS + WHATSAPP CATALOGUE)
===================================================================== */
function loadImageDataURL(src) {
  return new Promise((resolve) => {
    if (!src || isVideoMedia(src)) return resolve(null);
    if (src.startsWith("data:image")) return resolve(src);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        const max = 420;
        let w = img.naturalWidth || 300, h = img.naturalHeight || 300;
        if (w > max || h > max) {
          if (w > h) { h = Math.round((h * max) / w); w = max; }
          else { w = Math.round((w * max) / h); h = max; }
        }
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.84));
      } catch { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function hexToRgb(hex) {
  const h = (hex || "#6A1D30").replace("#", "");
  if (h.length !== 6) return [106, 29, 48];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function isRestrictedInAppWebView() {
  const ua = navigator.userAgent || "";
  return /Instagram|FBAN|FBAV|WhatsApp|Line\/|Snapchat|Twitter|MicroMessenger|; wv\)/i.test(ua);
}

async function saveOrSharePdfDocument(doc, filename, successMsg) {
  const inApp = isRestrictedInAppWebView();
  if (inApp) {
    try {
      const pdfBlob = doc.output("blob");
      const pdfFile = new File([pdfBlob], filename, { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [pdfFile] }) && navigator.share) {
        await navigator.share({ files: [pdfFile], title: filename });
        showToast(successMsg);
        return;
      }
      const blobUrl = URL.createObjectURL(pdfBlob);
      const win = window.open(blobUrl, "_blank", "noopener");
      if (win) {
        setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
        showToast("Opened PDF — tap Share or Save to store on your phone 📄");
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  doc.save(filename);
  showToast(successMsg);
}

async function generateOrderInvoicePDF(orderId) {
  if (!window.jspdf?.jsPDF) {
    showToast("PDF engine is still loading — please tap again in a second.");
    return;
  }
  const order = state.orders.find(o => o.id === orderId);
  if (!order) { showToast("Order record not found."); return; }

  showToast("Preparing your Branded PDF Receipt...");
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const W = 210, H = 297;

  doc.setFillColor(22, 14, 18);
  doc.rect(0, 0, W, 44, "F");
  doc.setFillColor(125, 35, 55);
  doc.rect(0, 41, W, 3, "F");
  doc.setDrawColor(212, 175, 90);
  doc.setLineWidth(0.6);
  doc.line(14, 44, W - 14, 44);

  const logoData = await loadImageDataURL("logo.png");
  if (logoData) {
    doc.addImage(logoData, "JPEG", 15, 8, 26, 26);
  } else {
    doc.setDrawColor(212, 175, 90);
    doc.circle(28, 21, 12, "S");
    doc.setTextColor(243, 220, 159);
    doc.setFont("times", "bold");
    doc.setFontSize(14);
    doc.text("DR", 28, 23, { align: "center" });
  }

  doc.setTextColor(243, 220, 159);
  doc.setFont("times", "bold");
  doc.setFontSize(22);
  doc.text("DIVINE RAY", 47, 19);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(212, 175, 90);
  doc.text("BY BHAGYASHREE  |  WHERE TRADITION MEETS ELEGANCE", 47, 25);
  doc.setTextColor(220, 210, 200);
  doc.setFontSize(8.2);
  doc.text("Jawahar Nagar Square, Akola, Maharashtra  •  WhatsApp: +91 79779 90075", 47, 32);
  doc.text("Email: Bhagyashree.rane45@gmail.com  •  IG: @divineray_by_bhagyashree", 47, 37);

  doc.setTextColor(125, 35, 55);
  doc.setFont("times", "bold");
  doc.setFontSize(17);
  doc.text("OFFICIAL BOUTIQUE RECEIPT", 14, 57);

  doc.setFillColor(250, 246, 240);
  doc.setDrawColor(212, 175, 90);
  doc.setLineWidth(0.35);
  doc.roundedRect(14, 62, 88, 34, 3, 3, "FD");
  doc.roundedRect(108, 62, 88, 34, 3, 3, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(125, 35, 55);
  doc.text("CLIENT DETAILS", 18, 69);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(35, 25, 30);
  doc.setFontSize(9.5);
  doc.text(order.customerName || "-", 18, 75);
  doc.setFontSize(8.5);
  doc.text(`Phone: ${order.customerPhone || "-"}`, 18, 81);
  doc.text(`Email: ${order.customerEmail || "-"}`, 18, 86);
  const addrLines = doc.splitTextToSize(`Address: ${order.address || "-"}`, 80);
  doc.text(addrLines[0] || "", 18, 91.5);

  doc.setFont("helvetica", "bold");
  doc.setTextColor(125, 35, 55);
  doc.text("ORDER SUMMARY", 112, 69);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(35, 25, 30);
  doc.text(`Order ID: ${order.id}`, 112, 75);
  doc.text(`Date: ${order.date}   |   Status: ${order.status}`, 112, 81);
  doc.text(`Delivery: ${order.deliveryMode}`, 112, 86);
  const paySummary = order.razorpayPaymentId
    ? `${order.paymentStatus || "Paid"} (${order.razorpayPaymentId})`
    : `${order.paymentMode} (${order.paymentStatus || "Unpaid"})`;
  doc.text(`Payment: ${paySummary}`.slice(0, 46), 112, 91.5);

  let y = 106;
  doc.setFillColor(125, 35, 55);
  doc.rect(14, y, W - 28, 9, "F");
  doc.setTextColor(255, 248, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  doc.text("#", 18, y + 6);
  doc.text("SIGNATURE CREATION", 28, y + 6);
  doc.text("QTY", 128, y + 6, { align: "center" });
  doc.text("RATE", 156, y + 6, { align: "right" });
  doc.text("AMOUNT", 192, y + 6, { align: "right" });
  y += 9;

  doc.setFont("helvetica", "normal");
  doc.setTextColor(35, 25, 30);
  order.items.forEach((item, idx) => {
    if (idx % 2 === 1) {
      doc.setFillColor(250, 247, 243);
      doc.rect(14, y, W - 28, 9.5, "F");
    }
    const lineAmt = Number(item.price) * Number(item.qty);
    doc.setFontSize(9.2);
    doc.text(String(idx + 1), 18, y + 6.3);
    doc.text(String(item.name).slice(0, 44), 28, y + 6.3);
    doc.text(String(item.qty), 128, y + 6.3, { align: "center" });
    doc.text(`Rs. ${Number(item.price).toLocaleString("en-IN")}`, 156, y + 6.3, { align: "right" });
    doc.text(`Rs. ${lineAmt.toLocaleString("en-IN")}`, 192, y + 6.3, { align: "right" });
    doc.setDrawColor(232, 224, 212);
    doc.line(14, y + 9.5, W - 14, y + 9.5);
    y += 9.5;
  });

  y += 6;
  doc.setFontSize(9.5);
  doc.setTextColor(70, 55, 60);
  doc.text("Subtotal:", 152, y, { align: "right" });
  doc.text(`Rs. ${Number(order.subtotal).toLocaleString("en-IN")}`, 192, y, { align: "right" });
  if (Number(order.discount) > 0) {
    y += 6.5;
    doc.setTextColor(26, 130, 74);
    doc.text("Privilege Discount (DIVINE10):", 152, y, { align: "right" });
    doc.text(`- Rs. ${Number(order.discount).toLocaleString("en-IN")}`, 192, y, { align: "right" });
  }
  y += 5;
  doc.setFillColor(22, 14, 18);
  doc.roundedRect(118, y, 78, 12, 2.5, 2.5, "F");
  doc.setTextColor(243, 220, 159);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("TOTAL PAYABLE", 123, y + 7.6);
  doc.text(`Rs. ${Number(order.total).toLocaleString("en-IN")}`, 192, y + 7.6, { align: "right" });

  y = Math.max(y + 22, 188);
  doc.setFillColor(250, 246, 240);
  doc.setDrawColor(212, 175, 90);
  doc.roundedRect(14, y, W - 28, 38, 3, 3, "FD");
  doc.setTextColor(125, 35, 55);
  doc.setFont("times", "bold");
  doc.setFontSize(12);
  doc.text("ATELIER FABRIC CARE CARD", 19, y + 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.4);
  doc.setTextColor(45, 35, 40);
  [
    "• Heritage Silks (Paithani, Patola, Katan, Mashru, Tussar): Strict Dry Clean only. Store wrapped in breathable white muslin cloth.",
    "• Refold silk weaves every 3-4 months along opposite creases to protect delicate zari threads.",
    "• Mul Cotton, Maheshwari & Bagru Prints: Gentle cold hand wash separately with mild liquid detergent; dry in shade.",
    "• Avoid spraying perfumes or deodorants directly onto zari borders or handcrafted prints."
  ].forEach((tip, i) => doc.text(tip, 19, y + 15 + i * 5.6));

  y += 44;
  doc.setFillColor(125, 35, 55);
  doc.roundedRect(14, y, W - 28, 18, 3, 3, "F");
  doc.setTextColor(243, 220, 159);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.2);
  doc.text("POLICY STAMP: STRICT NO RETURN, NO EXCHANGE POLICY ACKNOWLEDGED", W / 2, y + 7.5, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(250, 242, 232);
  doc.setFontSize(8);
  doc.text("Every piece is quality-inspected before pickup or dispatch. Thank you for cherishing handmade elegance.", W / 2, y + 13.5, { align: "center" });

  doc.setDrawColor(212, 175, 90);
  doc.line(14, H - 16, W - 14, H - 16);
  doc.setTextColor(120, 100, 105);
  doc.setFontSize(8);
  doc.text("Divine Ray by Bhagyashree  •  Jawahar Nagar Square, Akola  •  WhatsApp 7977990075", W / 2, H - 10, { align: "center" });

  await saveOrSharePdfDocument(doc, `DivineRay_Receipt_${order.id}.pdf`, `Downloaded Receipt for ${order.id} 📄`);
}

async function generateWhatsappCataloguePDF() {
  if (!window.jspdf?.jsPDF) {
    showToast("PDF engine is still loading — please tap again in a second.");
    return;
  }
  const available = state.products.filter(p => p.stock !== "Out of Stock");
  if (!available.length) { showToast("No in-stock products available to export."); return; }

  showToast(`Building WhatsApp Catalogue PDF (${available.length} pieces)...`);
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const W = 210, H = 297;

  doc.setFillColor(16, 9, 13);
  doc.rect(0, 0, W, H, "F");
  doc.setFillColor(125, 35, 55);
  doc.rect(0, 0, W, 14, "F");
  doc.rect(0, H - 14, W, 14, "F");
  doc.setDrawColor(212, 175, 90);
  doc.setLineWidth(0.8);
  doc.rect(12, 22, W - 24, H - 44, "S");
  doc.setLineWidth(0.25);
  doc.rect(15, 25, W - 30, H - 50, "S");

  const logoData = await loadImageDataURL("logo.png");
  if (logoData) {
    doc.addImage(logoData, "JPEG", W / 2 - 22, 48, 44, 44);
  } else {
    doc.setDrawColor(212, 175, 90);
    doc.circle(W / 2, 70, 20, "S");
    doc.setTextColor(243, 220, 159);
    doc.setFont("times", "bold");
    doc.setFontSize(22);
    doc.text("DR", W / 2, 73, { align: "center" });
  }

  doc.setTextColor(243, 220, 159);
  doc.setFont("times", "bold");
  doc.setFontSize(38);
  doc.text("DIVINE RAY", W / 2, 114, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(212, 175, 90);
  doc.text("B Y   B H A G Y A S H R E E", W / 2, 124, { align: "center" });
  doc.setFont("times", "italic");
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('"Where Tradition Meets Elegance"', W / 2, 142, { align: "center" });

  doc.setFillColor(125, 35, 55);
  doc.roundedRect(45, 158, 120, 16, 8, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(243, 220, 159);
  const monthYear = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" }).toUpperCase();
  doc.text(`SIGNATURE COLLECTION  •  ${monthYear}`, W / 2, 168, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(235, 225, 215);
  doc.text(`${available.length} Curated Boutique Creations Available Now`, W / 2, 188, { align: "center" });
  doc.text("Book a Live WhatsApp Video Check to inspect exact shades & zari sheen.", W / 2, 196, { align: "center" });

  doc.setDrawColor(212, 175, 90);
  doc.roundedRect(32, 214, W - 64, 42, 4, 4, "S");
  doc.setTextColor(243, 220, 159);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("ORDER ON WHATSAPP:  +91 79779 90075", W / 2, 226, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(235, 225, 215);
  doc.setFontSize(9.5);
  doc.text("Atelier: Jawahar Nagar Square, Akola, Maharashtra", W / 2, 234, { align: "center" });
  doc.text("Instagram: @divineray_by_bhagyashree", W / 2, 241, { align: "center" });
  doc.setTextColor(212, 175, 90);
  doc.setFontSize(8.5);
  doc.text("Strict Boutique Policy: No Return, No Exchange", W / 2, 250, { align: "center" });

  // Use first photo (skipping video) for PDF thumbnail
  const imgCache = await Promise.all(available.map(p => {
    const firstPhoto = getProductMediaList(p).find(m => !isVideoMedia(m)) || "";
    return loadImageDataURL(firstPhoto);
  }));
  const perPage = 4;
  const totalPages = Math.ceil(available.length / perPage);

  for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
    doc.addPage();
    doc.setFillColor(250, 247, 242);
    doc.rect(0, 0, W, H, "F");

    doc.setFillColor(22, 14, 18);
    doc.rect(0, 0, W, 18, "F");
    doc.setTextColor(243, 220, 159);
    doc.setFont("times", "bold");
    doc.setFontSize(13);
    doc.text("DIVINE RAY BY BHAGYASHREE", 14, 11.5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(225, 215, 205);
    doc.text(`WhatsApp Lookbook  •  Page ${pageIdx + 1} of ${totalPages}`, W - 14, 11.5, { align: "right" });

    const slice = available.slice(pageIdx * perPage, (pageIdx + 1) * perPage);
    slice.forEach((p, idx) => {
      const globalIdx = pageIdx * perPage + idx;
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cardW = 88, cardH = 120;
      const x = 14 + col * (cardW + 6);
      const y = 25 + row * (cardH + 7);

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(212, 175, 90);
      doc.setLineWidth(0.35);
      doc.roundedRect(x, y, cardW, cardH, 3.5, 3.5, "FD");

      const imgData = imgCache[globalIdx];
      if (imgData) {
        doc.addImage(imgData, "JPEG", x + 3, y + 3, cardW - 6, 58);
      } else {
        const [r, g, b] = hexToRgb(p.palette?.[0] || "#6A1D30");
        doc.setFillColor(r, g, b);
        doc.roundedRect(x + 3, y + 3, cardW - 6, 58, 2.5, 2.5, "F");
        doc.setDrawColor(243, 220, 159);
        doc.roundedRect(x + 6, y + 6, cardW - 12, 52, 2, 2, "S");
        doc.setTextColor(243, 220, 159);
        doc.setFont("times", "bold");
        doc.setFontSize(13);
        doc.text(p.name.slice(0, 20), x + cardW / 2, y + 31, { align: "center" });
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.text(isVideoMedia(p.img || "") ? "LIVE VIDEO SHOWCASE ON WEBSITE" : "SIGNATURE BOUTIQUE EDITION", x + cardW / 2, y + 39, { align: "center" });
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(125, 35, 55);
      doc.text(p.category.toUpperCase(), x + 4, y + 67);
      doc.setTextColor(32, 130, 76);
      doc.text(p.stock.toUpperCase(), x + cardW - 4, y + 67, { align: "right" });

      doc.setFont("times", "bold");
      doc.setFontSize(14);
      doc.setTextColor(22, 14, 18);
      doc.text(p.name.slice(0, 24), x + 4, y + 74.5);

      doc.setFillColor(22, 14, 18);
      doc.roundedRect(x + 4, y + 78, 34, 8, 2, 2, "F");
      doc.setTextColor(243, 220, 159);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(`Rs. ${Number(p.price).toLocaleString("en-IN")}`, x + 21, y + 83.4, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.6);
      doc.setTextColor(100, 82, 88);
      doc.text(`Code: ${p.id}`, x + cardW - 4, y + 83.4, { align: "right" });

      doc.setTextColor(45, 35, 40);
      doc.setFontSize(7.8);
      doc.text(`Shade: ${(p.color || "Signature").slice(0, 38)}`, x + 4, y + 92);
      doc.text(`Spec: ${(p.spec || "5.5m + Blouse").slice(0, 40)}`, x + 4, y + 97);

      doc.setTextColor(80, 70, 74);
      doc.setFontSize(7.6);
      const descLines = doc.splitTextToSize(p.desc || "", cardW - 8).slice(0, 3);
      doc.text(descLines, x + 4, y + 103);
    });

    doc.setFillColor(22, 14, 18);
    doc.rect(0, H - 12, W, 12, "F");
    doc.setTextColor(243, 220, 159);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("To order or book a Live Video Preview, WhatsApp 7977990075  •  Strict No Return, No Exchange Policy", W / 2, H - 4.8, { align: "center" });
  }

  await saveOrSharePdfDocument(doc, `DivineRay_WhatsApp_Catalogue_${new Date().toISOString().slice(0, 10)}.pdf`, "WhatsApp Catalogue PDF downloaded! Ready to share 📄");
}

/* =====================================================================
   CSV EXPORT UTILITIES
===================================================================== */
function downloadCSV(filename, headers, rows) {
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(","), ...rows.map(r => r.map(esc).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast(`Exported ${filename} 📊`);
}

function exportOrdersCSV() {
  if (!state.orders.length) { showToast("No orders to export."); return; }
  downloadCSV(
    `DivineRay_Orders_${new Date().toISOString().slice(0, 10)}.csv`,
    ["Order ID", "Date", "Customer Name", "Phone", "Email", "Address", "Delivery", "Payment", "Items", "Subtotal", "Discount", "Total (INR)", "Status"],
    state.orders.map(o => [
      o.id, o.date, o.customerName, o.customerPhone, o.customerEmail, o.address,
      o.deliveryMode, o.paymentMode, o.items.map(i => `${i.name} x${i.qty}`).join(" | "),
      o.subtotal, o.discount, o.total, o.status
    ])
  );
}

function exportCustomersCSV() {
  if (!state.customers.length) { showToast("No customers to export."); return; }
  downloadCSV(
    `DivineRay_Customers_${new Date().toISOString().slice(0, 10)}.csv`,
    ["Name", "Email", "Phone", "Address", "Joined Date"],
    state.customers.map(c => [c.name, c.email, c.phone, c.address || "", c.joined || ""])
  );
}

/* =====================================================================
   PRODUCT CARDS (LINK TO product.html?id=...), HOME & SHOP LOGIC
===================================================================== */
function productCardHTML(p, cardIdx = 99) {
  const wished = state.wishlist.includes(p.id);
  const isOut = p.stock === "Out of Stock";
  const mediaList = getProductMediaList(p);
  const hasVideo = mediaList.some(isVideoMedia);
  const mediaBadge = mediaList.length > 1
    ? `<span class="product-media-count">${hasVideo ? "▶ " : "📷 "}${mediaList.length} Views</span>`
    : (hasVideo ? `<span class="product-media-count">▶ Video</span>` : "");
  const ratingBadge = (p.reviewCount > 0 && p.avgRating > 0)
    ? `<span class="card-rating-pill">★ ${Number(p.avgRating).toFixed(1)} (${p.reviewCount})</span>`
    : "";
  const url = productUrl(p.id);
  const firstMedia = mediaList[0] || "";
  const cardBgStyle = getInstantMediaBackdropStyle(firstMedia, "card");
  const isAboveFold = typeof cardIdx === "number" && cardIdx < 16;

  return `
    <article class="product-card">
      <div class="product-media"${cardBgStyle}>
        <a class="product-media-link" href="${url}" aria-label="View ${escapeHTML(p.name)}">
          ${renderProductMedia(p, "card", isAboveFold)}
        </a>
        <span class="product-cat-tag">${escapeHTML(p.category)}</span>
        <button class="wish-btn ${wished ? "active" : ""}" data-wish-id="${p.id}" onclick="toggleWishlist('${p.id}')" title="Save to Wishlist" aria-label="Save ${escapeHTML(p.name)}">${wished ? "♥" : "♡"}</button>
        ${mediaBadge}
        ${ratingBadge}
      </div>
      <div class="product-body">
        <a class="product-title-link" href="${url}">
          <h3 class="product-title">${escapeHTML(p.name)}</h3>
        </a>
        <p class="product-desc">${escapeHTML(p.desc)}</p>
        <div class="product-meta">
          <span class="price">₹${Number(p.price).toLocaleString("en-IN")}</span>
          <span class="stock-pill ${isOut ? "out" : ""}">${escapeHTML(p.stock)}</span>
        </div>
        <div class="product-btns">
          <a class="btn btn-outline btn-sm" href="${url}">View Details</a>
          <button class="btn btn-primary btn-sm" ${isOut ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""} onclick="addToCart('${p.id}')">${isOut ? "Sold Out" : "Add to Bag"}</button>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const featuredEl = document.getElementById("featuredGrid");
  if (featuredEl) {
    const featured = state.products.filter(p => p.featured).slice(0, 4);
    featuredEl.innerHTML = (featured.length ? featured : state.products.slice(0, 4)).map(productCardHTML).join("");
    hydrateReadyImages(featuredEl);
    observeViewportVideos(featuredEl);
    initSmoothScrollReveal(featuredEl);
  }
  const heroSlot = document.getElementById("heroArtSlot");
  if (heroSlot) {
    const heroProd = state.products.find(p => p.name.toLowerCase().includes("paithani")) || state.products[0];
    if (heroProd) {
      heroSlot.style.backgroundImage = "";
      heroSlot.innerHTML = `<a href="${productUrl(heroProd.id)}" style="display:block;width:100%;height:100%;">${renderProductMedia(heroProd, "hero")}</a>`;
      hydrateReadyImages(heroSlot);
    }
  }
}

function rebuildCategoryChips() {
  const box = document.getElementById("categoryChips");
  if (!box) return;
  const cats = ["All", ...new Set(state.products.map(p => p.category))];
  box.innerHTML = cats.map(c =>
    `<button class="chip ${state.activeCategory === c ? "active" : ""}" onclick="setCategory('${escapeHTML(c)}')">${escapeHTML(c)}</button>`
  ).join("");
}

function setCategory(cat) { state.activeCategory = cat; rebuildCategoryChips(); renderShop(); }

function updatePriceFilter(val) {
  state.maxPriceFilter = Number(val);
  const lbl = document.getElementById("priceRangeVal");
  if (lbl) lbl.textContent = `Up to ₹${state.maxPriceFilter.toLocaleString("en-IN")}`;
  renderShop();
}

function renderShop() {
  const grid = document.getElementById("shopGrid");
  if (!grid) return;
  rebuildCategoryChips();
  const q = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  const sort = document.getElementById("sortSelect")?.value || "featured";
  let list = state.products.filter(p => {
    const matchCat = state.activeCategory === "All" || p.category === state.activeCategory;
    const matchPrice = Number(p.price) <= state.maxPriceFilter;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchPrice && matchQ;
  });
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  else if (sort === "high") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  const countLbl = document.getElementById("shopResultCount");
  if (countLbl) countLbl.textContent = `Showing ${list.length} of ${state.products.length} signature pieces`;

  grid.innerHTML = list.length
    ? list.map(productCardHTML).join("")
    : `<div class="lux-card" style="grid-column:1/-1; text-align:center;">No pieces match your current filter. Try adjusting your search or price slider.</div>`;
  hydrateReadyImages(grid);
  observeViewportVideos(grid);
  initSmoothScrollReveal(grid);
}

function openQuickView(id) {
  location.href = productUrl(id);
}

/* =====================================================================
   FIREBASE PHONE AUTH — ONE-TIME MOBILE OTP VERIFICATION ENGINE
   Lazy-loads Firebase Compat SDK only when needed (works on ALL pages)
===================================================================== */
const otpState = {
  account: { phone: "", otpSent: false, verified: false, idToken: "", confirmationResult: null, previewCode: "", resendUntil: 0, timerId: null },
  cart:    { phone: "", otpSent: false, verified: false, idToken: "", confirmationResult: null, previewCode: "", resendUntil: 0, timerId: null }
};

let _firebaseSdkPromise = null;
function loadExternalScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

async function ensureFirebaseAuthLoaded() {
  if (!_firebaseSdkPromise) {
    _firebaseSdkPromise = (async () => {
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
      await loadExternalScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js");
      if (!window.firebase) throw new Error("Firebase SDK unavailable.");
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp({
          apiKey: FIREBASE_CONFIG.apiKey,
          authDomain: FIREBASE_CONFIG.authDomain,
          projectId: FIREBASE_CONFIG.projectId,
          storageBucket: FIREBASE_CONFIG.storageBucket,
          messagingSenderId: FIREBASE_CONFIG.messagingSenderId,
          appId: FIREBASE_CONFIG.appId
        });
      }
      window.firebase.auth().useDeviceLanguage();
      return window.firebase.auth();
    })().catch(err => {
      _firebaseSdkPromise = null;
      throw err;
    });
  }
  return _firebaseSdkPromise;
}

function getFreshRecaptchaVerifier() {
  try {
    if (window._fbRecaptchaVerifier) {
      window._fbRecaptchaVerifier.clear();
      window._fbRecaptchaVerifier = null;
    }
  } catch {}
  const host = document.getElementById("firebaseRecaptchaContainer");
  if (!host) throw new Error("Missing reCAPTCHA mount element.");
  host.innerHTML = '<div id="fbRecaptchaMount"></div>';
  window._fbRecaptchaVerifier = new window.firebase.auth.RecaptchaVerifier("fbRecaptchaMount", {
    size: "invisible",
    callback: () => {},
    "expired-callback": () => {
      showToast("Security check expired. Please tap Send OTP again.");
    }
  });
  return window._fbRecaptchaVerifier;
}

function getOtpElementIds(ctx) {
  const isCart = ctx === "cart";
  return {
    phoneId: isCart ? "cartRegPhone" : "regPhone",
    emailId: isCart ? "cartRegEmail" : "regEmail",
    sendBtnId: isCart ? "cartSendOtpBtn" : "accountSendOtpBtn",
    statusId: isCart ? "cartOtpStatus" : "accountOtpStatus",
    boxId: isCart ? "cartOtpBox" : "accountOtpBox",
    targetId: isCart ? "cartOtpTarget" : "accountOtpTarget",
    codeId: isCart ? "cartOtpCode" : "accountOtpCode",
    verifyBtnId: isCart ? "cartVerifyOtpBtn" : "accountVerifyOtpBtn",
    timerId: isCart ? "cartOtpTimerText" : "accountOtpTimerText",
    resendBtnId: isCart ? "cartResendOtpBtn" : "accountResendOtpBtn",
    submitBtnId: isCart ? "cartCreateSubmitBtn" : "accountCreateSubmitBtn"
  };
}

function startOtpResendTimer(ctx, seconds = 60) {
  const st = otpState[ctx];
  if (st.timerId) clearInterval(st.timerId);
  st.resendUntil = Date.now() + seconds * 1000;
  const tick = () => {
    const ids = getOtpElementIds(ctx);
    const left = Math.max(0, Math.ceil((st.resendUntil - Date.now()) / 1000));
    const timerEl = document.getElementById(ids.timerId);
    const resendBtn = document.getElementById(ids.resendBtnId);
    if (left > 0) {
      if (timerEl) timerEl.textContent = `Resend available in ${left}s`;
      if (resendBtn) { resendBtn.disabled = true; resendBtn.textContent = `Resend (${left}s)`; }
    } else {
      clearInterval(st.timerId);
      st.timerId = null;
      if (timerEl) timerEl.textContent = "Didn't receive SMS? You can resend now.";
      if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
    }
  };
  tick();
  st.timerId = setInterval(tick, 1000);
}

function syncOtpUI(ctx) {
  const st = otpState[ctx];
  const ids = getOtpElementIds(ctx);
  const phoneInp = document.getElementById(ids.phoneId);
  const sendBtn = document.getElementById(ids.sendBtnId);
  const statusEl = document.getElementById(ids.statusId);
  const boxEl = document.getElementById(ids.boxId);
  const targetEl = document.getElementById(ids.targetId);
  const submitBtn = document.getElementById(ids.submitBtnId);

  if (phoneInp && st.phone && !phoneInp.value) phoneInp.value = st.phone;

  if (st.verified) {
    if (phoneInp) { phoneInp.readOnly = true; phoneInp.value = st.phone; }
    if (sendBtn) { sendBtn.style.display = "none"; }
    if (boxEl) { boxEl.style.display = "none"; }
    if (statusEl) {
      statusEl.innerHTML = `<span class="verified-phone-pill">✓ +91 ${escapeHTML(st.phone)} Verified (One-time check complete)</span>`;
    }
    if (submitBtn) {
      submitBtn.textContent = ctx === "cart" ? "✓ Create Account & Checkout" : "✓ Create Divine Ray Account";
      submitBtn.classList.remove("btn-primary");
      submitBtn.classList.add("btn-gold");
    }
  } else if (st.otpSent) {
    if (phoneInp) { phoneInp.readOnly = true; phoneInp.value = st.phone; }
    if (sendBtn) { sendBtn.style.display = "none"; }
    if (boxEl) { boxEl.style.display = "grid"; }
    if (targetEl) { targetEl.textContent = `+91 ${st.phone}`; }
    if (statusEl) {
      statusEl.innerHTML = !isFirebaseConfigured()
        ? `<div class="otp-setup-notice"><strong>Setup Preview Mode:</strong> Paste your Firebase keys in <code>app.js</code> for live SMS. Preview OTP: <strong>${escapeHTML(st.previewCode)}</strong></div>`
        : "";
    }
    if (submitBtn) {
      submitBtn.textContent = ctx === "cart" ? "Verify OTP Above to Checkout" : "Verify Mobile OTP & Create Account";
    }
  } else {
    if (phoneInp) { phoneInp.readOnly = false; }
    if (sendBtn) { sendBtn.style.display = "inline-flex"; sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
    if (boxEl) { boxEl.style.display = "none"; }
    if (statusEl) {
      statusEl.innerHTML = !isFirebaseConfigured()
        ? `<div class="otp-setup-notice">Firebase keys not added yet — tap <strong>Send OTP</strong> to preview the flow, or add your Firebase config in <code>app.js</code> for live SMS.</div>`
        : "";
    }
    if (submitBtn) {
      submitBtn.textContent = ctx === "cart" ? "Verify Mobile OTP & Checkout" : "Verify Mobile OTP & Create Account";
    }
  }
}

function onSignupPhoneInput(ctx, rawVal) {
  const st = otpState[ctx];
  const digits = String(rawVal || "").replace(/\D/g, "").slice(0, 10);
  const ids = getOtpElementIds(ctx);
  const inp = document.getElementById(ids.phoneId);
  if (inp && inp.value !== digits) inp.value = digits;
  if (st.verified && st.phone !== digits) {
    resetSignupOtp(ctx, false);
  }
}

function resetSignupOtp(ctx, focusInput = true) {
  const st = otpState[ctx];
  if (st.timerId) clearInterval(st.timerId);
  st.phone = "";
  st.otpSent = false;
  st.verified = false;
  st.idToken = "";
  st.confirmationResult = null;
  st.previewCode = "";
  st.resendUntil = 0;
  st.timerId = null;
  syncOtpUI(ctx);
  if (focusInput) {
    const ids = getOtpElementIds(ctx);
    const inp = document.getElementById(ids.phoneId);
    if (inp) { inp.readOnly = false; inp.focus(); }
  }
}

async function sendSignupOtp(ctx, isResend = false) {
  const st = otpState[ctx];
  const ids = getOtpElementIds(ctx);
  const rawPhone = document.getElementById(ids.phoneId)?.value || st.phone;
  const rawEmail = (document.getElementById(ids.emailId)?.value || "").trim().toLowerCase();
  const phone10 = normalizeIndianPhone(rawPhone);

  if (!phone10) {
    showToast("Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).");
    document.getElementById(ids.phoneId)?.focus();
    return;
  }

  if (isResend && Date.now() < st.resendUntil) return;

  const sendBtn = document.getElementById(ids.sendBtnId);
  const resendBtn = document.getElementById(ids.resendBtnId);
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = "Checking..."; }
  if (resendBtn) { resendBtn.disabled = true; resendBtn.textContent = "Sending..."; }

  // 1. Check duplicate email / mobile BEFORE consuming a free Firebase SMS credit
  if (isCloudConfigured()) {
    const avail = await apiRequest("/customers/check-availability", "POST", { email: rawEmail, phone: phone10 });
    if (avail?._status === 409) {
      showToast(avail._error || "This mobile number or email is already registered. Please Sign In.");
      if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
      if (ctx === "account") switchAuthTab("login");
      else switchCartAuthMode("login");
      return;
    }
  } else {
    const dupPhone = state.customers.some(c => normalizeIndianPhone(c.phone) === phone10);
    if (dupPhone) {
      showToast("This mobile number is already registered. Please Sign In.");
      if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
      return;
    }
  }

  // 2. Setup Preview Mode (only while FIREBASE_CONFIG still has placeholder keys)
  if (!isFirebaseConfigured()) {
    st.phone = phone10;
    st.otpSent = true;
    st.verified = false;
    st.previewCode = String(Math.floor(100000 + Math.random() * 900000));
    syncOtpUI(ctx);
    startOtpResendTimer(ctx, 45);
    document.getElementById(ids.codeId)?.focus();
    showToast(`Setup Preview OTP for +91 ${phone10}: ${st.previewCode}`);
    return;
  }

  // 3. Live Firebase Phone Auth SMS OTP
  try {
    if (sendBtn) sendBtn.textContent = "Sending SMS...";
    const auth = await ensureFirebaseAuthLoaded();
    const verifier = getFreshRecaptchaVerifier();
    const confirmation = await auth.signInWithPhoneNumber(`+91${phone10}`, verifier);
    st.phone = phone10;
    st.otpSent = true;
    st.verified = false;
    st.confirmationResult = confirmation;
    syncOtpUI(ctx);
    startOtpResendTimer(ctx, 60);
    document.getElementById(ids.codeId)?.focus();
    showToast(`6-digit SMS OTP sent to +91 ${phone10} 📲`);
  } catch (err) {
    console.error("Firebase Phone Auth Error:", err);
    const code = err?.code || "";
    if (code === "auth/too-many-requests") showToast("Too many OTP attempts. Please wait a few minutes.");
    else if (code === "auth/invalid-phone-number") showToast("Invalid Indian mobile number. Please check digits.");
    else if (code === "auth/quota-exceeded") showToast("Daily SMS limit reached. Please try again later or WhatsApp 7977990075.");
    else if (code === "auth/unauthorized-domain") showToast("Add your GitHub domain in Firebase Auth → Settings → Authorized domains.");
    else showToast(err?.message || "Could not send OTP right now. Please try again.");
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
    if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
  }
}

async function verifySignupOtp(ctx) {
  const st = otpState[ctx];
  const ids = getOtpElementIds(ctx);
  const code = (document.getElementById(ids.codeId)?.value || "").replace(/\D/g, "");
  if (code.length !== 6) {
    showToast("Please enter the 6-digit OTP.");
    document.getElementById(ids.codeId)?.focus();
    return;
  }

  const verifyBtn = document.getElementById(ids.verifyBtnId);
  if (verifyBtn) { verifyBtn.disabled = true; verifyBtn.textContent = "Verifying..."; }

  // Preview mode check (only before Firebase keys are configured)
  if (!isFirebaseConfigured()) {
    if (code === st.previewCode) {
      st.verified = true;
      st.otpSent = false;
      st.idToken = "";
      if (st.timerId) clearInterval(st.timerId);
      syncOtpUI(ctx);
      showToast(`+91 ${st.phone} verified! Tap Create Account to finish.`);
    } else {
      showToast("Incorrect OTP code. Please try again.");
      if (verifyBtn) { verifyBtn.disabled = false; verifyBtn.textContent = "Verify OTP"; }
    }
    return;
  }

  // Live Firebase OTP Confirmation
  try {
    if (!st.confirmationResult) {
      showToast("OTP session expired. Please tap Resend OTP.");
      if (verifyBtn) { verifyBtn.disabled = false; verifyBtn.textContent = "Verify OTP"; }
      return;
    }
    const cred = await st.confirmationResult.confirm(code);
    const idToken = await cred.user.getIdToken();
    try { await window.firebase.auth().signOut(); } catch {}

    st.verified = true;
    st.otpSent = false;
    st.idToken = idToken;
    st.confirmationResult = null;
    if (st.timerId) clearInterval(st.timerId);
    syncOtpUI(ctx);
    showToast(`Mobile +91 ${st.phone} verified ✓ Tap Create Account to complete.`);
  } catch (err) {
    console.error("Firebase OTP Verify Error:", err);
    const c = err?.code || "";
    if (c === "auth/invalid-verification-code") showToast("Incorrect 6-digit OTP. Please check your SMS.");
    else if (c === "auth/code-expired") showToast("OTP expired. Tap Resend OTP for a new code.");
    else showToast("Verification failed. Please try again.");
    if (verifyBtn) { verifyBtn.disabled = false; verifyBtn.textContent = "Verify OTP"; }
  }
}

/* =====================================================================
   PRIVATE PER-ACCOUNT WISHLIST, SHOPPING BAG & AUTH-GATED CHECKOUT
===================================================================== */
function toggleWishlist(id) {
  if (state.wishlist.includes(id)) { state.wishlist = state.wishlist.filter(x => x !== id); showToast("Removed from Wishlist"); }
  else { state.wishlist.push(id); showToast("Saved to Wishlist ♡"); }
  persistUserBag(true);
  updateHeaderBadges();
  syncWishlistButtonsInDOM();
  if (state.currentPage === "account") renderAccountView();
}

function addToCart(id) {
  const p = state.products.find(x => x.id === id);
  if (!p || p.stock === "Out of Stock") return;
  const existing = state.cart.find(c => c.id === id);
  if (existing) { existing.qty += 1; existing.price = p.price; existing.name = p.name; }
  else state.cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  persistUserBag(true);
  updateHeaderBadges();
  showToast(`Added ${p.name} to your Shopping Bag`);
  openCart();
}

function changeCartQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(c => c.id !== id);
  persistUserBag(true);
  updateHeaderBadges();
  renderCart();
}

function applyCoupon() {
  const code = (document.getElementById("couponInput")?.value || "").trim().toUpperCase();
  if (code === "DIVINE10") { state.couponApplied = true; showToast("Coupon DIVINE10 applied — 10% off!"); renderCart(); }
  else showToast("Invalid code. Try DIVINE10 for 10% off.");
}

function openCart(showAuthImmediately = false) {
  if (showAuthImmediately && !state.activeUser) state.cartAuthPromptOpen = true;
  renderCart();
  document.getElementById("overlay")?.classList.add("open");
  document.getElementById("cartDrawer")?.classList.add("open");
}

function proceedToBuyFromCart() {
  if (!state.activeUser) {
    state.cartAuthPromptOpen = true;
    renderCart();
    setTimeout(() => {
      document.getElementById("cartAuthGate")?.scrollIntoView({ behavior: "smooth", block: "start" });
      document.getElementById("cartLoginEmail")?.focus();
    }, 80);
    showToast("Please sign in or create an account to proceed to checkout.");
    return;
  }
  document.getElementById("checkoutForm")?.requestSubmit();
}

function switchCartAuthMode(mode) {
  state.cartAuthMode = mode;
  renderCart();
  setTimeout(() => {
    document.getElementById("cartAuthGate")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 40);
}

async function handleCartInlineLogin(e) {
  e.preventDefault();
  const email = (document.getElementById("cartLoginEmail")?.value || "").trim().toLowerCase();
  const password = document.getElementById("cartLoginPass")?.value || "";
  if (!email || !password) {
    showToast("Please enter both email and password.");
    return;
  }

  const cloudRes = await apiRequest("/customers/login", "POST", { email, password });
  if (cloudRes && cloudRes.user) {
    state.activeUser = cloudRes.user;
    saveLS(STORAGE_KEYS.USER, cloudRes.user);
    state.cartAuthPromptOpen = false;
    await activateCustomerBagOnSignIn(cloudRes.user, cloudRes.cart, cloudRes.wishlist);
    renderSiteHeader();
    showToast(`Signed in as ${cloudRes.user.name} — ready to checkout!`);
    renderCart();
    if (state.currentPage === "account") { renderAccountView(); syncCustomerOrders(); }
    return;
  }
  if (cloudRes?._error) {
    showToast(cloudRes._error);
    return;
  }
  showToast("Unable to reach the sign-in server. Please check your connection and try again.");
}

async function handleCartInlineRegister(e) {
  e.preventDefault();
  const email = (document.getElementById("cartRegEmail")?.value || "").trim().toLowerCase();
  const phone10 = normalizeIndianPhone(document.getElementById("cartRegPhone")?.value);
  const password = document.getElementById("cartRegPass")?.value || "";
  const confirmPass = document.getElementById("cartRegPassConfirm")?.value || "";

  if (!phone10) {
    showToast("Please enter a valid 10-digit Indian mobile number.");
    document.getElementById("cartRegPhone")?.focus();
    return;
  }
  if (password.length < 6) {
    showToast("Password must be at least 6 characters long.");
    document.getElementById("cartRegPass")?.focus();
    return;
  }
  if (password !== confirmPass) {
    showToast("Passwords do not match. Please re-enter.");
    document.getElementById("cartRegPassConfirm")?.focus();
    return;
  }

  const otp = otpState.cart;
  if (!otp.verified || otp.phone !== phone10) {
    if (!otp.otpSent) {
      await sendSignupOtp("cart");
    } else {
      showToast("Please enter and verify the 6-digit SMS OTP first.");
      document.getElementById("cartOtpCode")?.focus();
    }
    return;
  }

  const user = {
    name: document.getElementById("cartRegName").value.trim(),
    email,
    phone: phone10,
    phoneVerified: true,
    firebaseIdToken: otp.idToken,
    address: document.getElementById("cartRegAddress").value.trim(),
    password,
    joined: new Date().toLocaleDateString("en-IN"),
    cart: state.cart,
    wishlist: state.wishlist
  };
  const cloudRes = await apiRequest("/customers/register", "POST", user);
  if (cloudRes?._status === 409) {
    showToast(cloudRes._error || "Account already registered. Switching to Sign In.");
    switchCartAuthMode("login");
    return;
  }
  if (cloudRes?._error) {
    showToast(cloudRes._error);
    return;
  }
  if (!cloudRes) {
    showToast("Unable to connect to the registration server. Please try again.");
    return;
  }

  const savedUser = cloudRes.user || { ...user, password: "", firebaseIdToken: undefined };
  state.activeUser = savedUser;
  saveLS(STORAGE_KEYS.USER, savedUser);
  resetSignupOtp("cart", false);
  state.cartAuthPromptOpen = false;
  await activateCustomerBagOnSignIn(savedUser, cloudRes.cart, cloudRes.wishlist);
  renderSiteHeader();
  showToast(`Account verified & created! Welcome, ${savedUser.name}.`);
  renderCart();
  if (state.currentPage === "account") renderAccountView();
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const foot = document.getElementById("cartFooter");
  if (!body || !foot) return;

  if (!state.cart.length) {
    body.innerHTML = `<div style="text-align:center; padding:3rem 1rem;"><div style="font-size:2.4rem; margin-bottom:0.6rem;">🛍</div><h3 style="font-family:var(--font-serif); font-size:1.65rem; color:#fff;">Your Shopping Bag is Empty</h3><p style="color:var(--text-soft); font-size:0.88rem; margin:0.5rem 0 1.4rem;">Explore our signature collection crafted for timeless grace.</p><a class="btn btn-primary btn-sm" href="shop.html">Explore Collection</a></div>`;
    foot.innerHTML = "";
    return;
  }

  state.cart.forEach(c => { const live = state.products.find(p => p.id === c.id); if (live) { c.price = live.price; c.name = live.name; } });
  const subtotal = state.cart.reduce((s, i) => s + Number(i.price) * i.qty, 0);
  const discount = state.couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const accountBanner = state.activeUser
    ? `<div class="cart-account-pill">
         <span>🔒 Private Bag for <strong>${escapeHTML(state.activeUser.name)}</strong></span>
         <button type="button" style="background:none;border:none;color:var(--gold-light);font-size:0.72rem;cursor:pointer;text-decoration:underline;" onclick="logoutCustomer()">Sign Out</button>
       </div>`
    : `<div class="cart-account-pill">
         <span>Guest Bag • <strong>Sign in to buy</strong></span>
         <button type="button" style="background:none;border:none;color:var(--gold-light);font-size:0.72rem;cursor:pointer;text-decoration:underline;" onclick="proceedToBuyFromCart()">Sign In</button>
       </div>`;

  const checkoutOrAuthBlock = state.activeUser
    ? `<div class="lux-card" style="padding:1.1rem; margin-top:0.8rem;">
        <h4 style="font-family:var(--font-serif); font-size:1.3rem; color:#fff; margin-bottom:0.8rem;">Checkout Details</h4>
        <form id="checkoutForm" onsubmit="placeOrder(event)">
          <div class="form-group"><input class="input-field" id="chkName" required placeholder="Full Name *" value="${escapeHTML(state.activeUser.name || "")}" /></div>
          <div class="form-group"><input class="input-field" id="chkPhone" required placeholder="Mobile / WhatsApp Number *" value="${escapeHTML(state.activeUser.phone || "")}" /></div>
          <div class="form-group"><input class="input-field" type="email" id="chkEmail" required placeholder="Email Address *" value="${escapeHTML(state.activeUser.email || "")}" /></div>
          <div class="form-group">
            <select class="select-field" id="chkDelivery">
              <option value="Akola Store Pickup (Free)">Akola Boutique Pickup — Jawahar Nagar Sq. (Free)</option>
              <option value="Standard Courier Dispatch">Courier Delivery (Confirmed on WhatsApp)</option>
            </select>
          </div>
          <div class="form-group"><input class="input-field" id="chkAddress" required placeholder="Full Delivery Address / Akola Area *" value="${escapeHTML(state.activeUser.address || "")}" /></div>
          <div class="form-group">
            <select class="select-field" id="chkPayment" onchange="updateCheckoutPayButtonLabel()">
              <option value="Razorpay Online (UPI / Card / NetBanking)">Pay Online via Razorpay (UPI / Card / NetBanking)</option>
              <option value="Pay at Akola Store">Pay at Jawahar Nagar Square Boutique</option>
              <option value="UPI / WhatsApp Confirmation">Confirm Manually via WhatsApp (7977990075)</option>
            </select>
          </div>
          <div id="rzpCheckoutError"></div>
          <label style="display:flex; gap:0.55rem; align-items:flex-start; font-size:0.79rem; color:var(--text); background:rgba(168,50,75,0.2); padding:0.7rem; border-radius:12px; border:1px solid rgba(243,220,159,0.3); cursor:pointer;">
            <input type="checkbox" id="chkPolicy" required style="margin-top:3px; accent-color:var(--gold);" />
            <span>I agree to Divine Ray's <a href="terms.html" target="_blank" style="color:var(--gold-light); text-decoration:underline;">Terms & Conditions</a>, <a href="privacy.html" target="_blank" style="color:var(--gold-light); text-decoration:underline;">Privacy Policy</a>, and <a href="refund.html" target="_blank" style="color:var(--gold-light); text-decoration:underline;">Cancellation & Refund Policy</a> (Strict No Return, No Exchange).</span>
          </label>
        </form>
      </div>`
    : (state.cartAuthPromptOpen
        ? `<div class="cart-auth-gate" id="cartAuthGate">
            <span class="eyebrow" style="margin-bottom:0.25rem;">Account Required to Buy</span>
            <h4 style="font-family:var(--font-serif); font-size:1.45rem; color:#fff; line-height:1.15;">Sign In or Create Account</h4>
            <p style="font-size:0.8rem; color:var(--text-soft); margin-top:0.25rem;">Your bag items stay private to your account and sync across devices.</p>
            <div class="cart-auth-tabs">
              <button type="button" class="cart-auth-tab ${state.cartAuthMode === "login" ? "active" : ""}" onclick="switchCartAuthMode('login')">Sign In</button>
              <button type="button" class="cart-auth-tab ${state.cartAuthMode === "register" ? "active" : ""}" onclick="switchCartAuthMode('register')">Create Account</button>
            </div>
            ${state.cartAuthMode === "login"
              ? `<form onsubmit="handleCartInlineLogin(event)">
                   <div class="form-group"><input class="input-field" type="email" id="cartLoginEmail" required placeholder="Email Address *" autocomplete="email" /></div>
                   <div class="form-group">
                     ${passwordInputHTML("cartLoginPass", "Password *", "current-password")}
                     <div style="display:flex; justify-content:flex-end; margin-top:0.35rem;">
                       <button type="button" class="auth-text-link" onclick="switchCartAuthMode('forgot')">Forgot Password?</button>
                     </div>
                   </div>
                   <button type="submit" class="btn btn-gold btn-sm" style="width:100%;">Sign In & Continue</button>
                 </form>`
              : state.cartAuthMode === "forgot"
              ? `<div class="forgot-panel">
                   <div class="forgot-panel-head">
                     <span>Reset Password via Registered Mobile</span>
                     <button type="button" class="auth-text-link" onclick="switchCartAuthMode('login')">← Back to Sign In</button>
                   </div>
                   <div class="form-group">
                     <div class="phone-otp-row">
                       <span class="phone-prefix">+91</span>
                       <input class="input-field" id="cartForgotPhone" type="tel" inputmode="numeric" maxlength="10" placeholder="Registered 10-Digit Mobile *" oninput="onForgotPhoneInput('cart', this.value)" />
                       <button type="button" class="btn btn-outline btn-sm otp-send-btn" id="cartForgotSendBtn" onclick="sendCustomerForgotOtp('cart')">Send OTP</button>
                     </div>
                     <div id="cartForgotStatus"></div>
                     <div id="cartForgotOtpBox" class="otp-verify-box" style="display:none;">
                       <div class="otp-verify-head">
                         <span>SMS OTP for <strong id="cartForgotTarget"></strong></span>
                         <button type="button" class="otp-link-btn" onclick="resetCustomerForgot('cart')">Change</button>
                       </div>
                       <div class="otp-input-row">
                         <input class="input-field otp-code-input" id="cartForgotOtpCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="• • • • • •" />
                         <button type="button" class="btn btn-gold btn-sm" id="cartForgotVerifyBtn" onclick="verifyCustomerForgotOtp('cart')">Verify</button>
                       </div>
                       <div class="otp-verify-foot">
                         <span id="cartForgotTimerText" style="color:var(--muted);">Verify to set a new password.</span>
                         <button type="button" class="otp-link-btn" id="cartForgotResendBtn" onclick="sendCustomerForgotOtp('cart', true)" disabled>Resend OTP</button>
                       </div>
                     </div>
                   </div>
                   <form id="cartForgotResetForm" style="display:none;" onsubmit="submitCustomerResetPassword(event, 'cart')">
                     <div class="form-group">
                       ${passwordInputHTML("cartForgotNewPass", "New Password (min 6 chars) *", "new-password", "updatePasswordStrengthUI('cartForgotNewPass','cartForgotStrength'); updatePasswordMatchUI('cartForgotNewPass','cartForgotConfirmPass','cartForgotMatch')")}
                       <div id="cartForgotStrength" class="pw-strength-wrap"></div>
                     </div>
                     <div class="form-group">
                       ${passwordInputHTML("cartForgotConfirmPass", "Confirm New Password *", "new-password", "updatePasswordMatchUI('cartForgotNewPass','cartForgotConfirmPass','cartForgotMatch')")}
                       <div id="cartForgotMatch" class="pw-match-note"></div>
                     </div>
                     <button type="submit" class="btn btn-gold btn-sm" style="width:100%;">Update Password & Sign In</button>
                   </form>
                 </div>`
              : `<form onsubmit="handleCartInlineRegister(event)">
                   <div class="form-group"><input class="input-field" id="cartRegName" required placeholder="Full Name *" autocomplete="name" /></div>
                   <div class="form-group"><input class="input-field" type="email" id="cartRegEmail" required placeholder="Email Address *" autocomplete="email" /></div>
                   <div class="form-group">
                     <div class="phone-otp-row">
                       <span class="phone-prefix">+91</span>
                       <input class="input-field" id="cartRegPhone" type="tel" inputmode="numeric" maxlength="10" required placeholder="10-Digit Mobile *" oninput="onSignupPhoneInput('cart', this.value)" />
                       <button type="button" class="btn btn-outline btn-sm otp-send-btn" id="cartSendOtpBtn" onclick="sendSignupOtp('cart')">Send OTP</button>
                     </div>
                     <div id="cartOtpStatus"></div>
                     <div id="cartOtpBox" class="otp-verify-box" style="display:none;">
                       <div class="otp-verify-head">
                         <span>SMS OTP for <strong id="cartOtpTarget"></strong></span>
                         <button type="button" class="otp-link-btn" onclick="resetSignupOtp('cart')">Change</button>
                       </div>
                       <div class="otp-input-row">
                         <input class="input-field otp-code-input" id="cartOtpCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="• • • • • •" />
                         <button type="button" class="btn btn-gold btn-sm" id="cartVerifyOtpBtn" onclick="verifySignupOtp('cart')">Verify</button>
                       </div>
                       <div class="otp-verify-foot">
                         <span id="cartOtpTimerText" style="color:var(--muted);">One-time check only.</span>
                         <button type="button" class="otp-link-btn" id="cartResendOtpBtn" onclick="sendSignupOtp('cart', true)" disabled>Resend OTP</button>
                       </div>
                     </div>
                   </div>
                   <div class="form-group"><input class="input-field" id="cartRegAddress" placeholder="Delivery Address (Akola / City)" autocomplete="street-address" /></div>
                   <div class="form-group">
                     ${passwordInputHTML("cartRegPass", "Create Password (min 6 chars) *", "new-password", "updatePasswordStrengthUI('cartRegPass','cartRegStrength'); updatePasswordMatchUI('cartRegPass','cartRegPassConfirm','cartRegMatch')")}
                     <div id="cartRegStrength" class="pw-strength-wrap"></div>
                   </div>
                   <div class="form-group">
                     ${passwordInputHTML("cartRegPassConfirm", "Confirm Password *", "new-password", "updatePasswordMatchUI('cartRegPass','cartRegPassConfirm','cartRegMatch')")}
                     <div id="cartRegMatch" class="pw-match-note"></div>
                   </div>
                   <button type="submit" class="btn btn-gold btn-sm" id="cartCreateSubmitBtn" style="width:100%;">Verify Mobile OTP & Checkout</button>
                 </form>`}
          </div>`
        : `<div class="policy-alert" style="font-size:0.82rem; margin-top:0.9rem;">
             <strong>Private Checkout:</strong> Tap <strong>Proceed to Buy</strong> below to sign in or create your personal account so your bag, orders, and PDF receipts remain strictly private to you.
           </div>`);

  body.innerHTML = `
    ${accountBanner}
    ${state.cart.map(item => {
      const prod = state.products.find(p => p.id === item.id) || DEFAULT_PRODUCTS[0];
      return `
        <div class="cart-item">
          <a class="cart-thumb" href="${productUrl(item.id)}">${renderProductMedia(prod, "thumb")}</a>
          <div style="flex:1;">
            <a href="${productUrl(item.id)}" style="font-family:var(--font-serif); font-size:1.18rem; font-weight:600; color:#fff;">${escapeHTML(item.name)}</a>
            <div style="font-size:0.84rem; color:var(--gold-light); font-weight:600;">₹${Number(item.price).toLocaleString("en-IN")}</div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.45rem;">
              <div class="qty-box">
                <button onclick="changeCartQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
                <span>${item.qty}</span>
                <button onclick="changeCartQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
              </div>
              <strong style="font-size:0.88rem; color:#fff;">₹${(Number(item.price) * item.qty).toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>`;
    }).join("")}
    <div style="display:flex; gap:0.5rem; margin:1rem 0;">
      <input class="input-field" id="couponInput" placeholder="Coupon (Try DIVINE10)" value="${state.couponApplied ? "DIVINE10" : ""}" />
      <button class="btn btn-outline btn-sm" onclick="applyCoupon()">Apply</button>
    </div>
    ${checkoutOrAuthBlock}
  `;

  foot.innerHTML = `
    <div style="display:grid; gap:0.32rem; font-size:0.88rem; margin-bottom:0.85rem;">
      <div style="display:flex; justify-content:space-between;"><span>Subtotal</span><span>₹${subtotal.toLocaleString("en-IN")}</span></div>
      ${discount ? `<div style="display:flex; justify-content:space-between; color:#9CF2C4;"><span>Discount (DIVINE10)</span><span>- ₹${discount.toLocaleString("en-IN")}</span></div>` : ""}
      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:1.08rem; color:var(--gold-light); border-top:1px solid rgba(243,220,159,0.2); padding-top:0.45rem;"><span>Total Payable</span><span>₹${total.toLocaleString("en-IN")}</span></div>
    </div>
    ${state.activeUser
      ? `<button class="btn btn-gold" id="cartPaySubmitBtn" style="width:100%;" onclick="document.getElementById('checkoutForm').requestSubmit()">Pay ₹${total.toLocaleString("en-IN")} via Razorpay</button>
         <div class="rzp-trust-note" id="rzpTrustNote">🔒 Secured by Razorpay • UPI, Cards, NetBanking & Wallets</div>`
      : `<button class="btn btn-gold" style="width:100%;" onclick="proceedToBuyFromCart()">Proceed to Buy →</button>`}
  `;
  if (!state.activeUser && state.cartAuthPromptOpen && state.cartAuthMode === "register") {
    syncOtpUI("cart");
  }
  if (!state.activeUser && state.cartAuthPromptOpen && state.cartAuthMode === "forgot") {
    syncCustomerForgotUI("cart");
  }
  enhancePasswordInputs(document.getElementById("cartDrawer"));
}

let _razorpaySdkPromise = null;
function ensureRazorpayLoaded() {
  if (window.Razorpay) return Promise.resolve();
  if (!_razorpaySdkPromise) {
    _razorpaySdkPromise = loadExternalScript("https://checkout.razorpay.com/v1/checkout.js").catch(err => {
      _razorpaySdkPromise = null;
      throw err;
    });
  }
  return _razorpaySdkPromise;
}

function updateCheckoutPayButtonLabel() {
  const btn = document.getElementById("cartPaySubmitBtn");
  const note = document.getElementById("rzpTrustNote");
  const sel = document.getElementById("chkPayment");
  if (!btn || !sel) return;
  const subtotal = state.cart.reduce((s, i) => s + Number(i.price) * i.qty, 0);
  const discount = state.couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;
  if (sel.value.startsWith("Razorpay")) {
    btn.textContent = `Pay ₹${total.toLocaleString("en-IN")} via Razorpay`;
    if (note) note.style.display = "flex";
  } else {
    btn.textContent = `Place Order • ₹${total.toLocaleString("en-IN")}`;
    if (note) note.style.display = "none";
  }
}

function showRazorpayCheckoutError(msg) {
  const box = document.getElementById("rzpCheckoutError");
  if (box) {
    box.innerHTML = msg ? `<div class="rzp-error-banner">${escapeHTML(msg)}</div>` : "";
  }
  if (msg) showToast(msg);
}

function renderOrderSuccessDrawer(order) {
  const isPaid = order.paymentStatus === "Paid";
  const itemSummary = order.items.map(i => `${i.name} x${i.qty} (₹${i.price})`).join(", ");
  const waMsg = encodeURIComponent(
    `Hello Divine Ray by Bhagyashree! New Order ${order.id}
` +
    `Name: ${order.customerName}
Phone: ${order.customerPhone}
` +
    `Items: ${itemSummary}
Total: ₹${order.total}
` +
    `Payment: ${order.paymentMode} (${order.paymentStatus})` +
    (order.razorpayPaymentId ? `
Razorpay Payment ID: ${order.razorpayPaymentId}` : "") +
    `
Delivery: ${order.deliveryMode}
Policy: Accepted No Return, No Exchange.`
  );

  document.getElementById("cartBody").innerHTML = `
    <div style="text-align:center; padding:2rem 0.6rem;">
      <div style="font-size:2.6rem; color:${isPaid ? "#9CF2C4" : "var(--gold-light)"};">${isPaid ? "✓" : "✦"}</div>
      <h3 style="font-family:var(--font-serif); font-size:1.9rem; color:#fff;">${isPaid ? "Payment Verified & Order Confirmed!" : "Order Received!"}</h3>
      <p style="font-weight:700; color:var(--gold-light); margin:0.4rem 0;">Order ID: ${escapeHTML(order.id)}</p>
      ${isPaid ? `<p style="font-size:0.78rem; color:#9CF2C4; margin-bottom:0.5rem;">Razorpay Payment ID: <strong>${escapeHTML(order.razorpayPaymentId)}</strong></p>` : ""}
      <p style="font-size:0.88rem; color:var(--text-soft); margin-bottom:1.4rem;">Your order is synced with the Divine Ray Boutique Desk. Download your branded PDF receipt & care card or send a quick confirmation on WhatsApp.</p>
      <div style="display:grid; gap:0.7rem;">
        <button class="btn btn-primary" onclick="generateOrderInvoicePDF('${order.id}')">📄 Download Branded PDF Receipt</button>
        <a class="btn btn-gold" href="https://wa.me/${API_CONFIG.WHATSAPP_NUMBER}?text=${waMsg}" target="_blank" rel="noopener">Confirm on WhatsApp ↗</a>
        <a class="btn btn-outline btn-sm" href="account.html">Track in My Account</a>
      </div>
    </div>
  `;
  document.getElementById("cartFooter").innerHTML = "";
}

async function placeOrder(e) {
  e.preventDefault();
  if (!state.activeUser) {
    proceedToBuyFromCart();
    return;
  }
  if (!document.getElementById("chkPolicy").checked) {
    showToast("Please accept the Terms & Policy to continue.");
    return;
  }

  showRazorpayCheckoutError("");
  const subtotal = state.cart.reduce((s, i) => s + Number(i.price) * i.qty, 0);
  const discount = state.couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;
  const paymentMode = document.getElementById("chkPayment").value;

  const order = {
    id: "DR-" + Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleDateString("en-IN"),
    customerName: document.getElementById("chkName").value.trim(),
    customerPhone: document.getElementById("chkPhone").value.trim(),
    customerEmail: document.getElementById("chkEmail").value.trim().toLowerCase(),
    deliveryMode: document.getElementById("chkDelivery").value,
    address: document.getElementById("chkAddress").value.trim(),
    paymentMode,
    items: [...state.cart],
    subtotal,
    discount,
    total,
    status: "Pending",
    policyAccepted: true,
    paymentStatus: "Unpaid",
    razorpayOrderId: "",
    razorpayPaymentId: ""
  };

  // =========================================================
  // RAZORPAY STANDARD WEB CHECKOUT FLOW
  // =========================================================
  if (paymentMode.startsWith("Razorpay")) {
    const amountPaise = Math.round(total * 100);
    if (amountPaise < 100) {
      showRazorpayCheckoutError("Order total must be at least ₹1.00 to pay online.");
      return;
    }

    const payBtn = document.getElementById("cartPaySubmitBtn");
    const restorePayBtn = () => {
      if (payBtn) {
        payBtn.disabled = false;
        updateCheckoutPayButtonLabel();
      }
    };

    if (payBtn) {
      payBtn.disabled = true;
      payBtn.textContent = "Initializing Razorpay...";
    }

    try {
      await ensureRazorpayLoaded();
      if (!window.Razorpay) {
        restorePayBtn();
        showRazorpayCheckoutError("Razorpay Checkout script failed to load. Please check your internet connection.");
        return;
      }

      // STEP 1: Create Razorpay Order via Backend
      const createRes = await apiRequest("/create-order", "POST", {
        amount: amountPaise,
        currency: "INR",
        receipt: order.id,
        notes: {
          boutique_order_id: order.id,
          customer_name: order.customerName,
          customer_email: order.customerEmail
        }
      });

      if (!createRes || createRes._error || !createRes.order_id || !createRes.key_id) {
        restorePayBtn();
        showRazorpayCheckoutError(createRes?._error || "Unable to create Razorpay order on server. Ensure PythonAnywhere backend & .env are active.");
        return;
      }

      order.razorpayOrderId = createRes.order_id;
      const logoAbsUrl = new URL("logo.png", location.href).href;

      // STEP 2: Open Razorpay Standard Checkout Modal
      const rzpOptions = {
        key: createRes.key_id,
        amount: createRes.amount,
        currency: createRes.currency || "INR",
        name: "DIVINE RAY by Bhagyashree",
        description: `Boutique Order ${order.id} (${order.items.length} ${order.items.length === 1 ? "item" : "items"})`,
        image: logoAbsUrl,
        order_id: createRes.order_id,
        prefill: {
          name: order.customerName,
          email: order.customerEmail,
          contact: order.customerPhone.replace(/\D/g, "").slice(-10)
        },
        notes: {
          order_id: order.id,
          delivery_mode: order.deliveryMode
        },
        theme: {
          color: "#7D2337"
        },
        modal: {
          ondismiss: function () {
            restorePayBtn();
            showRazorpayCheckoutError("Payment was cancelled before completion. Your items are still safely in your bag.");
          }
        },
        handler: async function (response) {
          if (payBtn) {
            payBtn.disabled = true;
            payBtn.textContent = "Verifying Payment Signature...";
          }
          // STEP 3: Verify HMAC-SHA256 Signature on Backend
          const verifyRes = await apiRequest("/verify-payment", "POST", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            order
          });

          if (!verifyRes || !verifyRes.verified) {
            restorePayBtn();
            showRazorpayCheckoutError(
              verifyRes?._error || "Payment signature verification failed! Do not retry until you check your bank SMS or contact +91 79779 90075."
            );
            return;
          }

          // Mark Paid & Confirmed ONLY after backend signature verification succeeds
          order.paymentStatus = "Paid";
          order.status = "Confirmed";
          order.razorpayOrderId = response.razorpay_order_id;
          order.razorpayPaymentId = response.razorpay_payment_id;

          state.orders.unshift(order);
          saveLS(STORAGE_KEYS.ORDERS, state.orders);

          state.cart = [];
          state.couponApplied = false;
          persistUserBag(true);
          updateHeaderBadges();

          renderOrderSuccessDrawer(order);
          showToast(`Payment verified! Order ${order.id} confirmed ✓`);
          if (state.currentPage === "account") renderAccountView();
        }
      };

      const rzp = new window.Razorpay(rzpOptions);
      rzp.on("payment.failed", function (failEvent) {
        restorePayBtn();
        const reason = failEvent?.error?.description || failEvent?.error?.reason || "Payment failed. Please try another method.";
        showRazorpayCheckoutError(`Payment Failed: ${reason}`);
      });
      rzp.open();
    } catch (err) {
      restorePayBtn();
      showRazorpayCheckoutError(err?.message || "Could not open Razorpay Checkout. Please try again.");
    }
    return;
  }

  // =========================================================
  // OFFLINE / PAY-AT-STORE / MANUAL WHATSAPP ORDER FLOW
  // =========================================================
  state.orders.unshift(order);
  saveLS(STORAGE_KEYS.ORDERS, state.orders);
  await apiRequest("/orders", "POST", order);

  state.cart = [];
  state.couponApplied = false;
  persistUserBag(true);
  updateHeaderBadges();

  renderOrderSuccessDrawer(order);
  showToast(`Order ${order.id} placed successfully!`);
}

/* =====================================================================
   SERVICES PAGE BOOKING
===================================================================== */
async function submitServiceBooking(e) {
  e.preventDefault();
  const booking = {
    id: "SRV-" + Math.floor(100 + Math.random() * 900),
    name: document.getElementById("srvName").value.trim(),
    phone: document.getElementById("srvPhone").value.trim(),
    email: document.getElementById("srvEmail").value.trim(),
    type: document.getElementById("srvType").value,
    date: document.getElementById("srvDate").value,
    notes: document.getElementById("srvNotes").value.trim(),
    status: "Pending"
  };
  state.bookings.unshift(booking);
  saveLS(STORAGE_KEYS.BOOKINGS, state.bookings);
  await apiRequest("/bookings", "POST", booking);
  e.target.reset();
  showToast(`Appointment ${booking.id} requested! We will confirm shortly.`);
}

/* =====================================================================
   CUSTOMER ACCOUNT PAGE (account.html)
===================================================================== */
function switchAuthTab(tab) {
  document.getElementById("tabLoginBtn")?.classList.toggle("active", tab === "login");
  document.getElementById("tabRegBtn")?.classList.toggle("active", tab === "register");
  const lf = document.getElementById("loginForm");
  const rf = document.getElementById("registerForm");
  const ff = document.getElementById("forgotPanel");
  if (lf) lf.style.display = tab === "login" ? "block" : "none";
  if (rf) rf.style.display = tab === "register" ? "block" : "none";
  if (ff) ff.style.display = tab === "forgot" ? "block" : "none";
  if (tab === "register") syncOtpUI("account");
  if (tab === "forgot") syncCustomerForgotUI("account");
}

async function handleCustomerRegister(e) {
  e.preventDefault();
  const email = (document.getElementById("regEmail")?.value || "").trim().toLowerCase();
  const phone10 = normalizeIndianPhone(document.getElementById("regPhone")?.value);
  const password = document.getElementById("regPass")?.value || "";
  const confirmEl = document.getElementById("regPassConfirm");
  const confirmPass = confirmEl ? confirmEl.value : password;

  if (!phone10) {
    showToast("Please enter a valid 10-digit Indian mobile number.");
    document.getElementById("regPhone")?.focus();
    return;
  }
  if (password.length < 6) {
    showToast("Password must be at least 6 characters long.");
    document.getElementById("regPass")?.focus();
    return;
  }
  if (confirmEl && password !== confirmPass) {
    showToast("Passwords do not match. Please verify.");
    confirmEl.focus();
    return;
  }

  const otp = otpState.account;
  if (!otp.verified || otp.phone !== phone10) {
    if (!otp.otpSent) {
      await sendSignupOtp("account");
    } else {
      showToast("Please enter and verify the 6-digit SMS OTP first.");
      document.getElementById("accountOtpCode")?.focus();
    }
    return;
  }

  const user = {
    name: document.getElementById("regName").value.trim(),
    email,
    phone: phone10,
    phoneVerified: true,
    firebaseIdToken: otp.idToken,
    address: document.getElementById("regAddress").value.trim(),
    password,
    joined: new Date().toLocaleDateString("en-IN"),
    cart: state.cart,
    wishlist: state.wishlist
  };
  const cloudRes = await apiRequest("/customers/register", "POST", user);
  if (cloudRes?._status === 409) {
    showToast(cloudRes._error || "Email or mobile already registered. Please Sign In.");
    switchAuthTab("login");
    return;
  }
  if (cloudRes?._error) {
    showToast(cloudRes._error);
    return;
  }
  if (!cloudRes) {
    showToast("Unable to connect to the registration server. Please try again.");
    return;
  }

  const savedUser = cloudRes.user || { ...user, password: "", firebaseIdToken: undefined };
  state.activeUser = savedUser;
  saveLS(STORAGE_KEYS.USER, savedUser);
  resetSignupOtp("account", false);
  await activateCustomerBagOnSignIn(savedUser, cloudRes.cart, cloudRes.wishlist);
  renderSiteHeader();
  showToast(`Mobile verified & account created! Welcome, ${savedUser.name}.`);
  renderAccountView();
}

async function handleCustomerLogin(e) {
  e.preventDefault();
  const email = (document.getElementById("loginEmail")?.value || "").trim().toLowerCase();
  const password = document.getElementById("loginPass")?.value || "";
  if (!email || !password) {
    showToast("Please enter your email and password.");
    return;
  }
  const cloudRes = await apiRequest("/customers/login", "POST", { email, password });
  if (cloudRes && cloudRes.user) {
    state.activeUser = cloudRes.user;
    saveLS(STORAGE_KEYS.USER, state.activeUser);
    await activateCustomerBagOnSignIn(state.activeUser, cloudRes.cart, cloudRes.wishlist);
    renderSiteHeader();
    showToast(`Signed in as ${state.activeUser.name}`);
    renderAccountView();
    syncCustomerOrders();
    return;
  }
  if (cloudRes?._error) {
    showToast(cloudRes._error);
    return;
  }
  showToast("Unable to reach the sign-in server. Please try again.");
}

function demoCustomerLogin() {
  showToast("Demo login has been removed for live store security.");
}

async function handleCustomerChangePassword(e) {
  e.preventDefault();
  if (!state.activeUser?.email) return;
  const currentPassword = document.getElementById("custCurPass")?.value || "";
  const newPassword = document.getElementById("custNewPass")?.value || "";
  const confirmPassword = document.getElementById("custConfirmPass")?.value || "";
  if (newPassword.length < 6) {
    showToast("New password must be at least 6 characters.");
    return;
  }
  if (newPassword !== confirmPassword) {
    showToast("New passwords do not match.");
    return;
  }
  const res = await apiRequest("/customers/change-password", "POST", {
    email: state.activeUser.email,
    currentPassword,
    newPassword
  });
  if (res && res.ok) {
    e.target.reset();
    const sEl = document.getElementById("custChangePassStrength");
    const mEl = document.getElementById("custChangePassMatch");
    if (sEl) sEl.innerHTML = "";
    if (mEl) mEl.innerHTML = "";
    showToast("Password updated securely ✓");
  } else {
    showToast(res?._error || "Could not update password. Check your current password.");
  }
}

function logoutCustomer() {
  // Save current user's private bag first, then switch back to a clean empty guest bag
  if (state.activeUser) persistUserBag(true);
  state.activeUser = null;
  state.couponApplied = false;
  state.cartAuthPromptOpen = false;
  saveLS(STORAGE_KEYS.USER, null);
  state.cart = loadLS(getScopedCartKey(null), []);
  state.wishlist = loadLS(getScopedWishlistKey(null), []);
  renderSiteHeader();
  renderCart();
  syncWishlistButtonsInDOM();
  if (state.currentPage === "account") renderAccountView();
  showToast("Signed out — your private bag is safely saved to your account.");
}

function switchCustDashTab(tab, btn) {
  document.querySelectorAll("#custDashTabs .tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  else document.querySelector(`#custDashTabs .tab-btn[data-tab="${tab}"]`)?.classList.add("active");
  ["orders", "wishlist", "profile"].forEach(t => {
    const el = document.getElementById(`custTab-${t}`);
    if (el) el.style.display = t === tab ? "block" : "none";
  });
}

function renderAccountView() {
  const authView = document.getElementById("accountAuthView");
  const dashView = document.getElementById("accountDashView");
  if (!authView || !dashView) return;

  if (!state.activeUser) {
    authView.style.display = "grid";
    dashView.style.display = "none";
    return;
  }

  authView.style.display = "none";
  dashView.style.display = "block";
  document.getElementById("custWelcomeName").textContent = state.activeUser.name;
  document.getElementById("custWelcomeMeta").innerHTML = `${escapeHTML(state.activeUser.email)} • +91 ${escapeHTML(state.activeUser.phone)} ${
    state.activeUser.phoneVerified ? `<span class="verified-phone-pill" style="margin-top:0; margin-left:0.35rem;">✓ Verified</span>` : ""
  }`;
  document.getElementById("profName").value = state.activeUser.name;
  document.getElementById("profPhone").value = state.activeUser.phone;
  document.getElementById("profAddress").value = state.activeUser.address || "";

  const myOrders = state.orders.filter(o => o.customerEmail === state.activeUser.email);
  document.getElementById("custTab-orders").innerHTML = myOrders.length
    ? `<div style="display:grid; gap:1rem;">
        ${myOrders.map(o => `
          <div class="lux-card order-history-card">
            <div class="order-history-head">
              <div>
                <strong style="color:var(--gold-light); font-size:1.05rem;">${escapeHTML(o.id)}</strong>
                <span style="color:var(--muted); font-size:0.8rem; margin-left:0.5rem;">• ${escapeHTML(o.date)}</span>
                <div style="font-size:0.78rem; color:var(--text-soft); margin-top:0.2rem;">${escapeHTML(o.deliveryMode || "")}</div>
              </div>
              <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
                <span class="pay-badge ${o.paymentStatus === "Paid" ? "pay-paid" : "pay-unpaid"}">${o.paymentStatus === "Paid" ? "✓ Paid Online" : escapeHTML(o.paymentMode || "Unpaid")}</span>
                <span class="status-badge st-${o.status}">${escapeHTML(o.status)}</span>
                <button class="btn btn-outline btn-sm" onclick="generateOrderInvoicePDF('${o.id}')">📄 Receipt PDF</button>
              </div>
            </div>
            <div class="order-history-items">
              ${(o.items || []).map(i => `<div class="order-history-line"><span>${escapeHTML(i.name)} × ${i.qty}</span><strong>₹${(Number(i.price) * Number(i.qty)).toLocaleString("en-IN")}</strong></div>`).join("")}
              <div class="order-history-total"><span>Total Payable</span><strong>₹${Number(o.total).toLocaleString("en-IN")}</strong></div>
            </div>
            ${renderOrderTimelineHTML(o.status)}
          </div>`).join("")}
      </div>`
    : `<div class="lux-card">No orders placed yet under this account. <a href="shop.html" style="color:var(--gold-light); font-weight:600; text-decoration:underline;">Explore our Signature Collection →</a></div>`;

  const wishedProds = state.products.filter(p => state.wishlist.includes(p.id));
  document.getElementById("custTab-wishlist").innerHTML = wishedProds.length
    ? `<div class="product-grid">${wishedProds.map(productCardHTML).join("")}</div>`
    : `<div class="lux-card">Your wishlist is currently empty. Tap ♡ on any creation in the <a href="shop.html" style="color:var(--gold-light); text-decoration:underline;">Collection</a> to save it here.</div>`;
}

async function saveCustomerProfile(e) {
  e.preventDefault();
  state.activeUser.name = document.getElementById("profName").value.trim();
  state.activeUser.phone = document.getElementById("profPhone").value.trim();
  state.activeUser.address = document.getElementById("profAddress").value.trim();
  const idx = state.customers.findIndex(c => c.email === state.activeUser.email);
  if (idx > -1) state.customers[idx] = state.activeUser;
  saveLS(STORAGE_KEYS.CUSTOMERS, state.customers);
  saveLS(STORAGE_KEYS.USER, state.activeUser);
  await apiRequest("/customers/profile", "PATCH", state.activeUser);
  renderSiteHeader();
  showToast("Profile updated!");
  renderAccountView();
}

/* =====================================================================
   ENTERPRISE ADMIN DESK PAGE (admin.html)
===================================================================== */
function clearAdminLoginForm() {
  const emailInp = document.getElementById("admEmail");
  const passInp = document.getElementById("admPass");
  if (emailInp) {
    emailInp.value = "";
    emailInp.removeAttribute("value");
    emailInp.setAttribute("autocomplete", "off");
  }
  if (passInp) {
    passInp.value = "";
    passInp.removeAttribute("value");
    passInp.setAttribute("autocomplete", "new-password");
  }
  document.querySelectorAll('button[onclick*="demoAdminLogin"]').forEach(btn => btn.remove());
}

async function performAdminAuth(email, password) {
  if (!email || !password) {
    showToast("Please enter both Admin Email and Passcode.");
    return;
  }
  if (!isCloudConfigured()) {
    showToast("Admin authentication requires the live backend server.");
    return;
  }
  const res = await apiRequest("/admin/login", "POST", { email, password });
  if (res && res.token) {
    state.adminToken = res.token;
    saveLS(STORAGE_KEYS.ADMIN_TOKEN, res.token);
    state.isAdmin = true;
    saveLS(STORAGE_KEYS.ADMIN, true);
    clearAdminLoginForm();
    showToast("Admin Desk unlocked (Live Cloud Sync)");
    renderAdminView(true);
    return;
  }
  if (res === null) {
    showToast("Could not reach the authentication server. Please try again.");
    return;
  }
  showToast("Invalid Admin credentials");
}

function handleAdminLogin(e) {
  e.preventDefault();
  performAdminAuth(
    (document.getElementById("admEmail")?.value || "").trim(),
    document.getElementById("admPass")?.value || ""
  );
}
function demoAdminLogin() {
  showToast("Demo Admin Login is disabled for security.");
}
function logoutAdmin(isAutoLock = false) {
  stopAdminIdleWatcher();
  state.isAdmin = false; state.adminToken = "";
  saveLS(STORAGE_KEYS.ADMIN, false); saveLS(STORAGE_KEYS.ADMIN_TOKEN, "");
  clearAdminLoginForm();
  closeAllOverlays();
  showToast(isAutoLock ? "Admin Desk auto-locked after 30 minutes of inactivity 🔒" : "Admin Desk locked");
  renderAdminView(false);
}

function switchAdminSection(tab, btn) {
  document.querySelectorAll(".admin-nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  ["orders", "catalog", "reviews", "bookings", "customers"].forEach(t => {
    const el = document.getElementById(`admTab-${t}`);
    if (el) el.style.display = t === tab ? "block" : "none";
  });
}

function renderAdminView(fetchCloud = false) {
  const loginView = document.getElementById("adminLoginView");
  const dashView = document.getElementById("adminDashView");
  if (!loginView || !dashView) return;

  // Require a valid backend token for admin access
  if (state.isAdmin && isCloudConfigured() && !state.adminToken) {
    state.isAdmin = false;
    saveLS(STORAGE_KEYS.ADMIN, false);
  }
  loginView.style.display = state.isAdmin ? "none" : "block";
  dashView.style.display = state.isAdmin ? "block" : "none";
  if (!state.isAdmin) {
    stopAdminIdleWatcher();
    clearAdminLoginForm();
    return;
  }
  startAdminIdleWatcher();

  updateCloudBadge();
  if (fetchCloud && isCloudConfigured() && state.adminToken) syncAdminDashboardFromCloud(true);

  const revenue = state.orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + Number(o.total || 0), 0);
  const pendingOrders = state.orders.filter(o => o.status === "Pending").length;

  document.getElementById("adminKpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-val">${state.orders.length}</div><div class="kpi-lbl">Total Orders (${pendingOrders} Pending)</div></div>
    <div class="kpi-card"><div class="kpi-val">₹${revenue.toLocaleString("en-IN")}</div><div class="kpi-lbl">Gross Revenue</div></div>
    <div class="kpi-card"><div class="kpi-val">${state.products.length}</div><div class="kpi-lbl">Active Catalogue</div></div>
    <div class="kpi-card"><div class="kpi-val">${state.reviews.length}</div><div class="kpi-lbl">Public Reviews</div></div>
    <div class="kpi-card"><div class="kpi-val">${state.customers.length}</div><div class="kpi-lbl">Registered Clients</div></div>
  `;

  const setCount = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  setCount("navCntOrders", state.orders.length);
  setCount("navCntCatalog", state.products.length);
  setCount("navCntReviews", state.reviews.length);
  setCount("navCntBookings", state.bookings.length);
  setCount("navCntCustomers", state.customers.length);

  renderAdminOrders();
  renderAdminCatalog();
  renderAdminReviews();
  renderAdminBookings();
  renderAdminCustomers();
}

function renderAdminOrders() {
  const box = document.getElementById("adminOrdersTable");
  if (!box) return;
  const q = (document.getElementById("adminOrderSearch")?.value || "").toLowerCase().trim();
  const st = document.getElementById("adminOrderStatusFilter")?.value || "All";
  const filtered = state.orders.filter(o => (st === "All" || o.status === st) && (!q || o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.customerPhone.includes(q)));
  const statuses = ["Pending", "Confirmed", "Packed", "Dispatched", "Delivered", "Cancelled"];

  box.innerHTML = filtered.length
    ? `<table>
        <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Update / PDF / Notify</th></tr></thead>
        <tbody>
          ${filtered.map(o => {
            const waNote = encodeURIComponent(`Hello ${o.customerName}, your Divine Ray Order ${o.id} (₹${o.total}) is currently: ${o.status}. Thank you for shopping with Divine Ray by Bhagyashree!`);
            return `
              <tr>
                <td><strong style="color:var(--gold-light);">${escapeHTML(o.id)}</strong><br><small style="color:var(--muted);">${escapeHTML(o.date)}</small></td>
                <td><strong>${escapeHTML(o.customerName)}</strong><br><small style="color:var(--text-soft);">${escapeHTML(o.customerPhone)} • ${escapeHTML(o.address)}</small></td>
                <td>${o.items.map(i => `${escapeHTML(i.name)} ×${i.qty}`).join("<br>")}</td>
                <td>
                  <strong>₹${Number(o.total).toLocaleString("en-IN")}</strong><br>
                  <span class="pay-badge ${o.paymentStatus === "Paid" ? "pay-paid" : "pay-unpaid"}">${o.paymentStatus === "Paid" ? "✓ Paid" : "Unpaid"}</span>
                  ${o.razorpayPaymentId ? `<br><small style="color:var(--gold-light); font-size:0.68rem;">${escapeHTML(o.razorpayPaymentId)}</small>` : ""}
                  <br><small style="color:var(--muted);">${escapeHTML(o.deliveryMode)}</small>
                </td>
                <td><span class="status-badge st-${o.status}">${o.status}</span></td>
                <td>
                  <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
                    <select class="select-field" style="padding:0.35rem 0.5rem; font-size:0.78rem; width:auto;" onchange="updateOrderStatus('${o.id}', this.value)">
                      ${statuses.map(s => `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                    <button class="btn btn-gold btn-sm" style="padding:0.36rem 0.65rem;" onclick="generateOrderInvoicePDF('${o.id}')">PDF</button>
                    <a class="btn btn-outline btn-sm" style="padding:0.36rem 0.65rem;" href="https://wa.me/91${o.customerPhone.replace(/\D/g, "").slice(-10)}?text=${waNote}" target="_blank" rel="noopener">WA</a>
                  </div>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>`
    : `<div style="padding:1.6rem; text-align:center; color:var(--muted);">No matching orders found.</div>`;
}

async function updateOrderStatus(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  order.status = newStatus;
  saveLS(STORAGE_KEYS.ORDERS, state.orders);
  await apiRequest(`/orders/${orderId}`, "PATCH", { status: newStatus }, true);
  showToast(`Order ${orderId} updated to ${newStatus}`);
  renderAdminView(false);
}

function renderAdminCatalog() {
  const box = document.getElementById("adminCatalogTable");
  if (!box) return;
  box.innerHTML = `
    <table>
      <thead><tr><th>Product & Media</th><th>Category</th><th>Quick Price Edit (₹)</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${state.products.map(p => {
          const mediaCnt = getProductMediaList(p).length;
          return `
          <tr>
            <td>
              <div style="display:flex; align-items:center; gap:0.85rem;">
                <div class="admin-thumb">${renderProductMedia(p, "thumb")}</div>
                <div>
                  <strong style="color:#fff;">${escapeHTML(p.name)}</strong>
                  ${p.featured ? `<span style="margin-left:0.4rem; font-size:0.65rem; color:var(--gold-light); border:1px solid var(--gold-dim); padding:1px 6px; border-radius:999px;">★ Featured</span>` : ""}
                  <br><small style="color:var(--muted);">${escapeHTML(p.color || "")} ${mediaCnt ? `• ${mediaCnt} ${mediaCnt === 1 ? "slide" : "slides"}` : ""}</small>
                </div>
              </div>
            </td>
            <td>${escapeHTML(p.category)}</td>
            <td>
              <div class="inline-price-wrap">
                <input type="number" class="inline-price-input" id="qprice-${p.id}" value="${p.price}" min="100" max="${API_CONFIG.INTERNAL_MAX_PRICE}" aria-label="Price for ${escapeHTML(p.name)}" />
                <button class="btn btn-outline btn-sm" style="padding:0.36rem 0.65rem;" onclick="quickUpdatePrice('${p.id}')">Save</button>
              </div>
            </td>
            <td><span class="stock-pill ${p.stock === "Out of Stock" ? "out" : ""}">${escapeHTML(p.stock)}</span></td>
            <td>
              <div style="display:flex; gap:0.42rem; flex-wrap:wrap;">
                <button class="btn btn-gold btn-sm" onclick="openProductEditor('${p.id}')">Edit / Gallery</button>
                <a class="btn btn-outline btn-sm" href="${productUrl(p.id)}" target="_blank" rel="noopener">View ↗</a>
                <button class="btn btn-danger btn-sm" onclick="deleteAdminProduct('${p.id}')">Delete</button>
              </div>
            </td>
          </tr>`;
        }).join("")}
      </tbody>
    </table>
  `;
}

async function quickUpdatePrice(id) {
  const val = Number(document.getElementById(`qprice-${id}`)?.value);
  if (isNaN(val) || val < 100 || val > API_CONFIG.INTERNAL_MAX_PRICE) {
    showToast(`Price must be between ₹100 and ₹${API_CONFIG.INTERNAL_MAX_PRICE.toLocaleString("en-IN")}.`); return;
  }
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  p.price = val;
  saveLS(STORAGE_KEYS.PRODUCTS, state.products);
  await apiRequest(`/products/${id}`, "PATCH", { price: val }, true);
  showToast(`Updated ${p.name} to ₹${val.toLocaleString("en-IN")}`);
}

/* Admin Multi-Media Product Editor */
function openProductEditor(id) {
  document.getElementById("adminProductForm")?.reset();
  document.getElementById("prodUploadedDataUrl").value = "";
  state.editorGallery = [];

  if (id) {
    const p = state.products.find(x => x.id === id);
    if (!p) return;
    document.getElementById("editorModalTitle").textContent = `Edit Product — ${p.name}`;
    document.getElementById("prodEditId").value = p.id;
    document.getElementById("prodName").value = p.name;
    document.getElementById("prodCat").value = p.category;
    document.getElementById("prodPrice").value = p.price;
    document.getElementById("prodColor").value = p.color || "";
    document.getElementById("prodSpec").value = p.spec || "5.5m Saree + Unstitched Blouse Piece";
    document.getElementById("prodStock").value = p.stock || "In Stock";
    document.getElementById("prodDesc").value = p.desc || "";
    document.getElementById("prodFeatured").checked = Boolean(p.featured);
    state.editorGallery = Array.isArray(p.gallery) ? [...p.gallery] : [];

    if (p.img && p.img.startsWith("data:")) {
      document.getElementById("prodUploadedDataUrl").value = p.img;
      document.getElementById("prodImgUrl").value = "";
    } else {
      document.getElementById("prodImgUrl").value = p.img || "";
    }
    updateEditorPreview(p.img, p.name, p.palette);
  } else {
    document.getElementById("editorModalTitle").textContent = "Add New Product";
    document.getElementById("prodEditId").value = "";
    document.getElementById("prodSpec").value = "5.5m Saree + Unstitched Blouse Piece";
    updateEditorPreview("", "New Creation");
  }
  renderEditorGallery();
  openModal("productEditorModal");
}

let _pendingGalleryReplaceIdx = -1;

function hasEditorCoverMedia() {
  const d = (document.getElementById("prodUploadedDataUrl")?.value || "").trim();
  const u = (document.getElementById("prodImgUrl")?.value || "").trim();
  return Boolean(d || u);
}

function ensureGalleryReplaceInput() {
  let inp = document.getElementById("drGalleryReplaceInput");
  if (!inp) {
    inp = document.createElement("input");
    inp.type = "file";
    inp.id = "drGalleryReplaceInput";
    inp.accept = "image/*,video/*";
    inp.style.display = "none";
    inp.addEventListener("change", handleReplaceGalleryFileChange);
    document.body.appendChild(inp);
  }
  return inp;
}

function triggerReplaceGalleryItem(idx) {
  if (idx < 0 || idx >= state.editorGallery.length) return;
  _pendingGalleryReplaceIdx = idx;
  const inp = ensureGalleryReplaceInput();
  inp.value = "";
  inp.click();
}

async function handleReplaceGalleryFileChange(event) {
  const file = event.target.files?.[0];
  const idx = _pendingGalleryReplaceIdx;
  _pendingGalleryReplaceIdx = -1;
  event.target.value = "";
  if (!file || idx < 0 || idx >= state.editorGallery.length) return;

  const slideNum = hasEditorCoverMedia() ? idx + 2 : idx + 1;
  showToast(`Replacing Slide #${slideNum}...`);
  const res = await uploadSingleFileToCloudOrLocal(file);
  if (res.error) {
    showToast(res.error);
    return;
  }
  if (res.url) {
    state.editorGallery[idx] = res.url;
    renderEditorGallery();
    showToast(`Slide #${slideNum} replaced! Tap Save & Publish to update store ✓`);
  }
}

function moveGalleryItem(idx, delta) {
  const len = state.editorGallery.length;
  if (idx < 0 || idx >= len) return;
  // Moving the first extra slide left (←) swaps it with Slide #1 (Main Cover)
  if (idx === 0 && delta < 0 && hasEditorCoverMedia()) {
    setGalleryItemAsCover(0);
    return;
  }
  const target = idx + delta;
  if (target < 0 || target >= len) return;
  const tmp = state.editorGallery[idx];
  state.editorGallery[idx] = state.editorGallery[target];
  state.editorGallery[target] = tmp;
  renderEditorGallery();
  const offset = hasEditorCoverMedia() ? 2 : 1;
  showToast(`Moved to Slide #${target + offset} — tap Save to keep order`);
}

function getMediaHostBadgeHTML(src) {
  const s = String(src || "").trim();
  if (!s) return "";
  if (s.includes("res.cloudinary.com/")) {
    return `<span style="position:absolute;right:6px;top:6px;z-index:3;background:rgba(16,80,48,0.92);color:#9CF2C4;border:1px solid rgba(156,242,196,0.45);font-size:0.58rem;font-weight:700;padding:2px 6px;border-radius:999px;pointer-events:none;">☁️ Fast CDN</span>`;
  }
  if (s.includes("pythonanywhere.com/uploads/")) {
    return `<span style="position:absolute;right:6px;top:6px;z-index:3;background:rgba(130,68,12,0.94);color:#FFE082;border:1px solid rgba(255,224,130,0.55);font-size:0.58rem;font-weight:700;padding:2px 6px;border-radius:999px;pointer-events:none;">🐢 Slow Server</span>`;
  }
  if (s.startsWith("data:")) {
    return `<span style="position:absolute;right:6px;top:6px;z-index:3;background:rgba(110,30,50,0.92);color:#FFD6DF;border:1px solid rgba(255,190,205,0.45);font-size:0.58rem;font-weight:700;padding:2px 6px;border-radius:999px;pointer-events:none;">📦 Local Base64</span>`;
  }
  return "";
}

function renderEditorGallery() {
  const box = document.getElementById("editorGalleryList");
  if (!box) return;
  if (!state.editorGallery.length) {
    box.innerHTML = `<div style="grid-column:1/-1; font-size:0.78rem; color:var(--muted); padding:0.4rem 0;">No extra gallery slides yet. Add multiple photos or drape videos so customers can swipe on the product page.</div>`;
    return;
  }
  const hasCover = hasEditorCoverMedia();
  const total = state.editorGallery.length;

  box.innerHTML = state.editorGallery.map((src, idx) => {
    const slideNum = hasCover ? idx + 2 : idx + 1;
    const isVid = isVideoMedia(src);
    const poster = isVid ? getCloudinaryVideoPoster(src) : "";
    const posterAttr = poster ? ` poster="${escapeHTML(poster)}"` : "";
    const disableLeft = idx === 0 && !hasCover;
    const disableRight = idx === total - 1;
    const leftTitle = (idx === 0 && hasCover) ? "Move to Slide #1 (Main Cover)" : `Move left to #${slideNum - 1}`;

    return `
      <div class="gallery-chip-item">
        <div class="gallery-chip-media">
          ${isVid
            ? (poster
                ? `<img src="${escapeHTML(getCloudinaryVideoPoster(src, "thumb"))}" alt="Video Slide #${slideNum}" loading="lazy" decoding="async" />`
                : `<video src="${escapeHTML(src)}" muted playsinline webkit-playsinline preload="metadata"></video>`)
            : `<img src="${escapeHTML(optimizeCloudinaryImageUrl(src, "thumb"))}" alt="Slide #${slideNum}" loading="lazy" decoding="async" />`}
          <span class="gallery-slide-badge">#${slideNum}</span>
          ${getMediaHostBadgeHTML(src)}
          ${isVid ? `<span class="gallery-video-badge">▶ Video</span>` : ""}
        </div>
        <div class="gallery-seq-row">
          <button type="button" class="gallery-mini-btn seq" ${disableLeft ? "disabled" : ""} onclick="moveGalleryItem(${idx}, -1)" title="${leftTitle}" aria-label="Move slide left">←</button>
          <button type="button" class="gallery-mini-btn seq" ${disableRight ? "disabled" : ""} onclick="moveGalleryItem(${idx}, 1)" title="Move right to #${slideNum + 1}" aria-label="Move slide right">→</button>
        </div>
        <div class="gallery-chip-actions">
          <button type="button" class="gallery-mini-btn cover" onclick="setGalleryItemAsCover(${idx})" title="Promote to Slide #1 (Main Cover)">★ #1</button>
          <button type="button" class="gallery-mini-btn rep" onclick="triggerReplaceGalleryItem(${idx})" title="Replace Slide #${slideNum}">↻</button>
          <button type="button" class="gallery-mini-btn del" onclick="removeGalleryItem(${idx})" title="Remove Slide #${slideNum}">✕</button>
        </div>
      </div>
    `;
  }).join("");
}

function addGalleryUrl() {
  const inp = document.getElementById("prodGalleryUrlInput");
  const val = (inp?.value || "").trim();
  if (!val) return;
  if (!state.editorGallery.includes(val)) {
    state.editorGallery.push(val);
    renderEditorGallery();
    showToast("Added slide to swipe gallery!");
  }
  inp.value = "";
}

function removeGalleryItem(idx) {
  const slideNum = hasEditorCoverMedia() ? idx + 2 : idx + 1;
  state.editorGallery.splice(idx, 1);
  renderEditorGallery();
  showToast(`Removed Slide #${slideNum} — tap Save to publish`);
}

function setGalleryItemAsCover(idx) {
  const chosen = state.editorGallery[idx];
  if (!chosen) return;
  const oldCover = document.getElementById("prodUploadedDataUrl").value || document.getElementById("prodImgUrl").value.trim();
  state.editorGallery.splice(idx, 1);
  if (oldCover && !state.editorGallery.includes(oldCover)) state.editorGallery.unshift(oldCover);
  if (chosen.startsWith("data:")) {
    document.getElementById("prodUploadedDataUrl").value = chosen;
    document.getElementById("prodImgUrl").value = "";
  } else {
    document.getElementById("prodUploadedDataUrl").value = "";
    document.getElementById("prodImgUrl").value = chosen;
  }
  updateEditorPreview(chosen);
  renderEditorGallery();
  showToast("Promoted to Slide #1 (Main Cover) ★");
}

function compressImageToDataURL(file, maxDim = 760, quality = 0.78) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(null);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

const MAX_CLOUD_VIDEO_MB = 100;
const MAX_CLOUD_IMAGE_MB = 10;

function isVideoFileObj(file) {
  if (!file) return false;
  if (String(file.type || "").startsWith("video/")) return true;
  return /\.(mp4|mov|webm|m4v|3gp)$/i.test(String(file.name || ""));
}

function showUploadProgressBar(label, pct = 0, subText = "") {
  let bar = document.getElementById("drUploadProgressHud");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "drUploadProgressHud";
    bar.className = "dr-upload-hud";
    document.body.appendChild(bar);
  }
  const safePct = Math.max(0, Math.min(100, Math.round(pct)));
  bar.style.display = "block";
  bar.innerHTML = `
    <div class="dr-upload-hud-head">
      <span>☁️ ${escapeHTML(label)}</span>
      <strong>${safePct}%</strong>
    </div>
    <div class="dr-upload-hud-track"><div class="dr-upload-hud-fill" style="width:${safePct}%;"></div></div>
    ${subText ? `<div class="dr-upload-hud-sub">${escapeHTML(subText)}</div>` : ""}
  `;
}

function hideUploadProgressBar() {
  const bar = document.getElementById("drUploadProgressHud");
  if (bar) bar.style.display = "none";
}

function compressImageToBlobIfNeeded(file, maxMB = 9.2, maxDim = 2400, quality = 0.88) {
  return new Promise((resolve) => {
    if (!file || file.size <= maxMB * 1024 * 1024) return resolve(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        canvas.toBlob((blob) => {
          if (!blob) return resolve(file);
          const baseName = String(file.name || "photo").replace(/\.[^.]+$/, "");
          resolve(new File([blob], `${baseName}.jpg`, { type: "image/jpeg" }));
        }, "image/jpeg", quality);
      };
      img.onerror = () => resolve(file);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

function buildOptimizedCloudinaryUrl(cldResponse, isVid) {
  const rawUrl = String(cldResponse?.secure_url || "");
  if (!rawUrl) return "";
  if (isVid) {
    // Prefer Cloudinary's async H.264 HD MP4 eager derivative (plays on every iPhone, Android & PC)
    const eagerUrl = cldResponse?.eager?.[0]?.secure_url;
    if (eagerUrl) return eagerUrl;
    if (rawUrl.includes("/video/upload/")) {
      return rawUrl
        .replace("/video/upload/", "/video/upload/f_mp4,vc_h264:main:3.1,ac_aac,q_auto:good/")
        .replace(/\.(mov|webm|m4v|3gp)(\?.*)?$/i, ".mp4");
    }
    return rawUrl;
  }
  // Deliver crisp HD images via automatic WebP/AVIF + 1200px smart cap (fast mobile decode)
  if (rawUrl.includes("/image/upload/")) {
    return rawUrl.replace("/image/upload/", "/image/upload/c_limit,w_1200,h_1440,f_auto,q_auto:good/");
  }
  return rawUrl;
}

function uploadDirectToCloudinaryXHR(uploadUrl, formData, label, sizeMB, isMov) {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", uploadUrl, true);
    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && ev.total > 0) {
        const pct = (ev.loaded / ev.total) * 100;
        const sentMB = (ev.loaded / (1024 * 1024)).toFixed(1);
        const sub = pct >= 99
          ? (isMov ? "Finalizing & queuing HD .MP4 conversion..." : "Finalizing HD cloud file...")
          : `${sentMB} MB / ${sizeMB} MB uploaded to Cloudinary CDN`;
        showUploadProgressBar(label, pct, sub);
      }
    };
    xhr.onload = () => {
      hideUploadProgressBar();
      let data = {};
      try { data = JSON.parse(xhr.responseText || "{}"); } catch {}
      if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) {
        resolve({ ok: true, data });
      } else {
        resolve({ ok: false, error: data?.error?.message || `Cloudinary upload error (HTTP ${xhr.status})` });
      }
    };
    xhr.onerror = () => {
      hideUploadProgressBar();
      resolve({ ok: false, error: "Network interrupted during Cloudinary upload. Please check internet and retry." });
    };
    xhr.onabort = () => {
      hideUploadProgressBar();
      resolve({ ok: false, error: "Upload cancelled." });
    };
    xhr.send(formData);
  });
}

async function uploadSingleFileToCloudOrLocal(file) {
  const isVid = isVideoFileObj(file);
  const isMov = /\.mov$/i.test(String(file.name || "")) || String(file.type || "").includes("quicktime");
  const sizeMB = Number((file.size / (1024 * 1024)).toFixed(1));

  if (isVid && sizeMB > MAX_CLOUD_VIDEO_MB) {
    return {
      error: `Video is ${sizeMB} MB (limit is ${MAX_CLOUD_VIDEO_MB} MB). Please trim it under ${MAX_CLOUD_VIDEO_MB} MB and upload again.`
    };
  }

  // 1. PRIMARY: Direct Admin-Signed Upload to Cloudinary HD CDN (Up to 100 MB videos + .MOV + HD photos)
  if (isCloudConfigured() && state.adminToken) {
    const resourceType = isVid ? "video" : "image";
    const signRes = await apiRequest("/cloudinary/sign", "POST", { resourceType }, true);

    if (signRes && signRes._status === 401) {
      return {
        error: "Admin session expired. Tap 'Lock Desk' and Sign In again before uploading."
      };
    }

    if (signRes && signRes.configured && signRes.upload_url && signRes.signature) {
      let fileToSend = file;
      if (!isVid && sizeMB > 9.2) {
        showUploadProgressBar("Optimizing oversized HD photo...", 15, `Original ${sizeMB} MB → fitting within 10 MB Cloudinary image limit`);
        fileToSend = await compressImageToBlobIfNeeded(file, 9.2, 2400, 0.88);
      }
      const sendMB = Number((fileToSend.size / (1024 * 1024)).toFixed(1));
      const fd = new FormData();
      fd.append("file", fileToSend);
      fd.append("api_key", signRes.api_key);
      fd.append("signature", signRes.signature);
      const signedParams = signRes.params || {};
      Object.keys(signedParams).forEach(k => fd.append(k, String(signedParams[k])));

      const shortName = String(file.name || (isVid ? "video" : "photo")).slice(0, 26);
      showUploadProgressBar(`Uploading ${shortName}`, 3, `0.0 MB / ${sendMB} MB to Cloudinary HD CDN`);

      const cld = await uploadDirectToCloudinaryXHR(signRes.upload_url, fd, `Uploading ${shortName}`, sendMB, isMov);
      if (cld.ok) {
        const finalUrl = buildOptimizedCloudinaryUrl(cld.data, isVid);
        if (isVid && isMov) {
          showToast("iPhone .MOV uploaded to Cloudinary HD! Auto-converting to universal .MP4 (~10s) 🎬");
        }
        return { url: finalUrl, isCloud: true, provider: "cloudinary" };
      }
      return { error: cld.error || "Cloudinary upload failed." };
    }

    // 2. FALLBACK: PythonAnywhere /api/upload (only if Cloudinary is not yet configured in .env)
    if (isVid && sizeMB > 18) {
      return {
        error: `Video is ${sizeMB} MB. Add your Cloudinary keys to PythonAnywhere .env & Reload to enable up to 100 MB HD & .MOV uploads.`
      };
    }
    const fd = new FormData();
    fd.append("file", file);
    const res = await apiRequest("/upload", "POST", fd, true);
    if (res && res.url) return { url: res.url, isCloud: true, provider: "pythonanywhere" };
    if (res && res._status === 401) {
      return { error: "Admin session expired. Tap 'Lock Desk' and Sign In again to upload." };
    }
    if (res && res._status === 413) {
      return { error: `File (${sizeMB} MB) exceeds PythonAnywhere limit. Add Cloudinary keys to .env for up to 100 MB HD uploads.` };
    }
    if (isVid) {
      return {
        error: signRes?._status === 503
          ? "Add Cloudinary keys to PythonAnywhere .env & Reload to upload HD / .MOV videos up to 100 MB."
          : `Video upload failed: ${res?._error || "Check connection or add Cloudinary keys in .env."}`
      };
    }
  } else if (isVid) {
    return {
      error: "Please tap 'Lock Desk' and Sign In again to upload videos."
    };
  }

  if (isVid) {
    return { error: "Video upload failed. Sign in as Admin with Cloudinary enabled." };
  }
  const dataUrl = await compressImageToDataURL(file);
  return dataUrl ? { url: dataUrl, isCloud: false } : { error: "Could not read image." };
}

async function handleGalleryFilesUpload(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  showToast(`Uploading ${files.length} gallery ${files.length === 1 ? "file" : "files"}...`);
  let added = 0;
  for (const file of files) {
    const res = await uploadSingleFileToCloudOrLocal(file);
    if (res.url) {
      state.editorGallery.push(res.url);
      added++;
      renderEditorGallery();
    } else if (res.error) {
      showToast(res.error);
    }
  }
  event.target.value = "";
  if (added) showToast(`Added ${added} ${added === 1 ? "slide" : "slides"} to swipe gallery! Tap Save to publish.`);
}

function updateEditorPreview(src, name = "Divine Ray", palette = null) {
  const box = document.getElementById("editorImgPreview");
  if (!box) return;
  box.style.position = "relative";
  const cleanSrc = (src || "").trim();
  if (cleanSrc) {
    const isVid = isVideoMedia(cleanSrc);
    const mediaHtml = isVid
      ? renderMediaTag(cleanSrc, name || "Divine Ray Video", false)
      : `<img src="${escapeHTML(optimizeCloudinaryImageUrl(cleanSrc, "hero"))}" alt="Slide #1 Cover Preview" decoding="async" />`;
    box.innerHTML = `${mediaHtml}<span class="editor-cover-badge">#1 • Main Cover${isVid ? " ▶" : ""}</span>${getMediaHostBadgeHTML(cleanSrc)}`;
  } else {
    box.innerHTML = generateWovenSVG({ id: "preview", name: name || "Divine Ray", palette });
  }
}

function refreshEditorArtIfEmpty() {
  if (!document.getElementById("prodUploadedDataUrl").value && !document.getElementById("prodImgUrl").value.trim()) {
    updateEditorPreview("", document.getElementById("prodName").value.trim() || "Divine Ray");
  }
}
function handleProductUrlInput(url) {
  document.getElementById("prodUploadedDataUrl").value = "";
  updateEditorPreview(url.trim(), document.getElementById("prodName").value.trim());
  renderEditorGallery();
}
function clearProductImage() {
  document.getElementById("prodUploadedDataUrl").value = "";
  document.getElementById("prodImgUrl").value = "";
  document.getElementById("prodFileInput").value = "";
  updateEditorPreview("", document.getElementById("prodName").value.trim() || "Divine Ray");
  renderEditorGallery();
  showToast(state.editorGallery.length ? "Cover cleared — Slide #1 will auto-fill from gallery on Save" : "Reverted cover to bespoke woven art preview");
}

async function handleProductMediaUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  showToast("Uploading cover media...");
  const res = await uploadSingleFileToCloudOrLocal(file);
  event.target.value = "";
  if (res.error) { showToast(res.error); return; }
  if (res.isCloud) {
    document.getElementById("prodUploadedDataUrl").value = "";
    document.getElementById("prodImgUrl").value = res.url;
    showToast("Cover (#1) uploaded to cloud! Tap Save to publish ☁️");
  } else {
    document.getElementById("prodUploadedDataUrl").value = res.url;
    document.getElementById("prodImgUrl").value = "";
    showToast("Cover photo optimized locally!");
  }
  updateEditorPreview(res.url);
  renderEditorGallery();
}

async function saveAdminProduct(e) {
  e.preventDefault();
  const rawPrice = Number(document.getElementById("prodPrice").value);
  if (isNaN(rawPrice) || rawPrice < 100 || rawPrice > API_CONFIG.INTERNAL_MAX_PRICE) {
    showToast(`Price must be between ₹100 and ₹${API_CONFIG.INTERNAL_MAX_PRICE.toLocaleString("en-IN")}.`); return;
  }
  const editId = document.getElementById("prodEditId").value;
  let finalImg = document.getElementById("prodUploadedDataUrl").value || document.getElementById("prodImgUrl").value.trim() || "";
  let cleanGallery = state.editorGallery.filter(u => u && u !== finalImg);
  if (!finalImg && cleanGallery.length) {
    finalImg = cleanGallery.shift();
  }

  const payload = {
    id: editId || "DR-PRD-" + Math.floor(100 + Math.random() * 900),
    name: document.getElementById("prodName").value.trim(),
    category: document.getElementById("prodCat").value,
    price: rawPrice,
    color: document.getElementById("prodColor").value.trim() || "Signature Boutique Shade",
    spec: document.getElementById("prodSpec").value.trim() || "5.5m Drape + Unstitched Blouse Piece",
    stock: document.getElementById("prodStock").value,
    desc: document.getElementById("prodDesc").value.trim(),
    featured: document.getElementById("prodFeatured").checked,
    img: finalImg,
    gallery: cleanGallery,
    palette: ["#6A1D30", "#D4AF5A", "#1C0C12"]
  };

  if (editId) {
    const idx = state.products.findIndex(p => p.id === editId);
    if (idx > -1) state.products[idx] = { ...state.products[idx], ...payload };
  } else state.products.unshift(payload);

  if (saveLS(STORAGE_KEYS.PRODUCTS, state.products)) {
    await apiRequest("/products", "POST", payload, true);
    showToast(editId ? `Updated ${payload.name}` : `Added ${payload.name} to catalogue!`);
    closeAllOverlays();
    renderAdminView(false);
  }
}

async function deleteAdminProduct(id) {
  if (!confirm("Delete this product from the Divine Ray catalogue?")) return;
  state.products = state.products.filter(p => p.id !== id);
  saveLS(STORAGE_KEYS.PRODUCTS, state.products);
  await apiRequest(`/products/${id}`, "DELETE", null, true);
  showToast("Product removed from catalogue");
  renderAdminView(false);
}

async function resetCatalogToDefault() {
  if (!confirm("Restore all 12 default Divine Ray signature products?")) return;
  state.products = normalizeProducts(JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)));
  saveLS(STORAGE_KEYS.PRODUCTS, state.products);
  await apiRequest("/products/reset", "POST", {}, true);
  showToast("Restored default 12 signature products");
  renderAdminView(false);
}

/* Admin Public Reviews Moderation */
function renderAdminReviews() {
  const box = document.getElementById("adminReviewsTable");
  if (!box) return;
  box.innerHTML = state.reviews.length
    ? `<table>
        <thead><tr><th>Product</th><th>Client</th><th>Rating</th><th>Review Comment</th><th>Date</th><th>Action</th></tr></thead>
        <tbody>
          ${state.reviews.map(r => {
            const prod = state.products.find(p => p.id === r.productId);
            const pName = prod ? prod.name : r.productId;
            return `
              <tr>
                <td><a href="${productUrl(r.productId)}" target="_blank" style="color:var(--gold-light); font-weight:600; text-decoration:underline;">${escapeHTML(pName)}</a></td>
                <td><strong style="color:#fff;">${escapeHTML(r.customerName)}</strong></td>
                <td><span style="color:#FFD75E; font-weight:700;">${"★".repeat(Number(r.rating))} (${r.rating})</span></td>
                <td style="max-width:300px;">${escapeHTML(r.comment)}</td>
                <td><small style="color:var(--muted);">${escapeHTML(r.date || "-")}</small></td>
                <td><button class="btn btn-danger btn-sm" onclick="deleteAdminReview('${r.id}')">Remove</button></td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>`
    : `<div style="padding:1.6rem; text-align:center; color:var(--muted);">No public product reviews posted yet.</div>`;
}

async function deleteAdminReview(rid) {
  if (!confirm("Remove this public review permanently?")) return;
  state.reviews = state.reviews.filter(r => r.id !== rid);
  saveLS(STORAGE_KEYS.REVIEWS, state.reviews);
  await apiRequest(`/reviews/${rid}`, "DELETE", null, true);
  showToast("Review removed");
  renderAdminView(false);
}

function renderAdminBookings() {
  const box = document.getElementById("adminBookingsTable");
  if (!box) return;
  box.innerHTML = state.bookings.length
    ? `<table>
        <thead><tr><th>Ref</th><th>Client</th><th>Service</th><th>Preferred Date</th><th>Notes</th><th>Status</th></tr></thead>
        <tbody>
          ${state.bookings.map(b => `
            <tr>
              <td><strong style="color:var(--gold-light);">${escapeHTML(b.id)}</strong></td>
              <td>${escapeHTML(b.name)}<br><small style="color:var(--text-soft);">${escapeHTML(b.phone)}</small></td>
              <td>${escapeHTML(b.type)}</td><td>${escapeHTML(b.date)}</td><td>${escapeHTML(b.notes || "-")}</td>
              <td>
                <select class="select-field" style="padding:0.35rem; font-size:0.78rem; width:auto;" onchange="updateBookingStatus('${b.id}', this.value)">
                  <option value="Pending" ${b.status === "Pending" ? "selected" : ""}>Pending</option>
                  <option value="Confirmed" ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
                  <option value="Completed" ${b.status === "Completed" ? "selected" : ""}>Completed</option>
                </select>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>`
    : `<div style="padding:1.6rem; text-align:center; color:var(--muted);">No styling or video call requests yet.</div>`;
}

async function updateBookingStatus(id, st) {
  const b = state.bookings.find(x => x.id === id);
  if (b) {
    b.status = st;
    saveLS(STORAGE_KEYS.BOOKINGS, state.bookings);
    await apiRequest(`/bookings/${id}`, "PATCH", { status: st }, true);
    showToast(`Booking ${id} marked ${st}`);
  }
}

function renderAdminCustomers() {
  const box = document.getElementById("adminCustomersTable");
  if (!box) return;
  box.innerHTML = `
    <table>
      <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Address</th><th>Joined</th></tr></thead>
      <tbody>
        ${state.customers.map(c => `
          <tr>
            <td><strong style="color:#fff;">${escapeHTML(c.name)}</strong></td>
            <td>${escapeHTML(c.email)}</td>
            <td>
              ${escapeHTML(c.phone)}
              ${c.phoneVerified
                ? `<br><span class="verified-phone-pill" style="margin-top:0.2rem; padding:0.12rem 0.5rem; font-size:0.64rem;">✓ OTP Verified</span>`
                : `<br><span class="unverified-phone-pill" style="margin-top:0.2rem;">Legacy</span>`}
            </td>
            <td>${escapeHTML(c.address || "-")}</td><td>${escapeHTML(c.joined || "-")}</td>
          </tr>`).join("")}
      </tbody>
    </table>
  `;
}

/* =====================================================================
   MODALS, PERSISTENT ACCESSIBILITY & TOASTS
===================================================================== */
function openModal(id) {
  document.getElementById("overlay")?.classList.add("open");
  document.getElementById(id)?.classList.add("open");
}
function openA11yModal() { openModal("a11yModal"); }
function closeAllOverlays() {
  document.getElementById("overlay")?.classList.remove("open");
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
}

function applySavedA11y() {
  document.documentElement.style.setProperty("--font-scale", state.a11y.scale || 1);
  document.body.classList.toggle("high-contrast", Boolean(state.a11y.highContrast));
  document.body.classList.toggle("readable-font", Boolean(state.a11y.readableFont));
  document.body.classList.toggle("reduced-motion", Boolean(state.a11y.reducedMotion));
}
function setFontScale(s) {
  state.a11y.scale = s;
  saveLS(STORAGE_KEYS.A11Y, state.a11y);
  applySavedA11y();
  showToast(`Text scale set to ${Math.round(s * 100)}%`);
}
function toggleA11yClass(cls) {
  if (cls === "high-contrast") state.a11y.highContrast = !state.a11y.highContrast;
  if (cls === "readable-font") state.a11y.readableFont = !state.a11y.readableFont;
  if (cls === "reduced-motion") state.a11y.reducedMotion = !state.a11y.reducedMotion;
  saveLS(STORAGE_KEYS.A11Y, state.a11y);
  applySavedA11y();
  showToast("Accessibility setting updated");
}
function resetA11y() {
  state.a11y = { scale: 1, highContrast: false, readableFont: false, reducedMotion: false };
  saveLS(STORAGE_KEYS.A11Y, state.a11y);
  applySavedA11y();
  showToast("Accessibility preferences reset");
}

function updateHeaderBadges() {
  const c = document.getElementById("cartCount");
  const w = document.getElementById("wishCount");
  if (c) c.textContent = state.cart.reduce((s, i) => s + i.qty, 0);
  if (w) w.textContent = state.wishlist.length;
}

function showToast(msg) {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), msg.length > 70 ? 6000 : 3600);
}


/* =====================================================================
   PRO AUTH SUITE: PASSWORD EYE TOGGLE, STRENGTH METER, CAPS LOCK,
   CUSTOMER & ADMIN FORGOT PASSWORD (SMS OTP), CHANGE PASSWORD,
   ORDER TIMELINE & 30-MIN ADMIN AUTO-LOCK
===================================================================== */
const EYE_OPEN_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
const EYE_OFF_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A10.94 10.94 0 0 1 12 5c7 0 11 7 11 7a21.8 21.8 0 0 1-3.16 4.19"></path><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

function passwordInputHTML(id, placeholder, autocomplete = "current-password", oninputExpr = "") {
  const onInpAttr = oninputExpr ? ` oninput="${oninputExpr}"` : "";
  return `
    <div class="pw-field-wrap">
      <input class="input-field pw-input" type="password" id="${id}" required placeholder="${placeholder}" autocomplete="${autocomplete}"${onInpAttr} />
      <button type="button" class="pw-toggle-btn" onclick="togglePasswordVisibility('${id}', this)" aria-label="Show password" title="Show password">${EYE_OPEN_SVG}</button>
    </div>
    <div class="caps-warn" id="${id}CapsWarn" style="display:none;">⚠ Caps Lock is ON</div>
  `;
}

function togglePasswordVisibility(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const showing = inp.type === "text";
  inp.type = showing ? "password" : "text";
  if (btn) {
    btn.innerHTML = showing ? EYE_OPEN_SVG : EYE_OFF_SVG;
    btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    btn.setAttribute("title", showing ? "Show password" : "Hide password");
    btn.classList.toggle("active", !showing);
  }
  inp.focus();
}

function bindCapsLockDetector(inp) {
  if (!inp || inp.dataset.capsBound) return;
  inp.dataset.capsBound = "1";
  const handler = (ev) => {
    if (typeof ev.getModifierState !== "function") return;
    const isCaps = ev.getModifierState("CapsLock");
    const warn = document.getElementById(`${inp.id}CapsWarn`) || inp.closest(".form-group")?.querySelector(".caps-warn");
    if (warn) warn.style.display = isCaps ? "block" : "none";
  };
  inp.addEventListener("keyup", handler);
  inp.addEventListener("keydown", handler);
  inp.addEventListener("blur", () => {
    const warn = document.getElementById(`${inp.id}CapsWarn`) || inp.closest(".form-group")?.querySelector(".caps-warn");
    if (warn) warn.style.display = "none";
  });
}

function enhancePasswordInputs(root = document) {
  const container = root || document;
  container.querySelectorAll('input[type="password"]').forEach(inp => {
    bindCapsLockDetector(inp);
    if (inp.closest(".pw-field-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "pw-field-wrap";
    inp.parentNode.insertBefore(wrap, inp);
    wrap.appendChild(inp);
    inp.classList.add("pw-input");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pw-toggle-btn";
    btn.setAttribute("aria-label", "Show password");
    btn.setAttribute("title", "Show password");
    btn.innerHTML = EYE_OPEN_SVG;
    btn.addEventListener("click", () => togglePasswordVisibility(inp.id, btn));
    wrap.appendChild(btn);
    if (!document.getElementById(`${inp.id}CapsWarn`)) {
      const warn = document.createElement("div");
      warn.className = "caps-warn";
      warn.id = `${inp.id}CapsWarn`;
      warn.style.display = "none";
      warn.textContent = "⚠ Caps Lock is ON";
      wrap.insertAdjacentElement("afterend", warn);
    }
  });
}

function evaluatePasswordStrength(pw) {
  const s = String(pw || "");
  if (!s) return { score: 0, label: "", cls: "", hint: "" };
  let score = 0;
  if (s.length >= 6) score++;
  if (s.length >= 8) score++;
  if (/[A-Z]/.test(s) && /[a-z]/.test(s)) score++;
  if (/\d/.test(s)) score++;
  if (/[^A-Za-z0-9]/.test(s)) score++;
  if (score <= 2) return { score: 1, label: "Weak", cls: "weak", hint: "Add uppercase letters, numbers & a symbol (8+ chars)." };
  if (score === 3) return { score: 2, label: "Fair", cls: "fair", hint: "Good start — add a number or special symbol." };
  if (score === 4) return { score: 3, label: "Good", cls: "good", hint: "Strong password." };
  return { score: 4, label: "Strong", cls: "strong", hint: "Excellent luxury-grade security." };
}

function updatePasswordStrengthUI(inputId, targetId) {
  const pw = document.getElementById(inputId)?.value || "";
  const box = document.getElementById(targetId);
  if (!box) return;
  if (!pw) { box.innerHTML = ""; return; }
  const res = evaluatePasswordStrength(pw);
  box.innerHTML = `
    <div class="pw-strength-bars">
      ${[1, 2, 3, 4].map(n => `<span class="pw-bar ${n <= res.score ? res.cls : ""}"></span>`).join("")}
    </div>
    <div class="pw-strength-meta">
      <strong class="pw-lbl-${res.cls}">${res.label}</strong>
      <span>${res.hint}</span>
    </div>
  `;
}

function updatePasswordMatchUI(passId, confirmId, targetId) {
  const p1 = document.getElementById(passId)?.value || "";
  const p2 = document.getElementById(confirmId)?.value || "";
  const box = document.getElementById(targetId);
  if (!box) return;
  if (!p2) { box.innerHTML = ""; return; }
  if (p1 === p2) {
    box.innerHTML = `<span style="color:#9CF2C4;">✓ Passwords match</span>`;
  } else {
    box.innerHTML = `<span style="color:#FFB3BA;">✕ Passwords do not match</span>`;
  }
}

function renderOrderTimelineHTML(status) {
  if (status === "Cancelled") {
    return `<div class="order-timeline-cancelled">✕ Order Cancelled • Contact WhatsApp +91 79779 90075 for assistance.</div>`;
  }
  const steps = ["Pending", "Confirmed", "Packed", "Dispatched", "Delivered"];
  const idx = Math.max(0, steps.indexOf(status));
  return `
    <div class="order-timeline" aria-label="Order progress: ${escapeHTML(status)}">
      ${steps.map((step, i) => `
        <div class="ot-step ${i < idx ? "done" : i === idx ? "current" : ""}">
          <span class="ot-dot">${i <= idx ? "✓" : i + 1}</span>
          <span class="ot-label">${step}</span>
        </div>
      `).join("")}
    </div>
  `;
}

/* ---------- CUSTOMER FORGOT PASSWORD (SMS OTP VIA FIREBASE) ---------- */
const customerForgotState = {
  account: { phone: "", maskedEmail: "", otpSent: false, verified: false, idToken: "", confirmationResult: null, resendUntil: 0, timerId: null },
  cart:    { phone: "", maskedEmail: "", otpSent: false, verified: false, idToken: "", confirmationResult: null, resendUntil: 0, timerId: null }
};

function getCustomerForgotIds(ctx) {
  const p = ctx === "cart" ? "cartForgot" : "accForgot";
  return {
    phoneId: `${p}Phone`,
    sendBtnId: `${p}SendBtn`,
    statusId: `${p}Status`,
    otpBoxId: `${p}OtpBox`,
    targetId: `${p}Target`,
    codeId: `${p}OtpCode`,
    verifyBtnId: `${p}VerifyBtn`,
    timerId: `${p}TimerText`,
    resendBtnId: `${p}ResendBtn`,
    resetFormId: `${p}ResetForm`,
    newPassId: `${p}NewPass`,
    confirmPassId: `${p}ConfirmPass`
  };
}

function onForgotPhoneInput(ctx, rawVal) {
  const digits = String(rawVal || "").replace(/\D/g, "").slice(0, 10);
  const ids = getCustomerForgotIds(ctx);
  const inp = document.getElementById(ids.phoneId);
  if (inp && inp.value !== digits) inp.value = digits;
}

function startForgotResendTimer(st, timerElId, resendBtnId, seconds = 60) {
  if (st.timerId) clearInterval(st.timerId);
  st.resendUntil = Date.now() + seconds * 1000;
  const tick = () => {
    const left = Math.max(0, Math.ceil((st.resendUntil - Date.now()) / 1000));
    const timerEl = document.getElementById(timerElId);
    const resendBtn = document.getElementById(resendBtnId);
    if (left > 0) {
      if (timerEl) timerEl.textContent = `Resend available in ${left}s`;
      if (resendBtn) { resendBtn.disabled = true; resendBtn.textContent = `Resend (${left}s)`; }
    } else {
      clearInterval(st.timerId);
      st.timerId = null;
      if (timerEl) timerEl.textContent = "Didn't receive SMS? You can resend now.";
      if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
    }
  };
  tick();
  st.timerId = setInterval(tick, 1000);
}

function syncCustomerForgotUI(ctx) {
  const st = customerForgotState[ctx];
  const ids = getCustomerForgotIds(ctx);
  const phoneInp = document.getElementById(ids.phoneId);
  const sendBtn = document.getElementById(ids.sendBtnId);
  const statusEl = document.getElementById(ids.statusId);
  const otpBox = document.getElementById(ids.otpBoxId);
  const targetEl = document.getElementById(ids.targetId);
  const resetForm = document.getElementById(ids.resetFormId);

  if (phoneInp && st.phone && !phoneInp.value) phoneInp.value = st.phone;

  if (st.verified) {
    if (phoneInp) { phoneInp.readOnly = true; phoneInp.value = st.phone; }
    if (sendBtn) sendBtn.style.display = "none";
    if (otpBox) otpBox.style.display = "none";
    if (statusEl) {
      statusEl.innerHTML = `<span class="verified-phone-pill">✓ +91 ${escapeHTML(st.phone)} Verified${st.maskedEmail ? ` (${escapeHTML(st.maskedEmail)})` : ""}</span>`;
    }
    if (resetForm) resetForm.style.display = "block";
  } else if (st.otpSent) {
    if (phoneInp) { phoneInp.readOnly = true; phoneInp.value = st.phone; }
    if (sendBtn) sendBtn.style.display = "none";
    if (otpBox) otpBox.style.display = "grid";
    if (targetEl) targetEl.textContent = `+91 ${st.phone}`;
    if (statusEl) {
      statusEl.innerHTML = st.maskedEmail
        ? `<div style="font-size:0.76rem; color:var(--gold-light); margin-top:0.35rem;">Account found: <strong>${escapeHTML(st.maskedEmail)}</strong></div>`
        : "";
    }
    if (resetForm) resetForm.style.display = "none";
  } else {
    if (phoneInp) phoneInp.readOnly = false;
    if (sendBtn) { sendBtn.style.display = "inline-flex"; sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
    if (otpBox) otpBox.style.display = "none";
    if (statusEl) statusEl.innerHTML = "";
    if (resetForm) resetForm.style.display = "none";
  }
}

function resetCustomerForgot(ctx, focusInput = true) {
  const st = customerForgotState[ctx];
  if (st.timerId) clearInterval(st.timerId);
  st.phone = ""; st.maskedEmail = ""; st.otpSent = false; st.verified = false;
  st.idToken = ""; st.confirmationResult = null; st.resendUntil = 0; st.timerId = null;
  syncCustomerForgotUI(ctx);
  if (focusInput) {
    const inp = document.getElementById(getCustomerForgotIds(ctx).phoneId);
    if (inp) { inp.readOnly = false; inp.value = ""; inp.focus(); }
  }
}

async function sendCustomerForgotOtp(ctx, isResend = false) {
  const st = customerForgotState[ctx];
  const ids = getCustomerForgotIds(ctx);
  const rawPhone = document.getElementById(ids.phoneId)?.value || st.phone;
  const phone10 = normalizeIndianPhone(rawPhone);
  if (!phone10) {
    showToast("Enter your registered 10-digit Indian mobile number.");
    document.getElementById(ids.phoneId)?.focus();
    return;
  }
  if (isResend && Date.now() < st.resendUntil) return;

  const sendBtn = document.getElementById(ids.sendBtnId);
  const resendBtn = document.getElementById(ids.resendBtnId);
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = "Checking..."; }
  if (resendBtn) { resendBtn.disabled = true; resendBtn.textContent = "Sending..."; }

  const lookup = await apiRequest("/customers/forgot-lookup", "POST", { phone: phone10 });
  if (!lookup || lookup._error) {
    showToast(lookup?._error || "No customer account found with this mobile number.");
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
    if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
    return;
  }

  try {
    if (sendBtn) sendBtn.textContent = "Sending SMS...";
    const auth = await ensureFirebaseAuthLoaded();
    const verifier = getFreshRecaptchaVerifier();
    const confirmation = await auth.signInWithPhoneNumber(`+91${phone10}`, verifier);
    st.phone = phone10;
    st.maskedEmail = lookup.maskedEmail || "";
    st.otpSent = true;
    st.verified = false;
    st.confirmationResult = confirmation;
    syncCustomerForgotUI(ctx);
    startForgotResendTimer(st, ids.timerId, ids.resendBtnId, 60);
    document.getElementById(ids.codeId)?.focus();
    showToast(`6-digit recovery OTP sent to +91 ${phone10} 📲`);
  } catch (err) {
    console.error("Customer Forgot OTP Error:", err);
    showToast(err?.message || "Could not send recovery OTP right now. Please try again.");
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send OTP"; }
    if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
  }
}

async function verifyCustomerForgotOtp(ctx) {
  const st = customerForgotState[ctx];
  const ids = getCustomerForgotIds(ctx);
  const code = (document.getElementById(ids.codeId)?.value || "").replace(/\D/g, "");
  if (code.length !== 6) {
    showToast("Please enter the 6-digit SMS OTP.");
    document.getElementById(ids.codeId)?.focus();
    return;
  }
  const verifyBtn = document.getElementById(ids.verifyBtnId);
  if (verifyBtn) { verifyBtn.disabled = true; verifyBtn.textContent = "Verifying..."; }

  try {
    if (!st.confirmationResult) {
      showToast("OTP session expired. Tap Resend OTP.");
      if (verifyBtn) { verifyBtn.disabled = false; verifyBtn.textContent = "Verify"; }
      return;
    }
    const cred = await st.confirmationResult.confirm(code);
    const idToken = await cred.user.getIdToken();
    try { await window.firebase.auth().signOut(); } catch {}
    st.verified = true;
    st.otpSent = false;
    st.idToken = idToken;
    st.confirmationResult = null;
    if (st.timerId) clearInterval(st.timerId);
    syncCustomerForgotUI(ctx);
    document.getElementById(ids.newPassId)?.focus();
    showToast("Mobile verified ✓ Now enter your new password.");
  } catch (err) {
    console.error("Verify Recovery OTP Error:", err);
    showToast("Incorrect or expired OTP. Please try again.");
    if (verifyBtn) { verifyBtn.disabled = false; verifyBtn.textContent = "Verify"; }
  }
}

async function submitCustomerResetPassword(e, ctx) {
  e.preventDefault();
  const st = customerForgotState[ctx];
  const ids = getCustomerForgotIds(ctx);
  if (!st.verified || !st.idToken) {
    showToast("Please verify your mobile OTP first.");
    return;
  }
  const newPassword = document.getElementById(ids.newPassId)?.value || "";
  const confirmPass = document.getElementById(ids.confirmPassId)?.value || "";
  if (newPassword.length < 6) {
    showToast("New password must be at least 6 characters.");
    return;
  }
  if (newPassword !== confirmPass) {
    showToast("Passwords do not match.");
    return;
  }

  const res = await apiRequest("/customers/reset-password", "POST", {
    phone: st.phone,
    firebaseIdToken: st.idToken,
    newPassword
  });
  if (res && res.ok) {
    const recoveredEmail = res.email || "";
    resetCustomerForgot(ctx, false);
    if (ctx === "cart") {
      switchCartAuthMode("login");
      setTimeout(() => {
        const em = document.getElementById("cartLoginEmail");
        if (em && recoveredEmail) em.value = recoveredEmail;
        document.getElementById("cartLoginPass")?.focus();
      }, 60);
    } else {
      switchAuthTab("login");
      const em = document.getElementById("loginEmail");
      if (em && recoveredEmail) em.value = recoveredEmail;
      document.getElementById("loginPass")?.focus();
    }
    showToast("Password reset successful! Sign in with your new password ✓");
  } else {
    showToast(res?._error || "Password reset failed. Please try again.");
  }
}

/* ---------- ADMIN FORGOT PASSCODE (OWNER SMS OTP) & CHANGE PASSCODE ---------- */
const adminForgotState = {
  email: "", phone: "", otpSent: false, verified: false, idToken: "", confirmationResult: null, resendUntil: 0, timerId: null
};

function toggleAdminForgotView(show) {
  const loginForm = document.getElementById("adminLoginForm");
  const forgotPanel = document.getElementById("adminForgotPanel");
  if (loginForm) loginForm.style.display = show ? "none" : "block";
  if (forgotPanel) forgotPanel.style.display = show ? "block" : "none";
  if (show) syncAdminForgotUI();
  else resetAdminForgot(false);
}

function syncAdminForgotUI() {
  const st = adminForgotState;
  const emailInp = document.getElementById("admForgotEmail");
  const phoneInp = document.getElementById("admForgotPhone");
  const sendBtn = document.getElementById("admForgotSendBtn");
  const statusEl = document.getElementById("admForgotStatus");
  const otpBox = document.getElementById("admForgotOtpBox");
  const targetEl = document.getElementById("admForgotTarget");
  const resetForm = document.getElementById("admForgotResetForm");

  if (st.verified) {
    if (emailInp) emailInp.readOnly = true;
    if (phoneInp) phoneInp.readOnly = true;
    if (sendBtn) sendBtn.style.display = "none";
    if (otpBox) otpBox.style.display = "none";
    if (statusEl) statusEl.innerHTML = `<span class="verified-phone-pill">✓ Owner Mobile +91 ${escapeHTML(st.phone)} Verified</span>`;
    if (resetForm) resetForm.style.display = "block";
  } else if (st.otpSent) {
    if (emailInp) emailInp.readOnly = true;
    if (phoneInp) phoneInp.readOnly = true;
    if (sendBtn) sendBtn.style.display = "none";
    if (otpBox) otpBox.style.display = "grid";
    if (targetEl) targetEl.textContent = `+91 ${st.phone}`;
    if (statusEl) statusEl.innerHTML = "";
    if (resetForm) resetForm.style.display = "none";
  } else {
    if (emailInp) emailInp.readOnly = false;
    if (phoneInp) phoneInp.readOnly = false;
    if (sendBtn) { sendBtn.style.display = "inline-flex"; sendBtn.disabled = false; sendBtn.textContent = "Send Owner OTP"; }
    if (otpBox) otpBox.style.display = "none";
    if (statusEl) statusEl.innerHTML = "";
    if (resetForm) resetForm.style.display = "none";
  }
}

function resetAdminForgot(focusInput = true) {
  const st = adminForgotState;
  if (st.timerId) clearInterval(st.timerId);
  st.email = ""; st.phone = ""; st.otpSent = false; st.verified = false;
  st.idToken = ""; st.confirmationResult = null; st.resendUntil = 0; st.timerId = null;
  syncAdminForgotUI();
  if (focusInput) {
    const ph = document.getElementById("admForgotPhone");
    if (ph) { ph.readOnly = false; ph.value = ""; ph.focus(); }
  }
}

async function sendAdminForgotOtp(isResend = false) {
  const st = adminForgotState;
  const email = (document.getElementById("admForgotEmail")?.value || st.email || "").trim().toLowerCase();
  const phone10 = normalizeIndianPhone(document.getElementById("admForgotPhone")?.value || st.phone);
  if (!email) { showToast("Enter the registered Admin Email."); return; }
  if (!phone10) { showToast("Enter the registered 10-digit boutique owner mobile number."); return; }
  if (isResend && Date.now() < st.resendUntil) return;

  const sendBtn = document.getElementById("admForgotSendBtn");
  const resendBtn = document.getElementById("admForgotResendBtn");
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = "Verifying..."; }
  if (resendBtn) { resendBtn.disabled = true; resendBtn.textContent = "Sending..."; }

  const check = await apiRequest("/admin/forgot-check", "POST", { email, phone: phone10 });
  if (!check || check._error) {
    showToast(check?._error || "Admin Email and Owner Mobile do not match our records.");
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send Owner OTP"; }
    if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
    return;
  }

  try {
    if (sendBtn) sendBtn.textContent = "Sending SMS...";
    const auth = await ensureFirebaseAuthLoaded();
    const verifier = getFreshRecaptchaVerifier();
    const confirmation = await auth.signInWithPhoneNumber(`+91${phone10}`, verifier);
    st.email = email;
    st.phone = phone10;
    st.otpSent = true;
    st.verified = false;
    st.confirmationResult = confirmation;
    syncAdminForgotUI();
    startForgotResendTimer(st, "admForgotTimerText", "admForgotResendBtn", 60);
    document.getElementById("admForgotOtpCode")?.focus();
    showToast(`Owner recovery OTP sent to +91 ${phone10} 📲`);
  } catch (err) {
    console.error("Admin Forgot OTP Error:", err);
    showToast(err?.message || "Could not send owner OTP right now.");
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send Owner OTP"; }
    if (resendBtn) { resendBtn.disabled = false; resendBtn.textContent = "Resend OTP"; }
  }
}

async function verifyAdminForgotOtp() {
  const st = adminForgotState;
  const code = (document.getElementById("admForgotOtpCode")?.value || "").replace(/\D/g, "");
  if (code.length !== 6) { showToast("Enter the 6-digit SMS OTP."); return; }
  const btn = document.getElementById("admForgotVerifyBtn");
  if (btn) { btn.disabled = true; btn.textContent = "Verifying..."; }
  try {
    if (!st.confirmationResult) {
      showToast("OTP expired. Tap Resend OTP.");
      if (btn) { btn.disabled = false; btn.textContent = "Verify"; }
      return;
    }
    const cred = await st.confirmationResult.confirm(code);
    const idToken = await cred.user.getIdToken();
    try { await window.firebase.auth().signOut(); } catch {}
    st.verified = true;
    st.otpSent = false;
    st.idToken = idToken;
    st.confirmationResult = null;
    if (st.timerId) clearInterval(st.timerId);
    syncAdminForgotUI();
    document.getElementById("admForgotNewPass")?.focus();
    showToast("Owner verified ✓ Set your new Admin Passcode.");
  } catch (err) {
    showToast("Incorrect or expired OTP. Please try again.");
    if (btn) { btn.disabled = false; btn.textContent = "Verify"; }
  }
}

async function submitAdminResetPassword(e) {
  e.preventDefault();
  const st = adminForgotState;
  if (!st.verified || !st.idToken) { showToast("Please verify Owner OTP first."); return; }
  const newPassword = document.getElementById("admForgotNewPass")?.value || "";
  const confirmPass = document.getElementById("admForgotConfirmPass")?.value || "";
  if (newPassword.length < 8) { showToast("Admin passcode must be at least 8 characters."); return; }
  if (newPassword !== confirmPass) { showToast("Passcodes do not match."); return; }

  const res = await apiRequest("/admin/reset-password", "POST", {
    email: st.email,
    phone: st.phone,
    firebaseIdToken: st.idToken,
    newPassword
  });
  if (res && res.ok) {
    const recoveredEmail = st.email;
    toggleAdminForgotView(false);
    const em = document.getElementById("admEmail");
    if (em) em.value = recoveredEmail;
    document.getElementById("admPass")?.focus();
    showToast("Admin Passcode reset! Sign in with your new passcode ✓");
  } else {
    showToast(res?._error || "Admin reset failed. Please try again.");
  }
}

function openAdminChangePassModal() {
  document.getElementById("adminChangePassForm")?.reset();
  const sEl = document.getElementById("admChgStrength");
  const mEl = document.getElementById("admChgMatch");
  if (sEl) sEl.innerHTML = "";
  if (mEl) mEl.innerHTML = "";
  openModal("adminChangePassModal");
  enhancePasswordInputs(document.getElementById("adminChangePassModal"));
}

async function handleAdminChangePasscode(e) {
  e.preventDefault();
  const currentPassword = document.getElementById("admCurPass")?.value || "";
  const newPassword = document.getElementById("admNewPass")?.value || "";
  const confirmPass = document.getElementById("admConfirmPass")?.value || "";
  if (newPassword.length < 8) { showToast("New Admin Passcode must be at least 8 characters."); return; }
  if (newPassword !== confirmPass) { showToast("New passcodes do not match."); return; }

  const res = await apiRequest("/admin/change-password", "POST", {
    currentPassword,
    newPassword
  }, true);
  if (res && res.ok) {
    if (res.token) {
      state.adminToken = res.token;
      saveLS(STORAGE_KEYS.ADMIN_TOKEN, res.token);
    }
    e.target.reset();
    closeAllOverlays();
    showToast("Admin Passcode updated securely ✓");
  } else {
    showToast(res?._error || "Failed to update passcode. Verify your current passcode.");
  }
}

/* ---------- 30-MINUTE ADMIN INACTIVITY AUTO-LOCK ---------- */
let _adminIdleTimer = null;
let _adminIdleBound = false;
const ADMIN_IDLE_LIMIT_MS = 30 * 60 * 1000;

function resetAdminIdleTimer() {
  if (!state.isAdmin || state.currentPage !== "admin") return;
  if (_adminIdleTimer) clearTimeout(_adminIdleTimer);
  _adminIdleTimer = setTimeout(() => {
    if (state.isAdmin && state.currentPage === "admin") logoutAdmin(true);
  }, ADMIN_IDLE_LIMIT_MS);
}

function startAdminIdleWatcher() {
  if (state.currentPage !== "admin") return;
  if (!_adminIdleBound) {
    _adminIdleBound = true;
    ["click", "keydown", "touchstart", "mousemove"].forEach(ev =>
      window.addEventListener(ev, resetAdminIdleTimer, { passive: true })
    );
  }
  resetAdminIdleTimer();
}

function stopAdminIdleWatcher() {
  if (_adminIdleTimer) clearTimeout(_adminIdleTimer);
  _adminIdleTimer = null;
}

/* ---------- SELF-CONTAINED LUXURY AUTH & TIMELINE STYLES ---------- */
function injectProAuthStyles() {
  if (document.getElementById("drProAuthStyles")) return;
  const style = document.createElement("style");
  style.id = "drProAuthStyles";
  style.textContent = `
    .pw-field-wrap { position: relative; display: flex; align-items: center; width: 100%; }
    .pw-field-wrap .pw-input { width: 100%; padding-right: 2.75rem !important; }
    .pw-toggle-btn {
      position: absolute; right: 0.55rem; top: 50%; transform: translateY(-50%);
      background: transparent; border: none; color: rgba(243,220,159,0.72);
      cursor: pointer; width: 34px; height: 34px; border-radius: 8px;
      display: inline-flex; align-items: center; justify-content: center;
      transition: color 0.18s ease, background 0.18s ease;
    }
    .pw-toggle-btn:hover, .pw-toggle-btn.active { color: #F3DC9F; background: rgba(243,220,159,0.12); }
    .caps-warn { font-size: 0.72rem; color: #FFE082; margin-top: 0.3rem; letter-spacing: 0.02em; }
    .auth-text-link {
      background: none; border: none; color: var(--gold-light, #F3DC9F);
      font-size: 0.78rem; cursor: pointer; text-decoration: underline; padding: 0;
    }
    .auth-text-link:hover { color: #fff; }
    .pw-strength-wrap { margin-top: 0.4rem; }
    .pw-strength-bars { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-bottom: 0.25rem; }
    .pw-bar { height: 4px; border-radius: 99px; background: rgba(255,255,255,0.12); transition: background 0.2s; }
    .pw-bar.weak { background: #FF6B7A; }
    .pw-bar.fair { background: #FFB84D; }
    .pw-bar.good { background: #E3C16F; }
    .pw-bar.strong { background: #5CE0A0; }
    .pw-strength-meta { display: flex; justify-content: space-between; gap: 0.5rem; font-size: 0.71rem; color: var(--muted, #b5a3a8); flex-wrap: wrap; }
    .pw-lbl-weak { color: #FF8A96; } .pw-lbl-fair { color: #FFD27D; }
    .pw-lbl-good { color: #F3DC9F; } .pw-lbl-strong { color: #7CF2B6; }
    .pw-match-note { font-size: 0.72rem; margin-top: 0.28rem; min-height: 1em; }
    .forgot-panel { display: grid; gap: 0.4rem; }
    .forgot-panel-head {
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;
      font-size: 0.82rem; color: var(--gold-light, #F3DC9F); font-weight: 600; margin-bottom: 0.45rem;
    }
    .order-history-card { padding: 1.2rem 1.3rem !important; }
    .order-history-head { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.8rem; padding-bottom: 0.85rem; border-bottom: 1px solid rgba(243,220,159,0.16); }
    .order-history-items { padding: 0.8rem 0; display: grid; gap: 0.35rem; font-size: 0.88rem; }
    .order-history-line { display: flex; justify-content: space-between; gap: 1rem; color: var(--text-soft, #e5d8dc); }
    .order-history-total { display: flex; justify-content: space-between; gap: 1rem; padding-top: 0.45rem; margin-top: 0.25rem; border-top: 1px dashed rgba(243,220,159,0.2); color: var(--gold-light, #F3DC9F); font-size: 0.96rem; }
    .order-timeline { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.35rem; margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px solid rgba(255,255,255,0.08); }
    .ot-step { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.25rem; opacity: 0.42; }
    .ot-step.done, .ot-step.current { opacity: 1; }
    .ot-dot {
      width: 24px; height: 24px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
      font-size: 0.7rem; font-weight: 700; border: 1px solid rgba(243,220,159,0.35); background: rgba(255,255,255,0.05); color: #fff;
    }
    .ot-step.done .ot-dot { background: rgba(92,224,160,0.22); border-color: #7CF2B6; color: #7CF2B6; }
    .ot-step.current .ot-dot { background: linear-gradient(135deg,#D4AF5A,#F3DC9F); border-color: #F3DC9F; color: #1A0B10; box-shadow: 0 0 12px rgba(243,220,159,0.38); }
    .ot-label { font-size: 0.68rem; color: var(--text-soft, #e5d8dc); }
    .order-timeline-cancelled { margin-top: 0.75rem; padding: 0.55rem 0.75rem; border-radius: 10px; background: rgba(255,90,105,0.12); border: 1px solid rgba(255,130,145,0.3); color: #FFB3BA; font-size: 0.78rem; }
    .admin-security-chip { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.74rem; color: var(--gold-light, #F3DC9F); background: rgba(243,220,159,0.1); border: 1px solid rgba(243,220,159,0.25); padding: 0.28rem 0.7rem; border-radius: 999px; }
    .dr-upload-hud {
      position: fixed; left: 50%; bottom: 5.5rem; transform: translateX(-50%);
      width: min(92vw, 390px); z-index: 3500; padding: 0.9rem 1.05rem; border-radius: 16px;
      background: rgba(22, 12, 17, 0.96); border: 1px solid rgba(243, 220, 159, 0.42);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
    }
    .dr-upload-hud-head { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; font-size: 0.82rem; color: #fff; margin-bottom: 0.45rem; }
    .dr-upload-hud-head strong { color: #F3DC9F; font-size: 0.86rem; }
    .dr-upload-hud-track { width: 100%; height: 7px; border-radius: 99px; background: rgba(255,255,255,0.12); overflow: hidden; }
    .dr-upload-hud-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, #A8324B, #D4AF5A, #F3DC9F); transition: width 0.18s ease; }
    .dr-upload-hud-sub { margin-top: 0.42rem; font-size: 0.72rem; color: #d8c6cb; }
    .editor-cover-badge {
      position: absolute; left: 8px; top: 8px; z-index: 3;
      background: rgba(20, 10, 14, 0.86); color: #F3DC9F; border: 1px solid rgba(243,220,159,0.5);
      font-size: 0.68rem; font-weight: 700; letter-spacing: 0.05em; padding: 3px 9px; border-radius: 999px;
      pointer-events: none;
    }
    .gallery-chip-media { position: relative; }
    .gallery-slide-badge {
      position: absolute; left: 6px; top: 6px; z-index: 2;
      background: rgba(18, 9, 13, 0.88); color: #F3DC9F; border: 1px solid rgba(243,220,159,0.48);
      font-size: 0.66rem; font-weight: 700; padding: 2px 7px; border-radius: 999px; pointer-events: none;
    }
    .gallery-video-badge {
      position: absolute; right: 6px; bottom: 6px; z-index: 2;
      background: rgba(125, 35, 55, 0.9); color: #fff; border: 1px solid rgba(243,220,159,0.4);
      font-size: 0.6rem; font-weight: 600; padding: 2px 6px; border-radius: 6px; pointer-events: none;
    }
    .gallery-seq-row {
      display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 5px;
    }
    .gallery-mini-btn.seq {
      background: rgba(255,255,255,0.08); color: #F3DC9F; border: 1px solid rgba(243,220,159,0.28);
      font-weight: 700; font-size: 0.78rem; padding: 3px 0; border-radius: 7px; cursor: pointer;
    }
    .gallery-mini-btn.seq:hover:not(:disabled) { background: rgba(243,220,159,0.22); }
    .gallery-mini-btn.seq:disabled { opacity: 0.28; cursor: not-allowed; }
    .gallery-mini-btn.rep {
      background: rgba(125, 35, 55, 0.45); color: #F3DC9F; border: 1px solid rgba(243,220,159,0.35);
      font-weight: 700; cursor: pointer;
    }
    .gallery-mini-btn.rep:hover { background: rgba(125, 35, 55, 0.78); }
    /* ===== CROSS-BROWSER 60FPS ENGINE (DESKTOP FROSTED GLASS + LIGHTWEIGHT GLOWS + iOS/MOBILE FIXES) ===== */
    /* Replace heavy GPU filter:blur() orbs on desktop with crisp static radial-gradient glows (keeps luxury ambience at 0% GPU cost) */
    .orb, .orb-1, .orb-2 {
      animation: none !important;
      filter: none !important;
      pointer-events: none !important;
    }
    .orb-1 {
      background: radial-gradient(circle at center, rgba(168, 50, 75, 0.28) 0%, rgba(125, 35, 55, 0.12) 45%, rgba(16, 8, 12, 0) 72%) !important;
    }
    .orb-2 {
      background: radial-gradient(circle at center, rgba(212, 175, 90, 0.20) 0%, rgba(168, 50, 75, 0.09) 45%, rgba(16, 8, 12, 0) 72%) !important;
    }
    .pdp-swipe-track {
      -webkit-overflow-scrolling: touch;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .pdp-swipe-track::-webkit-scrollbar,
    .pdp-thumbs::-webkit-scrollbar {
      display: none;
    }
    .pdp-thumbs {
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    @media (hover: hover) and (pointer: fine) {
      .pdp-swipe-track { cursor: grab; }
      .pdp-swipe-track.is-dragging { cursor: grabbing; user-select: none; }
    }
    .pdp-slide {
      position: relative;
      scroll-snap-align: start;
      scroll-snap-stop: always;
      background-color: #1a0d13;
    }
    .pdp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .product-media {
      background-color: #1a0d13;
    }
    .product-card {
      content-visibility: visible !important;
      contain: none !important;
    }
    .video-tap-play-btn {
      position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
      z-index: 6; background: rgba(20, 10, 15, 0.86); color: #F3DC9F;
      border: 1px solid rgba(243, 220, 159, 0.6); border-radius: 999px;
      padding: 0.55rem 1.15rem; font-size: 0.84rem; font-weight: 700;
      letter-spacing: 0.04em; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.45);
    }
    .pdp-sticky-bar {
      padding-bottom: calc(0.65rem + env(safe-area-inset-bottom, 0px)) !important;
    }
    .dr-upload-hud {
      bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
    }
    /* Always show images immediately (never trapped at opacity: 0) + speed-aware arrival glide */
    .product-media img.dr-fade-img,
    .hero-motif img.dr-fade-img,
    .pdp-slide img.dr-fade-img {
      opacity: 1;
    }
    @keyframes drSoftGlide {
      from { opacity: 0.58; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .dr-glide-in {
      animation: drSoftGlide 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @media (max-width: 560px) { .ot-label { font-size: 0.62rem; } .ot-dot { width: 21px; height: 21px; font-size: 0.64rem; } }
  `;
  document.head.appendChild(style);
}

/* =====================================================================
   SEO, OPEN GRAPH SYNC & AKOLA LOCALBUSINESS / PRODUCT JSON-LD ENGINE
===================================================================== */
const SEO_SITE_ORIGIN = "https://divineraybybhagyashree.in";
const SEO_DEFAULT_IMAGE = "https://divineraybybhagyashree.in/logo.png";

function upsertMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonicalLink(url) {
  if (!url) return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

function injectLocalBusinessSchema() {
  if (document.getElementById("drLocalBusinessSchema")) return;
  // Also skip if page already contains a static ClothingStore JSON-LD
  const existing = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
    .some(s => (s.textContent || "").includes('"ClothingStore"'));
  if (existing) return;

  const schemaObj = {"@context": "https://schema.org", "@type": "ClothingStore", "@id": "https://divineraybybhagyashree.in/#boutique", "name": "Divine Ray by Bhagyashree", "alternateName": "DIVINE RAY by Bhagyashree", "description": "Luxury women's saree and ethnic wear boutique at Jawahar Nagar Square, Akola, Maharashtra. Curated Paithani, Patola Silk, Katan Silk, Mashru Silk, Maheshwari, Tussar, Bagru, and contemporary sarees with live WhatsApp video shopping and Pan-India delivery.", "url": "https://divineraybybhagyashree.in/", "logo": "https://divineraybybhagyashree.in/logo.png", "image": "https://divineraybybhagyashree.in/logo.png", "telephone": "+91-7977990075", "email": "Bhagyashree.rane45@gmail.com", "priceRange": "₹1,450 - ₹4,950", "currenciesAccepted": "INR", "paymentAccepted": "UPI, Credit Card, Debit Card, NetBanking, Razorpay, Cash", "address": {"@type": "PostalAddress", "streetAddress": "Jawahar Nagar Square", "addressLocality": "Akola", "addressRegion": "Maharashtra", "postalCode": "444001", "addressCountry": "IN"}, "geo": {"@type": "GeoCoordinates", "latitude": 20.7002, "longitude": 77.0082}, "areaServed": [{"@type": "City", "name": "Akola"}, {"@type": "State", "name": "Maharashtra"}, {"@type": "Country", "name": "India"}], "sameAs": ["https://www.instagram.com/divineray_by_bhagyashree"], "contactPoint": {"@type": "ContactPoint", "telephone": "+91-7977990075", "contactType": "customer service", "areaServed": "IN", "availableLanguage": ["English", "Hindi", "Marathi"]}};
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = "drLocalBusinessSchema";
  script.textContent = JSON.stringify(schemaObj);
  document.head.appendChild(script);
}

function updateProductSeoAndSchema(p, reviews = []) {
  if (!p) return;
  const canonicalUrl = `${SEO_SITE_ORIGIN}/product.html?id=${encodeURIComponent(p.id)}`;
  const firstPhoto = getProductMediaList(p).find(m => !isVideoMedia(m) && !m.startsWith("data:")) || "";
  const absImg = firstPhoto
    ? (firstPhoto.startsWith("http") ? firstPhoto : `${SEO_SITE_ORIGIN}/${firstPhoto.replace(/^\/+/, "")}`)
    : SEO_DEFAULT_IMAGE;
  const pageTitle = `${p.name} (₹${Number(p.price).toLocaleString("en-IN")}) | Divine Ray by Bhagyashree, Akola`;
  const pageDesc = p.desc || `Shop ${p.name} at Divine Ray by Bhagyashree, Jawahar Nagar Square, Akola.`;

  document.title = pageTitle;
  upsertCanonicalLink(canonicalUrl);
  upsertMetaTag("name", "description", pageDesc);
  upsertMetaTag("property", "og:type", "product");
  upsertMetaTag("property", "og:url", canonicalUrl);
  upsertMetaTag("property", "og:title", pageTitle);
  upsertMetaTag("property", "og:description", pageDesc);
  upsertMetaTag("property", "og:image", absImg);
  upsertMetaTag("name", "twitter:title", pageTitle);
  upsertMetaTag("name", "twitter:description", pageDesc);
  upsertMetaTag("name", "twitter:image", absImg);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": p.name,
    "sku": p.id,
    "category": p.category,
    "description": pageDesc,
    "image": [absImg],
    "brand": {
      "@type": "Brand",
      "name": "Divine Ray by Bhagyashree"
    },
    "offers": {
      "@type": "Offer",
      "url": canonicalUrl,
      "priceCurrency": "INR",
      "price": String(p.price),
      "availability": p.stock === "Out of Stock"
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition",
      "seller": {
        "@type": "ClothingStore",
        "name": "Divine Ray by Bhagyashree",
        "url": `${SEO_SITE_ORIGIN}/`
      }
    }
  };

  const revCount = Array.isArray(reviews) && reviews.length ? reviews.length : Number(p.reviewCount || 0);
  const avgRating = Array.isArray(reviews) && reviews.length
    ? Number((reviews.reduce((s, r) => s + Number(r.rating || 5), 0) / reviews.length).toFixed(1))
    : Number(p.avgRating || 0);
  if (revCount > 0 && avgRating > 0) {
    schemaData.aggregateRating = {
      "@type": "AggregateRating",
      "ratingValue": String(avgRating),
      "reviewCount": String(revCount)
    };
  }

  let script = document.getElementById("drProductSchema");
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "drProductSchema";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaData);
}

/* =====================================================================
   MULTIPAGE BOOTSTRAPPER
===================================================================== */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

document.addEventListener("DOMContentLoaded", () => {
  injectProAuthStyles();
  injectGlobalShell();
  injectLocalBusinessSchema();
  applySavedA11y();
  enhancePasswordInputs(document);
  updateHeaderBadges();

  if (state.currentPage === "home") renderHome();
  if (state.currentPage === "shop") {
    const params = new URLSearchParams(location.search);
    if (params.get("cat")) state.activeCategory = params.get("cat");
    renderShop();
  }
  if (state.currentPage === "product") {
    renderProductPage();
  }
  if (state.currentPage === "account") {
    renderAccountView();
    if (location.hash === "#register" && !state.activeUser) switchAuthTab("register");
    if (location.hash === "#wishlist" && state.activeUser) switchCustDashTab("wishlist");
    syncCustomerOrders();
  }
  if (state.currentPage === "admin") {
    renderAdminView(true);
  }

  syncPublicCatalogue();
  if (state.activeUser?.email) syncLoggedInCustomerBag();

  // Luxury Floating CTA SVG Icons + Smooth Scroll Reveal
  const igBtn = document.querySelector(".ig-float");
  const waBtn = document.querySelector(".wa-float");
  if (igBtn) {
    igBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5"></rect>
        <circle cx="12" cy="12" r="4.2"></circle>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
      </svg>
      <span>Instagram</span>
    `;
  }
  if (waBtn) {
    waBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"></path>
        <path d="M9.5 9.3c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.1.7l-.4.5c.5.9 1.3 1.7 2.2 2.2l.5-.4c.2-.2.4-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.9.4-3.7-.5-1.7-.8-3-2.1-3.8-3.8-.9-1.8-.8-3.1-.5-3.7z"></path>
      </svg>
      <span>WhatsApp</span>
    `;
  }
  if (igBtn || waBtn) {
    // Zero-scroll-listener CTA reveal using a 1px top sentinel (zero JS execution during fast scroll flings!)
    if ("IntersectionObserver" in window) {
      const sentinel = document.createElement("div");
      sentinel.setAttribute("aria-hidden", "true");
      sentinel.style.cssText = "position:absolute;top:0;left:0;width:1px;height:220px;pointer-events:none;visibility:hidden;";
      document.body.prepend(sentinel);
      const ctaObs = new IntersectionObserver((entries) => {
        const show = !entries[0].isIntersecting;
        igBtn?.classList.toggle("cta-visible", show);
        waBtn?.classList.toggle("cta-visible", show);
      }, { threshold: 0 });
      ctaObs.observe(sentinel);
    } else {
      igBtn?.classList.add("cta-visible");
      waBtn?.classList.add("cta-visible");
    }
  }

  // Soft fade + slide-up scroll reveal for page cards & sections (one-time, never re-hides)
  initSmoothScrollReveal(document);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeAllOverlays(); return; }
  if (state.currentPage === "product" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    const tag = (document.activeElement?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (document.getElementById("overlay")?.classList.contains("open")) return;
    e.preventDefault();
    stepPdpSlide(e.key === "ArrowRight" ? 1 : -1);
  }
});
