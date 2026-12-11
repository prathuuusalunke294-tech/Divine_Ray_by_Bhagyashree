/* =====================================================================
   DIVINE RAY BY BHAGYASHREE — ENTERPRISE MULTIPAGE CORE ENGINE
   Live PythonAnywhere Cloud Sync + Shared Cart/Auth + Automated PDFs
===================================================================== */
const API_CONFIG = {
  USE_BACKEND: true,
  BASE_URL: "https://divineray.pythonanywhere.com/api",
  INTERNAL_MAX_PRICE: 5000,
  WHATSAPP_NUMBER: "917977990075",
  ADMIN_EMAIL: "Bhagyashree.rane45@gmail.com",
  ADMIN_PASS: "DivineAdmin@2026"
};

const isCloudConfigured = () => API_CONFIG.USE_BACKEND && !API_CONFIG.BASE_URL.includes("YOUR_USERNAME");

const DEFAULT_PRODUCTS = [
  { id: "DR-SAR-01", name: "Mul Cotton Saree", category: "Handloom & Prints", price: 1450, color: "Ivory Cream & Soft Gold Zari", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: true, img: "", palette: ["#6D4C3D", "#D9C3A3", "#2A1B14"], desc: "Feather-light, breathable handspun mulmul cotton drape finished with a delicate zari border—effortless grace for warm Indian days." },
  { id: "DR-SAR-02", name: "Super Net Saree", category: "Contemporary Drapes", price: 1850, color: "Blush Rose & Champagne", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#6B2D3E", "#C98A99", "#240D15"], desc: "Graceful airy super net drape featuring subtle shimmer motifs and crisp scalloped edging for receptions and evening gatherings." },
  { id: "DR-SAR-03", name: "Patola Silk", category: "Heritage Silks", price: 4650, color: "Royal Garnet & Mustard Gold", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "Limited Pieces", featured: true, img: "", palette: ["#6A1D30", "#D4AF5A", "#1E4D40"], desc: "Iconic Patola-inspired geometric silk weave in jewel hues with a richly woven pallu—a standout celebratory heirloom drape." },
  { id: "DR-SAR-04", name: "Katan Silk", category: "Heritage Silks", price: 4450, color: "Deep Emerald & Antique Gold", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#153B34", "#D4AF5A", "#0D2420"], desc: "Lustrous twisted-yarn Katan silk boasting intricate floral butis and a regal Banarasi-inspired zari border." },
  { id: "DR-SAR-05", name: "Mashru Silk", category: "Heritage Silks", price: 3950, color: "Saffron Plum & Satin Sheen", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#5E2341", "#D49B4B", "#2A0F1D"], desc: "Traditional satin-faced Mashru weave offering liquid silk gleam outside and soft breathable cotton comfort within." },
  { id: "DR-SAR-06", name: "Maheshwari", category: "Handloom & Prints", price: 3250, color: "Peacock Teal & Temple Zari", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: true, img: "", palette: ["#1A4B5C", "#D4AF37", "#0E2933"], desc: "Timeless Narmada-inspired Maheshwari weave crafted with reversible geometric borders and understated royal sheen." },
  { id: "DR-SAR-07", name: "Bagru Printed", category: "Handloom & Prints", price: 1950, color: "Indigo & Madder Earth", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#24344D", "#C76B4E", "#121B29"], desc: "Authentic Rajasthan Bagru block-printed weave crafted in earthy natural tones with rhythmic botanical motifs." },
  { id: "DR-SAR-08", name: "Chiffon", category: "Contemporary Drapes", price: 1650, color: "Midnight Wine & Silver Dust", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#4A1A2E", "#A65A76", "#1D0912"], desc: "Fluid, weightless chiffon that drapes like silk mist—tailored for effortless poise from daytime luncheons to soirées." },
  { id: "DR-SAR-09", name: "Georgette", category: "Contemporary Drapes", price: 2150, color: "Champagne Mauve & Fine Zari", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#523247", "#C6939D", "#23141F"], desc: "Textured flowy georgette drape with crisp pleats, flattering silhouette, and luminous festive border detailing." },
  { id: "DR-SAR-10", name: "Bandhani Printed Saree", category: "Handloom & Prints", price: 2450, color: "Sindoor Crimson & Gold Dots", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#8B1E24", "#E2B14C", "#3D0A0F"], desc: "Vibrant festive Bandhani print studded with traditional dot motifs and contrast golden edging." },
  { id: "DR-SAR-11", name: "Paithani", category: "Heritage Silks", price: 4950, color: "Maharashtrian Magenta & Peacock Gold", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "Limited Pieces", featured: true, img: "", palette: ["#7A163F", "#E3C16F", "#1B5647"], desc: "Pride of Maharashtra—luminous Paithani specialty drape graced with signature peacock-motif pallu and oblique square borders." },
  { id: "DR-SAR-12", name: "Tussar", category: "Heritage Silks", price: 4200, color: "Raw Honey Gold & Temple Rust", spec: "5.5m Saree + Unstitched Blouse Piece", stock: "In Stock", featured: false, img: "", palette: ["#8F6836", "#DFC08A", "#3B2416"], desc: "Richly textured Tussar silk featuring organic raw-gold slub lustre and artisanal hand-inspired borders for dignified elegance." }
];

const STORAGE_KEYS = {
  PRODUCTS: "dr_v3_products",
  ORDERS: "dr_v3_orders",
  CUSTOMERS: "dr_v3_customers",
  BOOKINGS: "dr_v3_bookings",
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

let state = {
  products: loadLS(STORAGE_KEYS.PRODUCTS, null) || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
  orders: loadLS(STORAGE_KEYS.ORDERS, [{
    id: "DR-1042", date: new Date().toLocaleDateString("en-IN"),
    customerName: "Ananya Deshmukh", customerEmail: "ananya.demo@example.com",
    customerPhone: "9823011223", address: "Civil Lines, Akola",
    deliveryMode: "Akola Store Pickup (Free)", paymentMode: "Pay at Akola Store",
    items: [{ id: "DR-SAR-11", name: "Paithani", price: 4950, qty: 1 }],
    subtotal: 4950, discount: 0, total: 4950, status: "Confirmed", policyAccepted: true
  }]),
  customers: loadLS(STORAGE_KEYS.CUSTOMERS, [{
    name: "Ananya Deshmukh", email: "ananya.demo@example.com",
    phone: "9823011223", address: "Civil Lines, Akola",
    password: "demo123", joined: new Date().toLocaleDateString("en-IN")
  }]),
  bookings: loadLS(STORAGE_KEYS.BOOKINGS, []),
  cart: loadLS(STORAGE_KEYS.CART, []),
  wishlist: loadLS(STORAGE_KEYS.WISHLIST, []),
  activeUser: loadLS(STORAGE_KEYS.USER, null),
  isAdmin: loadLS(STORAGE_KEYS.ADMIN, false),
  adminToken: loadLS(STORAGE_KEYS.ADMIN_TOKEN, ""),
  a11y: loadLS(STORAGE_KEYS.A11Y, { scale: 1, highContrast: false, readableFont: false, reducedMotion: false }),
  cloudOnline: false,
  activeCategory: "All",
  maxPriceFilter: 5000,
  couponApplied: false,
  currentPage: document.body.dataset.page || "home"
};
saveLS(STORAGE_KEYS.PRODUCTS, state.products);

function escapeHTML(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* =====================================================================
   SHARED CHROME INJECTION (HEADER, FOOTER, DRAWERS, MODALS, CTAs)
===================================================================== */
function injectGlobalShell() {
  const page = state.currentPage;
  const isAdminPage = page === "admin";

  // Ambient Background
  if (!document.querySelector(".ambient-stage")) {
    document.body.insertAdjacentHTML("afterbegin", `
      <div class="ambient-stage" aria-hidden="true"></div>
      <div class="ambient-grid" aria-hidden="true"></div>
      <div class="orb orb-1" aria-hidden="true"></div>
      <div class="orb orb-2" aria-hidden="true"></div>
    `);
  }

  // Header Slot
  const headerSlot = document.getElementById("siteHeader");
  if (headerSlot) {
    const navItems = [
      { id: "home", href: "index.html", label: "Home" },
      { id: "shop", href: "shop.html", label: "Collection" },
      { id: "services", href: "services.html", label: "Services" },
      { id: "about", href: "about.html", label: "About" },
      { id: "contact", href: "contact.html", label: "Contact" },
      { id: "account", href: "account.html", label: "Account" }
    ];

    headerSlot.innerHTML = `
      <div class="top-bar">
        <div>Jawahar Nagar Square, Akola • Luxury Women's Boutique</div>
        <div class="top-bar-center">${isAdminPage ? "✦ Executive Admin Workspace ✦" : "✦ Strict Policy: No Return, No Exchange ✦"}</div>
        <div class="top-bar-links">
          <a href="tel:+917977990075">📞 7977990075</a>
          <a href="https://www.instagram.com/divineray_by_bhagyashree?fqnt=YjhteHRwbnp4YWhx" target="_blank" rel="noopener">Instagram ↗</a>
          ${isAdminPage ? `<a href="index.html">View Storefront ↗</a>` : `<a href="admin.html">Admin</a>`}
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
            ${navItems.map(n => `<a class="nav-link ${page === n.id ? "active" : ""}" href="${n.href}">${n.label}</a>`).join("")}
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
          ${navItems.map(n => `<a class="nav-link ${page === n.id ? "active" : ""}" href="${n.href}">${n.label}</a>`).join("")}
          <a class="nav-link ${isAdminPage ? "active" : ""}" href="admin.html">Admin Desk</a>
        </div>
      </header>
    `;
  }

  // Footer Slot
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
                <li>📸 <a href="https://www.instagram.com/divineray_by_bhagyashree?fqnt=YjhteHRwbnp4YWhx" target="_blank" rel="noopener">@divineray_by_bhagyashree ↗</a></li>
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

  // Shared Overlays, Cart Drawer, Quick View, Accessibility Modal & Floating CTAs
  if (!document.getElementById("overlay")) {
    const floatingCtas = isAdminPage ? "" : `
      <a class="ig-float" href="https://www.instagram.com/divineray_by_bhagyashree?fqnt=YjhteHRwbnp4YWhx" target="_blank" rel="noopener" aria-label="Follow Divine Ray on Instagram">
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

async function syncPublicCatalogue() {
  const res = await apiRequest("/products", "GET");
  if (res && Array.isArray(res.products) && res.products.length) {
    state.products = res.products;
    saveLS(STORAGE_KEYS.PRODUCTS, state.products);
    if (state.currentPage === "home") renderHome();
    if (state.currentPage === "shop") renderShop();
    if (state.currentPage === "account") renderAccountView();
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
    if (Array.isArray(res.products)) state.products = res.products;
    if (Array.isArray(res.orders)) state.orders = res.orders;
    if (Array.isArray(res.bookings)) state.bookings = res.bookings;
    if (Array.isArray(res.customers)) state.customers = res.customers;
    saveLS(STORAGE_KEYS.PRODUCTS, state.products);
    saveLS(STORAGE_KEYS.ORDERS, state.orders);
    saveLS(STORAGE_KEYS.BOOKINGS, state.bookings);
    saveLS(STORAGE_KEYS.CUSTOMERS, state.customers);
    renderAdminView(false);
    if (!silent) showToast("Synced live data from cloud ☁️");
  }
}

/* =====================================================================
   MEDIA RENDERER (IMAGES + VIDEOS + BESPOKE WOVEN SVG FALLBACK)
===================================================================== */
function isVideoMedia(src) {
  return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src) || src.startsWith("data:video");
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

function renderProductMedia(prod) {
  const src = (prod.img || "").trim();
  if (src) {
    if (isVideoMedia(src)) {
      return `<video src="${escapeHTML(src)}" autoplay muted loop playsinline aria-label="${escapeHTML(prod.name)}"></video>`;
    }
    return `<img src="${escapeHTML(src)}" alt="${escapeHTML(prod.name)}" loading="lazy" />`;
  }
  return generateWovenSVG(prod);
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
  doc.text(`Payment: ${order.paymentMode}`, 112, 91.5);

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

  doc.save(`DivineRay_Receipt_${order.id}.pdf`);
  showToast(`Downloaded Receipt for ${order.id} 📄`);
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

  const imgCache = await Promise.all(available.map(p => loadImageDataURL((p.img || "").trim())));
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

  doc.save(`DivineRay_WhatsApp_Catalogue_${new Date().toISOString().slice(0, 10)}.pdf`);
  showToast("WhatsApp Catalogue PDF downloaded! Ready to share 📄");
}

/* =====================================================================
   CSV EXPORT UTILITIES (ENTERPRISE ADMIN ANALYTICS)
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
   PRODUCT CARDS, HOME & SHOP PAGE LOGIC
===================================================================== */
function productCardHTML(p) {
  const wished = state.wishlist.includes(p.id);
  const isOut = p.stock === "Out of Stock";
  return `
    <article class="product-card">
      <div class="product-media">
        ${renderProductMedia(p)}
        <span class="product-cat-tag">${escapeHTML(p.category)}</span>
        <button class="wish-btn ${wished ? "active" : ""}" onclick="toggleWishlist('${p.id}')" title="Save to Wishlist" aria-label="Save ${escapeHTML(p.name)}">${wished ? "♥" : "♡"}</button>
      </div>
      <div class="product-body">
        <h3 class="product-title">${escapeHTML(p.name)}</h3>
        <p class="product-desc">${escapeHTML(p.desc)}</p>
        <div class="product-meta">
          <span class="price">₹${Number(p.price).toLocaleString("en-IN")}</span>
          <span class="stock-pill ${isOut ? "out" : ""}">${escapeHTML(p.stock)}</span>
        </div>
        <div class="product-btns">
          <button class="btn btn-outline btn-sm" onclick="openQuickView('${p.id}')">Quick View</button>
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
  }
  const heroSlot = document.getElementById("heroArtSlot");
  if (heroSlot) {
    const heroProd = state.products.find(p => p.name.toLowerCase().includes("paithani")) || state.products[0];
    if (heroProd) heroSlot.innerHTML = renderProductMedia(heroProd);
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
}

function openQuickView(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  const isOut = p.stock === "Out of Stock";
  const waText = encodeURIComponent(`Hello Divine Ray by Bhagyashree, I would like to see a live preview / enquire about ${p.name} (₹${p.price}).`);
  document.getElementById("quickViewBody").innerHTML = `
    <div class="grid-2" style="gap:1.5rem; align-items:center;">
      <div style="border-radius:16px; overflow:hidden; border:1px solid rgba(243,220,159,0.3); max-height:340px;">${renderProductMedia(p)}</div>
      <div>
        <span class="eyebrow">${escapeHTML(p.category)}</span>
        <h2 style="font-family:var(--font-serif); font-size:2rem; color:#fff; line-height:1.15;">${escapeHTML(p.name)}</h2>
        <div class="price" style="font-size:1.9rem; margin:0.5rem 0;">₹${Number(p.price).toLocaleString("en-IN")}</div>
        <p style="font-size:0.9rem; color:var(--text-soft); margin-bottom:0.9rem;">${escapeHTML(p.desc)}</p>
        <div style="font-size:0.84rem; margin-bottom:1rem; display:grid; gap:0.35rem; color:var(--text-soft);">
          <div><strong style="color:var(--gold-light);">Featured Shade:</strong> ${escapeHTML(p.color || "Signature Boutique Shade")}</div>
          <div><strong style="color:var(--gold-light);">Details:</strong> ${escapeHTML(p.spec || "5.5m Drape + Unstitched Blouse Piece")}</div>
          <div><strong style="color:var(--gold-light);">Availability:</strong> ${escapeHTML(p.stock)}</div>
        </div>
        <div class="policy-alert" style="padding:0.75rem 0.95rem; font-size:0.8rem; margin-bottom:1.1rem;">
          <strong>Policy Notice:</strong> Strict <strong>No Return, No Exchange Policy</strong>. <a href="refund.html" style="text-decoration:underline; color:var(--gold-light);">Read full policy</a>.
        </div>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" ${isOut ? "disabled style='opacity:0.45;'" : ""} onclick="addToCart('${p.id}'); closeAllOverlays();">${isOut ? "Sold Out" : "Add to Bag"}</button>
          <a class="btn btn-outline btn-sm" href="https://wa.me/${API_CONFIG.WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener">WhatsApp Preview</a>
        </div>
      </div>
    </div>
  `;
  openModal("quickViewModal");
}

/* =====================================================================
   SHARED WISHLIST, SHOPPING BAG & CHECKOUT
===================================================================== */
function toggleWishlist(id) {
  if (state.wishlist.includes(id)) { state.wishlist = state.wishlist.filter(x => x !== id); showToast("Removed from Wishlist"); }
  else { state.wishlist.push(id); showToast("Saved to Wishlist ♡"); }
  saveLS(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateHeaderBadges();
  if (state.currentPage === "home") renderHome();
  if (state.currentPage === "shop") renderShop();
  if (state.currentPage === "account") renderAccountView();
}

function addToCart(id) {
  const p = state.products.find(x => x.id === id);
  if (!p || p.stock === "Out of Stock") return;
  const existing = state.cart.find(c => c.id === id);
  if (existing) { existing.qty += 1; existing.price = p.price; existing.name = p.name; }
  else state.cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  saveLS(STORAGE_KEYS.CART, state.cart);
  updateHeaderBadges();
  showToast(`Added ${p.name} to your Shopping Bag`);
  openCart();
}

function changeCartQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(c => c.id !== id);
  saveLS(STORAGE_KEYS.CART, state.cart);
  updateHeaderBadges();
  renderCart();
}

function applyCoupon() {
  const code = (document.getElementById("couponInput")?.value || "").trim().toUpperCase();
  if (code === "DIVINE10") { state.couponApplied = true; showToast("Coupon DIVINE10 applied — 10% off!"); renderCart(); }
  else showToast("Invalid code. Try DIVINE10 for 10% off.");
}

function openCart() {
  renderCart();
  document.getElementById("overlay")?.classList.add("open");
  document.getElementById("cartDrawer")?.classList.add("open");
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

  body.innerHTML = `
    ${state.cart.map(item => {
      const prod = state.products.find(p => p.id === item.id) || DEFAULT_PRODUCTS[0];
      return `
        <div class="cart-item">
          <div class="cart-thumb">${renderProductMedia(prod)}</div>
          <div style="flex:1;">
            <div style="font-family:var(--font-serif); font-size:1.18rem; font-weight:600; color:#fff;">${escapeHTML(item.name)}</div>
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
    <div class="lux-card" style="padding:1.1rem; margin-top:0.8rem;">
      <h4 style="font-family:var(--font-serif); font-size:1.3rem; color:#fff; margin-bottom:0.8rem;">Checkout Details</h4>
      <form id="checkoutForm" onsubmit="placeOrder(event)">
        <div class="form-group"><input class="input-field" id="chkName" required placeholder="Full Name *" value="${escapeHTML(state.activeUser?.name || "")}" /></div>
        <div class="form-group"><input class="input-field" id="chkPhone" required placeholder="Mobile / WhatsApp Number *" value="${escapeHTML(state.activeUser?.phone || "")}" /></div>
        <div class="form-group"><input class="input-field" type="email" id="chkEmail" required placeholder="Email Address *" value="${escapeHTML(state.activeUser?.email || "")}" /></div>
        <div class="form-group">
          <select class="select-field" id="chkDelivery">
            <option value="Akola Store Pickup (Free)">Akola Boutique Pickup — Jawahar Nagar Sq. (Free)</option>
            <option value="Standard Courier Dispatch">Courier Delivery (Confirmed on WhatsApp)</option>
          </select>
        </div>
        <div class="form-group"><input class="input-field" id="chkAddress" required placeholder="Full Delivery Address / Akola Area *" value="${escapeHTML(state.activeUser?.address || "")}" /></div>
        <div class="form-group">
          <select class="select-field" id="chkPayment">
            <option value="UPI / WhatsApp Confirmation">UPI / Confirm via WhatsApp (7977990075)</option>
            <option value="Pay at Akola Store">Pay at Jawahar Nagar Square Boutique</option>
          </select>
        </div>
        <label style="display:flex; gap:0.55rem; align-items:flex-start; font-size:0.79rem; color:var(--text); background:rgba(168,50,75,0.2); padding:0.7rem; border-radius:12px; border:1px solid rgba(243,220,159,0.3); cursor:pointer;">
          <input type="checkbox" id="chkPolicy" required style="margin-top:3px; accent-color:var(--gold);" />
          <span>I agree to Divine Ray's <a href="terms.html" target="_blank" style="color:var(--gold-light); text-decoration:underline;">Terms & Conditions</a>, <a href="privacy.html" target="_blank" style="color:var(--gold-light); text-decoration:underline;">Privacy Policy</a>, and <a href="refund.html" target="_blank" style="color:var(--gold-light); text-decoration:underline;">Cancellation & Refund Policy</a> (Strict No Return, No Exchange).</span>
        </label>
      </form>
    </div>
  `;

  foot.innerHTML = `
    <div style="display:grid; gap:0.32rem; font-size:0.88rem; margin-bottom:0.85rem;">
      <div style="display:flex; justify-content:space-between;"><span>Subtotal</span><span>₹${subtotal.toLocaleString("en-IN")}</span></div>
      ${discount ? `<div style="display:flex; justify-content:space-between; color:#9CF2C4;"><span>Discount (DIVINE10)</span><span>- ₹${discount.toLocaleString("en-IN")}</span></div>` : ""}
      <div style="display:flex; justify-content:space-between; font-weight:700; font-size:1.08rem; color:var(--gold-light); border-top:1px solid rgba(243,220,159,0.2); padding-top:0.45rem;"><span>Total Payable</span><span>₹${total.toLocaleString("en-IN")}</span></div>
    </div>
    <button class="btn btn-gold" style="width:100%;" onclick="document.getElementById('checkoutForm').requestSubmit()">Place Order</button>
  `;
}

async function placeOrder(e) {
  e.preventDefault();
  if (!document.getElementById("chkPolicy").checked) { showToast("Please accept the Terms & Policy to continue."); return; }
  const subtotal = state.cart.reduce((s, i) => s + Number(i.price) * i.qty, 0);
  const discount = state.couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const order = {
    id: "DR-" + Math.floor(1000 + Math.random() * 9000),
    date: new Date().toLocaleDateString("en-IN"),
    customerName: document.getElementById("chkName").value.trim(),
    customerPhone: document.getElementById("chkPhone").value.trim(),
    customerEmail: document.getElementById("chkEmail").value.trim().toLowerCase(),
    deliveryMode: document.getElementById("chkDelivery").value,
    address: document.getElementById("chkAddress").value.trim(),
    paymentMode: document.getElementById("chkPayment").value,
    items: [...state.cart],
    subtotal, discount, total,
    status: "Pending", policyAccepted: true, paymentStatus: "Unpaid"
  };

  state.orders.unshift(order);
  saveLS(STORAGE_KEYS.ORDERS, state.orders);
  await apiRequest("/orders", "POST", order);

  state.cart = [];
  state.couponApplied = false;
  saveLS(STORAGE_KEYS.CART, state.cart);
  updateHeaderBadges();

  const itemSummary = order.items.map(i => `${i.name} x${i.qty} (₹${i.price})`).join(", ");
  const waMsg = encodeURIComponent(`Hello Divine Ray by Bhagyashree! New Order ${order.id}\nName: ${order.customerName}\nPhone: ${order.customerPhone}\nItems: ${itemSummary}\nTotal: ₹${order.total}\nDelivery: ${order.deliveryMode}\nPolicy: Accepted No Return, No Exchange.`);

  document.getElementById("cartBody").innerHTML = `
    <div style="text-align:center; padding:2rem 0.6rem;">
      <div style="font-size:2.6rem; color:var(--gold-light);">✦</div>
      <h3 style="font-family:var(--font-serif); font-size:1.9rem; color:#fff;">Order Received!</h3>
      <p style="font-weight:700; color:var(--gold-light); margin:0.4rem 0;">Order ID: ${order.id}</p>
      <p style="font-size:0.88rem; color:var(--text-soft); margin-bottom:1.4rem;">Your order is synced with the Divine Ray Boutique Desk. Download your branded PDF receipt & care card or confirm instantly on WhatsApp.</p>
      <div style="display:grid; gap:0.7rem;">
        <button class="btn btn-primary" onclick="generateOrderInvoicePDF('${order.id}')">📄 Download Branded PDF Receipt</button>
        <a class="btn btn-gold" href="https://wa.me/${API_CONFIG.WHATSAPP_NUMBER}?text=${waMsg}" target="_blank" rel="noopener">Confirm on WhatsApp ↗</a>
        <a class="btn btn-outline btn-sm" href="account.html">Track in My Account</a>
      </div>
    </div>
  `;
  document.getElementById("cartFooter").innerHTML = "";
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
  if (lf) lf.style.display = tab === "login" ? "block" : "none";
  if (rf) rf.style.display = tab === "register" ? "block" : "none";
}

async function handleCustomerRegister(e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const user = {
    name: document.getElementById("regName").value.trim(),
    email, phone: document.getElementById("regPhone").value.trim(),
    address: document.getElementById("regAddress").value.trim(),
    password: document.getElementById("regPass").value,
    joined: new Date().toLocaleDateString("en-IN")
  };
  const cloudRes = await apiRequest("/customers/register", "POST", user);
  if (cloudRes?._status === 409) { showToast("Email already registered. Please Sign In."); switchAuthTab("login"); return; }
  if (!cloudRes && state.customers.some(c => c.email === email)) { showToast("Account already exists. Please Sign In."); switchAuthTab("login"); return; }

  state.customers.unshift(user);
  state.activeUser = user;
  saveLS(STORAGE_KEYS.CUSTOMERS, state.customers);
  saveLS(STORAGE_KEYS.USER, user);
  showToast(`Welcome to Divine Ray, ${user.name}!`);
  renderAccountView();
}

async function handleCustomerLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPass").value;
  const cloudRes = await apiRequest("/customers/login", "POST", { email, password });
  if (cloudRes && cloudRes.user) {
    state.activeUser = cloudRes.user;
  } else if (cloudRes?._error) {
    showToast("Invalid credentials."); return;
  } else {
    const found = state.customers.find(c => c.email === email && c.password === password);
    if (!found) { showToast("Invalid credentials. Try Demo Login or Create Account."); return; }
    state.activeUser = found;
  }
  saveLS(STORAGE_KEYS.USER, state.activeUser);
  showToast(`Signed in as ${state.activeUser.name}`);
  renderAccountView();
  syncCustomerOrders();
}

function demoCustomerLogin() {
  state.activeUser = state.customers[0];
  saveLS(STORAGE_KEYS.USER, state.activeUser);
  showToast(`Demo signed in as ${state.activeUser.name}`);
  renderAccountView();
  syncCustomerOrders();
}

function logoutCustomer() {
  state.activeUser = null;
  saveLS(STORAGE_KEYS.USER, null);
  showToast("Signed out safely");
  renderAccountView();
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
  document.getElementById("custWelcomeMeta").textContent = `${state.activeUser.email} • ${state.activeUser.phone}`;
  document.getElementById("profName").value = state.activeUser.name;
  document.getElementById("profPhone").value = state.activeUser.phone;
  document.getElementById("profAddress").value = state.activeUser.address || "";

  const myOrders = state.orders.filter(o => o.customerEmail === state.activeUser.email);
  document.getElementById("custTab-orders").innerHTML = myOrders.length
    ? `<div class="table-wrap"><table>
        <thead><tr><th>Order ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Receipt</th></tr></thead>
        <tbody>
          ${myOrders.map(o => `
            <tr>
              <td><strong style="color:var(--gold-light);">${escapeHTML(o.id)}</strong></td>
              <td>${escapeHTML(o.date)}</td>
              <td>${o.items.map(i => `${escapeHTML(i.name)} ×${i.qty}`).join("<br>")}</td>
              <td><strong>₹${Number(o.total).toLocaleString("en-IN")}</strong></td>
              <td><span class="status-badge st-${o.status}">${o.status}</span></td>
              <td><button class="btn btn-outline btn-sm" onclick="generateOrderInvoicePDF('${o.id}')">📄 PDF</button></td>
            </tr>`).join("")}
        </tbody>
      </table></div>`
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
  showToast("Profile updated!");
  renderAccountView();
}

/* =====================================================================
   ENTERPRISE ADMIN DESK PAGE (admin.html)
===================================================================== */
async function performAdminAuth(email, password) {
  if (isCloudConfigured()) {
    const res = await apiRequest("/admin/login", "POST", { email, password });
    if (res && res.token) {
      state.adminToken = res.token;
      saveLS(STORAGE_KEYS.ADMIN_TOKEN, res.token);
      state.isAdmin = true;
      saveLS(STORAGE_KEYS.ADMIN, true);
      showToast("Admin Desk unlocked (Live Cloud Sync)");
      renderAdminView(true);
      return;
    }
    if (res?._error) { showToast("Invalid Admin credentials"); return; }
  }
  if (email.toLowerCase() === API_CONFIG.ADMIN_EMAIL.toLowerCase() && password === API_CONFIG.ADMIN_PASS) {
    state.isAdmin = true;
    saveLS(STORAGE_KEYS.ADMIN, true);
    showToast("Admin Desk unlocked");
    renderAdminView(false);
  } else showToast("Invalid Admin credentials");
}

function handleAdminLogin(e) {
  e.preventDefault();
  performAdminAuth(document.getElementById("admEmail").value.trim(), document.getElementById("admPass").value);
}
function demoAdminLogin() { performAdminAuth(API_CONFIG.ADMIN_EMAIL, API_CONFIG.ADMIN_PASS); }
function logoutAdmin() {
  state.isAdmin = false; state.adminToken = "";
  saveLS(STORAGE_KEYS.ADMIN, false); saveLS(STORAGE_KEYS.ADMIN_TOKEN, "");
  showToast("Admin Desk locked");
  renderAdminView(false);
}

function switchAdminSection(tab, btn) {
  document.querySelectorAll(".admin-nav-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  ["orders", "catalog", "bookings", "customers"].forEach(t => {
    const el = document.getElementById(`admTab-${t}`);
    if (el) el.style.display = t === tab ? "block" : "none";
  });
}

function renderAdminView(fetchCloud = false) {
  const loginView = document.getElementById("adminLoginView");
  const dashView = document.getElementById("adminDashView");
  if (!loginView || !dashView) return;

  loginView.style.display = state.isAdmin ? "none" : "block";
  dashView.style.display = state.isAdmin ? "block" : "none";
  if (!state.isAdmin) return;

  updateCloudBadge();
  if (fetchCloud && isCloudConfigured() && state.adminToken) syncAdminDashboardFromCloud(true);

  const revenue = state.orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + Number(o.total || 0), 0);
  const pendingOrders = state.orders.filter(o => o.status === "Pending").length;

  document.getElementById("adminKpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-val">${state.orders.length}</div><div class="kpi-lbl">Total Orders (${pendingOrders} Pending)</div></div>
    <div class="kpi-card"><div class="kpi-val">₹${revenue.toLocaleString("en-IN")}</div><div class="kpi-lbl">Gross Revenue</div></div>
    <div class="kpi-card"><div class="kpi-val">${state.products.length}</div><div class="kpi-lbl">Active Catalogue</div></div>
    <div class="kpi-card"><div class="kpi-val">${state.bookings.length}</div><div class="kpi-lbl">Styling Requests</div></div>
    <div class="kpi-card"><div class="kpi-val">${state.customers.length}</div><div class="kpi-lbl">Registered Clients</div></div>
  `;

  const setCount = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  setCount("navCntOrders", state.orders.length);
  setCount("navCntCatalog", state.products.length);
  setCount("navCntBookings", state.bookings.length);
  setCount("navCntCustomers", state.customers.length);

  renderAdminOrders();
  renderAdminCatalog();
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
                <td><strong>₹${Number(o.total).toLocaleString("en-IN")}</strong><br><small style="color:var(--muted);">${escapeHTML(o.deliveryMode)}</small></td>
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
        ${state.products.map(p => `
          <tr>
            <td>
              <div style="display:flex; align-items:center; gap:0.85rem;">
                <div class="admin-thumb">${renderProductMedia(p)}</div>
                <div>
                  <strong style="color:#fff;">${escapeHTML(p.name)}</strong>
                  ${p.featured ? `<span style="margin-left:0.4rem; font-size:0.65rem; color:var(--gold-light); border:1px solid var(--gold-dim); padding:1px 6px; border-radius:999px;">★ Featured</span>` : ""}
                  <br><small style="color:var(--muted);">${escapeHTML(p.color || "")}</small>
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
              <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <button class="btn btn-gold btn-sm" onclick="openProductEditor('${p.id}')">Edit / Media</button>
                <button class="btn btn-danger btn-sm" onclick="deleteAdminProduct('${p.id}')">Delete</button>
              </div>
            </td>
          </tr>`).join("")}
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

function openProductEditor(id) {
  document.getElementById("adminProductForm")?.reset();
  document.getElementById("prodUploadedDataUrl").value = "";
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
  openModal("productEditorModal");
}

function updateEditorPreview(src, name = "Divine Ray", palette = null) {
  const box = document.getElementById("editorImgPreview");
  if (!box) return;
  const cleanSrc = (src || "").trim();
  if (cleanSrc) {
    box.innerHTML = isVideoMedia(cleanSrc)
      ? `<video src="${escapeHTML(cleanSrc)}" autoplay muted loop playsinline></video>`
      : `<img src="${escapeHTML(cleanSrc)}" alt="Preview" />`;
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
}
function clearProductImage() {
  document.getElementById("prodUploadedDataUrl").value = "";
  document.getElementById("prodImgUrl").value = "";
  document.getElementById("prodFileInput").value = "";
  updateEditorPreview("", document.getElementById("prodName").value.trim() || "Divine Ray");
  showToast("Reverted to bespoke woven art preview");
}

async function handleProductMediaUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (isCloudConfigured() && state.adminToken) {
    showToast("Uploading media to PythonAnywhere cloud...");
    const fd = new FormData();
    fd.append("file", file);
    const res = await apiRequest("/upload", "POST", fd, true);
    if (res && res.url) {
      document.getElementById("prodUploadedDataUrl").value = "";
      document.getElementById("prodImgUrl").value = res.url;
      updateEditorPreview(res.url);
      showToast("Uploaded to cloud! Ready to save ☁️");
      return;
    }
  }

  if (file.type.startsWith("video/")) {
    showToast("Sign in with Cloud Sync active (or paste a GitHub .mp4 filename) for video uploads.");
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 760;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      const compressed = canvas.toDataURL("image/jpeg", 0.78);
      document.getElementById("prodUploadedDataUrl").value = compressed;
      document.getElementById("prodImgUrl").value = "";
      updateEditorPreview(compressed);
      showToast("Photo optimized locally!");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

async function saveAdminProduct(e) {
  e.preventDefault();
  const rawPrice = Number(document.getElementById("prodPrice").value);
  if (isNaN(rawPrice) || rawPrice < 100 || rawPrice > API_CONFIG.INTERNAL_MAX_PRICE) {
    showToast(`Price must be between ₹100 and ₹${API_CONFIG.INTERNAL_MAX_PRICE.toLocaleString("en-IN")}.`); return;
  }
  const editId = document.getElementById("prodEditId").value;
  const finalImg = document.getElementById("prodUploadedDataUrl").value || document.getElementById("prodImgUrl").value.trim() || "";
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
  state.products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveLS(STORAGE_KEYS.PRODUCTS, state.products);
  await apiRequest("/products/reset", "POST", {}, true);
  showToast("Restored default 12 signature products");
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
            <td>${escapeHTML(c.email)}</td><td>${escapeHTML(c.phone)}</td>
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
  setTimeout(() => el.remove(), 3400);
}

/* =====================================================================
   MULTIPAGE BOOTSTRAPPER
===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  injectGlobalShell();
  applySavedA11y();
  updateHeaderBadges();

  if (state.currentPage === "home") renderHome();
  if (state.currentPage === "shop") {
    const params = new URLSearchParams(location.search);
    if (params.get("cat")) state.activeCategory = params.get("cat");
    renderShop();
  }
  if (state.currentPage === "account") {
    renderAccountView();
    if (location.hash === "#wishlist" && state.activeUser) switchCustDashTab("wishlist");
    syncCustomerOrders();
  }
  if (state.currentPage === "admin") {
    renderAdminView(true);
  }

  syncPublicCatalogue();
});

document.addEventListener("keydown", e => { if (e.key === "Escape") closeAllOverlays(); });
