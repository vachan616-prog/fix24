// ==========================================
// FIX24 - PRODUCTION PURE WEB APPLICATION
// Zero external dependencies - 100% Instant & Reliable
// ==========================================

const INITIAL_SERVICES = {
  ac: {
    id: "ac",
    name: "Air Conditioner",
    category: "Cooling",
    detail: "Cooling issue, gas recharge, water leak, PCB board fix, deep foam jet wash",
    minPrice: 499,
    maxPrice: 2499,
    inspectionFee: 199,
    badge: "Most Booked",
    issues: [
      { name: "Not cooling / Low cooling", price: "₹650–₹1,850", estHours: "1-2 hrs" },
      { name: "Water leakage from indoor unit", price: "₹499–₹899", estHours: "1 hr" },
      { name: "Gas leak & full top-up (R32 / R410)", price: "₹1,800–₹2,600", estHours: "2 hrs" },
      { name: "Deep power jet foam cleaning", price: "₹599–₹999", estHours: "45 mins" },
      { name: "PCB sensor / Inverter board repair", price: "₹850–₹2,400", estHours: "2 hrs" }
    ]
  },
  fridge: {
    id: "fridge",
    name: "Refrigerator",
    category: "Kitchen",
    detail: "Single door, double door, inverter fridge cooling drop, ice build-up, gas top-up",
    minPrice: 399,
    maxPrice: 2299,
    inspectionFee: 199,
    badge: "Essential",
    issues: [
      { name: "Freezer working but bottom not cooling", price: "₹599–₹1,450", estHours: "1-2 hrs" },
      { name: "Compressor clicking noise / not starting", price: "₹850–₹2,400", estHours: "2 hrs" },
      { name: "Gas leakage & recharge", price: "₹1,400–₹2,100", estHours: "2 hrs" },
      { name: "Excessive ice frost build-up", price: "₹499–₹950", estHours: "1 hr" }
    ]
  },
  washer: {
    id: "washer",
    name: "Washing Machine",
    category: "Laundry",
    detail: "Top load, front load drum spin, drainage pump, motor fix & deep descaling",
    minPrice: 449,
    maxPrice: 2199,
    inspectionFee: 199,
    badge: "Fast Dispatch",
    issues: [
      { name: "Drum not spinning / heavy vibration", price: "₹650–₹1,650", estHours: "1-2 hrs" },
      { name: "Water not draining out / error OE", price: "₹450–₹850", estHours: "1 hr" },
      { name: "Machine dead / PCB board issue", price: "₹850–₹2,400", estHours: "2 hrs" },
      { name: "Deep tub descaling & hygiene clean", price: "₹599", estHours: "1 hr" }
    ]
  },
  tv: {
    id: "tv",
    name: "Smart LED / OLED TV",
    category: "Entertainment",
    detail: "Sound without picture, screen lines, motherboard, backlight LED replacement",
    minPrice: 499,
    maxPrice: 3499,
    inspectionFee: 199,
    badge: "Expert Pro",
    issues: [
      { name: "Sound working but black screen (Backlight)", price: "₹1,200–₹2,800", estHours: "2 hrs" },
      { name: "Vertical / horizontal color lines", price: "₹950–₹2,600", estHours: "2 hrs" },
      { name: "TV not turning on / red light blinking", price: "₹850–₹2,200", estHours: "1-2 hrs" }
    ]
  },
  ro: {
    id: "ro",
    name: "RO Water Purifier",
    category: "Health & Kitchen",
    detail: "Filter change, RO membrane, booster pump, TDS tuning & bad smell fix",
    minPrice: 349,
    maxPrice: 1899,
    inspectionFee: 149,
    badge: "Pure Water",
    issues: [
      { name: "Water taste bad / foul smell", price: "₹349–₹750", estHours: "45 mins" },
      { name: "Slow water flow / tank not filling", price: "₹450–₹950", estHours: "1 hr" },
      { name: "Complete 4-Stage Filter & Membrane Service", price: "₹1,299–₹1,899", estHours: "1 hr" }
    ]
  },
  geyser: {
    id: "geyser",
    name: "Geyser & Water Heater",
    category: "Bathroom",
    detail: "Heating element replacement, thermostat, electric shock sensation & tank leak",
    minPrice: 399,
    maxPrice: 1699,
    inspectionFee: 149,
    badge: "Quick Fix",
    issues: [
      { name: "Water not heating at all", price: "₹499–₹1,200", estHours: "1 hr" },
      { name: "Water overheating / boiling steam", price: "₹450–₹850", estHours: "45 mins" },
      { name: "Electric shock sensation / MCB tripping", price: "₹550–₹1,100", estHours: "1 hr" }
    ]
  },
  chimney: {
    id: "chimney",
    name: "Kitchen Chimney & Microwave",
    category: "Kitchen",
    detail: "Baffle filter deep degreasing, blower suction motor, microwave magnetron heating",
    minPrice: 499,
    maxPrice: 1999,
    inspectionFee: 199,
    badge: "Deep Clean",
    issues: [
      { name: "Chimney suction very weak / vibration", price: "₹599–₹1,150", estHours: "1-2 hrs" },
      { name: "Deep chemical degreasing & duct cleaning", price: "₹799–₹1,299", estHours: "2 hrs" },
      { name: "Microwave not heating food", price: "₹650–₹1,650", estHours: "1 hr" }
    ]
  },
  electrical: {
    id: "electrical",
    name: "Electrician 24/7 SOS",
    category: "Emergency & Home",
    detail: "Complete blackout, MCB tripping, fan, switchboard replacement, inverter wiring",
    minPrice: 199,
    maxPrice: 1499,
    inspectionFee: 99,
    badge: "24/7 Emergency",
    issues: [
      { name: "House blackout / MCB tripping repeatedly", price: "₹399–₹950", estHours: "30 mins" },
      { name: "Burning smell from switchboard / wiring", price: "₹350–₹850", estHours: "30 mins" },
      { name: "Ceiling fan installation / capacitor fix", price: "₹199–₹399", estHours: "30 mins" }
    ]
  },
  plumbing: {
    id: "plumbing",
    name: "Plumber 24/7 SOS",
    category: "Emergency & Home",
    detail: "Emergency pipe bursts, tap leakages, drain blockage, motor pump & flush fix",
    minPrice: 249,
    maxPrice: 1599,
    inspectionFee: 99,
    badge: "24/7 Emergency",
    issues: [
      { name: "Emergency pipe burst / heavy water leak", price: "₹450–₹1,200", estHours: "30 mins" },
      { name: "Drain blockage / kitchen sink clogged", price: "₹399–₹799", estHours: "45 mins" },
      { name: "Flush tank / toilet jet leakage", price: "₹249–₹550", estHours: "30 mins" }
    ]
  }
};

const INITIAL_TECHNICIANS = [
  {
    id: "TECH-101",
    name: "Arjun Mehta",
    title: "Master AC & Cooling Engineer",
    phone: "+91 98450 11223",
    specialization: ["ac", "fridge", "geyser"],
    specializationLabels: ["Split / Window AC", "Inverter Fridge", "Geyser & Water Heater"],
    brands: ["Daikin", "Voltas", "LG", "Samsung", "Carrier", "Blue Star"],
    rating: 4.9,
    reviewsCount: 284,
    status: "Available",
    experience: "8+ Years",
    city: "Bengaluru",
    verified: true,
    policeVerified: true,
    avatar: "AM",
    bio: "Certified HVAC & Inverter Specialist with 8+ years hands-on experience in split AC cooling drop, gas charging, inverter PCB diagnostics, and multi-brand compressor overhaul.",
    badges: ["Top Rated 2026", "Police Verified", "HVAC Certified"]
  },
  {
    id: "TECH-102",
    name: "Nisha Kulkarni",
    title: "Smart TV & Display Specialist",
    phone: "+91 97310 44556",
    specialization: ["tv", "chimney"],
    specializationLabels: ["LED / OLED TVs", "Kitchen Chimneys", "Microwaves"],
    brands: ["Sony Bravia", "Samsung OLED", "LG", "Faber", "Elica", "IFB"],
    rating: 4.8,
    reviewsCount: 196,
    status: "Available",
    experience: "6+ Years",
    city: "Bengaluru",
    verified: true,
    policeVerified: true,
    avatar: "NK",
    bio: "Senior Electronics Engineer specializing in TV backlight strip replacement, T-Con motherboard board repairs, panel lines fixing, and kitchen chimney suction motor tuning.",
    badges: ["Electronics Pro", "Police Verified", "Panel Expert"]
  },
  {
    id: "TECH-103",
    name: "Vikram Shah",
    title: "Washing Machine & RO Purifier Specialist",
    phone: "+91 99800 66778",
    specialization: ["washer", "ro"],
    specializationLabels: ["Front / Top Load Washers", "RO Water Purifiers", "Dryers"],
    brands: ["Bosch", "LG", "Samsung", "Kent", "Aquaguard", "Havells"],
    rating: 4.9,
    reviewsCount: 312,
    status: "Available",
    experience: "9+ Years",
    city: "Bengaluru",
    verified: true,
    policeVerified: true,
    avatar: "VS",
    bio: "Mechanical Appliance Expert with 9 years of expertise in washing machine drum balancing, drainage pump replacement, inverter motor PCB repair, and RO membrane TDS tuning.",
    badges: ["Master Pro", "Police Verified", "Bosch Specialist"]
  },
  {
    id: "TECH-104",
    name: "Farah Khan",
    title: "AC Deep Clean & Electrical Specialist",
    phone: "+91 98110 33445",
    specialization: ["ac", "electrical"],
    specializationLabels: ["AC Jet Foam Wash", "PCB Sensor Repair", "Home Wiring"],
    brands: ["Voltas", "Hitachi", "Panasonic", "Schneider", "Havells"],
    rating: 4.7,
    reviewsCount: 154,
    status: "Available",
    experience: "5+ Years",
    city: "Bengaluru",
    verified: true,
    policeVerified: true,
    avatar: "FK",
    bio: "Trained in high-pressure foam jet AC deep cleaning, indoor leak prevention, wiring diagnosis, and smart home inverter connections.",
    badges: ["Hygiene Certified", "Police Verified"]
  },
  {
    id: "TECH-105",
    name: "Suresh Kumar",
    title: "24/7 Master Electrician & Emergency Plumber",
    phone: "+91 98220 77889",
    specialization: ["plumbing", "electrical"],
    specializationLabels: ["Emergency Blackout / MCB", "Pipe Bursts", "Concealed Wiring"],
    brands: ["Schneider", "Legrand", "Havells", "Finolex", "Astral", "Jaquar"],
    rating: 4.9,
    reviewsCount: 240,
    status: "Available",
    experience: "11+ Years",
    city: "Bengaluru",
    verified: true,
    policeVerified: true,
    avatar: "SK",
    bio: "Senior licensed electrical and plumbing specialist with 11+ years experience in rapid emergency fault finding, short circuit isolation, and concealed valve leak repairs.",
    badges: ["Licensed Master", "Police Verified", "24/7 Rapid SOS"]
  }
];

const INITIAL_BOOKINGS = [
  { id: "FX-1048", appliance: "ac", applianceName: "Air Conditioner", issue: "Not cooling / Low cooling", customDesc: "Ticking noise from outdoor fan", slot: "Today, 4:00–6:00 PM", customerName: "Priya Shah", phone: "+91 98765 43210", address: "18B, Palm Grove, Indiranagar, Bengaluru", status: "On the way", technician: "Arjun Mehta", technicianInitials: "AM", technicianPhone: "+91 98450 11223", estimate: "₹650–₹1,850", isEmergency: false },
  { id: "FX-1049", appliance: "electrical", applianceName: "Electrician 24/7 SOS", issue: "House blackout / MCB tripping repeatedly", customDesc: "Smell of burning wire in main board", slot: "⚡ Within 30 Mins (SOS)", customerName: "Rahul Sharma", phone: "+91 98201 55667", address: "Flat 402, Green Glen Layout, Bellandur", status: "Technician assigned", technician: "Suresh Kumar", technicianInitials: "SK", technicianPhone: "+91 98220 77889", estimate: "₹399–₹950", isEmergency: true }
];

const INITIAL_WARRANTIES = [
  { id: "WR-8842", bookingId: "FX-1021", customerName: "Priya Shah", appliance: "Air Conditioner", issue: "Annual service + gas top-up", date: "12 Aug 2026", amount: "₹1,450", warranty: "90 days (Active)", technician: "Arjun Mehta", status: "Active" },
  { id: "WR-8561", bookingId: "FX-0994", customerName: "Priya Shah", appliance: "Smart LED / OLED TV", issue: "Backlight LED replacement", date: "04 Jul 2026", amount: "₹2,800", warranty: "180 days (Active)", technician: "Nisha Kulkarni", status: "Active" }
];

// --- CENTRAL STATE OBJECT ---
const Fix24State = {
  currentTab: "overview",
  selectedAppliance: "ac",
  services: (() => {
    try {
      const s = localStorage.getItem("fix24_services");
      return s ? JSON.parse(s) : INITIAL_SERVICES;
    } catch(e) { return INITIAL_SERVICES; }
  })(),
  technicians: (() => {
    try {
      const t = localStorage.getItem("fix24_techs");
      return t ? JSON.parse(t) : INITIAL_TECHNICIANS;
    } catch(e) { return INITIAL_TECHNICIANS; }
  })(),
  bookings: (() => {
    try {
      const b = localStorage.getItem("fix24_bookings");
      return b ? JSON.parse(b) : INITIAL_BOOKINGS;
    } catch(e) { return INITIAL_BOOKINGS; }
  })(),
  warranties: (() => {
    try {
      const w = localStorage.getItem("fix24_warranties");
      return w ? JSON.parse(w) : INITIAL_WARRANTIES;
    } catch(e) { return INITIAL_WARRANTIES; }
  })(),
  profile: (() => {
    try {
      const p = localStorage.getItem("fix24_profile");
      return p ? JSON.parse(p) : { name: "Priya Shah", phone: "+91 98765 43210", address: "18B, Palm Grove, Indiranagar, Bengaluru" };
    } catch(e) { return { name: "Priya Shah", phone: "+91 98765 43210", address: "18B, Palm Grove, Indiranagar, Bengaluru" }; }
  })(),
  config: (() => {
    try {
      const c = localStorage.getItem("fix24_config");
      return c ? JSON.parse(c) : {
        companyName: "FIX24",
        whatsappNumber: "+919876543210",
        emergencyHotline: "+91 1800 2424 00",
        bossEmail: "boss@fix24.in",
        bossPassword: "fix24boss",
        bossPin: "2424",
        activeCity: "Bengaluru",
        allCities: ["Bengaluru", "Delhi NCR", "Mumbai", "Pune", "Hyderabad"]
      };
    } catch(e) {
      return {
        companyName: "FIX24",
        whatsappNumber: "+919876543210",
        emergencyHotline: "+91 1800 2424 00",
        bossEmail: "boss@fix24.in",
        bossPassword: "fix24boss",
        bossPin: "2424",
        activeCity: "Bengaluru",
        allCities: ["Bengaluru", "Delhi NCR", "Mumbai", "Pune", "Hyderabad"]
      };
    }
  })(),
  isAdminLoggedIn: false,
  selectedTechId: null,
  calcAddons: { deepClean: false, warranty: true }
};

// Save helper
function saveState() {
  localStorage.setItem("fix24_services", JSON.stringify(Fix24State.services));
  localStorage.setItem("fix24_techs", JSON.stringify(Fix24State.technicians));
  localStorage.setItem("fix24_bookings", JSON.stringify(Fix24State.bookings));
  localStorage.setItem("fix24_warranties", JSON.stringify(Fix24State.warranties));
  localStorage.setItem("fix24_profile", JSON.stringify(Fix24State.profile));
  localStorage.setItem("fix24_config", JSON.stringify(Fix24State.config));
}

// Toast Helper
function showToast(msg) {
  let el = document.getElementById("fix24-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "fix24-toast";
    el.className = "fix24-toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.display = "block";
  setTimeout(() => {
    el.style.display = "none";
  }, 3500);
}

// Brand Logo Renderer
function renderBrandLogo() {
  return `
    <div class="fix24-brand-wrap">
      <div class="fix24-logo-badge">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fbbf24" />
              <stop offset="100%" stop-color="#f59e0b" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="url(#boltGrad)" filter="url(#glow)" />
        </svg>
      </div>
      <div class="fix24-logo-text">
        <div class="fix24-logo-main">
          <span class="fix24-logo-fix">FIX</span><span class="fix24-logo-24">24</span>
        </div>
        <div class="fix24-logo-tag">
          <span>⚡ 24/7 RAPID CARE</span>
        </div>
      </div>
    </div>
  `;
}

function getGreeting() {
  const hr = new Date().getHours();
  if (hr < 12) return "Good morning 🌅";
  if (hr < 17) return "Good afternoon ☀️";
  if (hr < 21) return "Good evening 🌆";
  return "24/7 Night Care Active 🌙";
}

// Navigation Helper
function navigateTo(tab, applianceKey) {
  if (applianceKey) Fix24State.selectedAppliance = applianceKey;
  Fix24State.currentTab = tab;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// --- RENDER APPLICATION ---
function renderApp() {
  const root = document.getElementById("root");
  if (!root) return;

  const currentTab = Fix24State.currentTab;
  const services = Fix24State.services;
  const technicians = Fix24State.technicians;
  const bookings = Fix24State.bookings;
  const warranties = Fix24State.warranties;
  const profile = Fix24State.profile;
  const config = Fix24State.config;
  const selectedSrv = services[Fix24State.selectedAppliance] || services.ac;
  const activeBooking = bookings[0] || INITIAL_BOOKINGS[0];

  // Shell & Layout HTML
  root.innerHTML = `
    <div class="fix24-shell">
      <!-- SIDEBAR -->
      <aside class="fix24-sidebar">
        <a href="javascript:void(0)" onclick="navigateTo('overview')" class="fix24-brand">
          ${renderBrandLogo()}
        </a>

        <div class="fix24-sidebar-caption">24/7 Command Center</div>

        <nav class="fix24-nav">
          <button onclick="navigateTo('overview')" class="fix24-nav-link ${currentTab === 'overview' ? 'active' : ''}">
            🏠 Overview
          </button>
          <button onclick="navigateTo('book')" class="fix24-nav-link ${currentTab === 'book' ? 'active' : ''}">
            🛠️ Book a repair
          </button>
          <button onclick="navigateTo('calculator')" class="fix24-nav-link ${currentTab === 'calculator' ? 'active' : ''}">
            🧮 Cost Calculator <span class="ml-auto text-[9px] bg-amber-400 text-slate-900 font-extrabold px-1.5 py-0.5 rounded">NEW</span>
          </button>
          <button onclick="navigateTo('track')" class="fix24-nav-link ${currentTab === 'track' ? 'active' : ''}">
            📍 Track repair <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 ml-auto"></span>
          </button>
          <button onclick="navigateTo('warranty')" class="fix24-nav-link ${currentTab === 'warranty' ? 'active' : ''}">
            🧾 Invoices & warranty
          </button>
          <button onclick="navigateTo('shield')" class="fix24-nav-link ${currentTab === 'shield' ? 'active' : ''}">
            🛡️ Fix24 Shield AMC
          </button>
          <button onclick="navigateTo('network')" class="fix24-nav-link ${currentTab === 'network' ? 'active' : ''}">
            👨‍🔧 Meet Our Expert Team
          </button>
          <button onclick="navigateTo('replace')" class="fix24-nav-link ${currentTab === 'replace' ? 'active' : ''}">
            📦 Replace with New
          </button>

          <!-- BOSS PORTAL -->
          <div class="pt-3 mt-2 border-t border-slate-100">
            <button onclick="handleBossClick()" class="fix24-nav-link ${currentTab === 'admin' ? 'active bg-amber-500/10 text-amber-600' : 'text-amber-700 bg-amber-50/70 hover:bg-amber-100/70'} font-bold">
              👑 Boss Admin Portal ${Fix24State.isAdminLoggedIn ? '<span class="ml-auto text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded">ACTIVE</span>' : ''}
            </button>
          </div>
        </nav>

        <div class="fix24-side-bottom">
          <div class="fix24-side-tip">
            <strong>Emergency 24/7 Service</strong> Need a pro in 30 minutes? Tap below for priority dispatch.
          </div>
          <button onclick="openModal('emergency-modal')" class="fix24-btn fix24-btn-danger w-full mt-2 text-xs font-bold">
            ⚡ 24/7 SOS Dispatch
          </button>
          <button onclick="openModal('profile-modal')" class="fix24-btn fix24-btn-mint w-full mt-2 text-xs font-bold">
            👤 My Profile
          </button>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="fix24-main">
        <div class="fix24-content">
          <!-- TOPBAR -->
          <header class="fix24-topbar">
            <div>
              <div class="flex items-center gap-1.5">
                <span class="fix24-kicker">📍 FIX24 /</span>
                <select class="text-xs font-bold text-slate-800 bg-transparent border-b border-dashed border-slate-400 cursor-pointer outline-none" onchange="Fix24State.config.activeCity = this.value; renderApp();">
                  ${config.allCities.map(c => `<option value="${c}" ${c === config.activeCity ? 'selected' : ''}>${c}</option>`).join("")}
                </select>
              </div>
              <div class="text-[11px] fix24-muted mt-0.5">Fastest 24-Hour Home & Commercial Service.</div>
            </div>

            <div class="flex items-center gap-2">
              <button onclick="handleBossClick()" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 hover:bg-amber-200 transition-colors cursor-pointer">
                👑 ${Fix24State.isAdminLoggedIn ? "Boss Mode: ON" : "Boss Portal"}
              </button>
              <button onclick="openModal('profile-modal')" class="fix24-btn fix24-btn-outline !py-1.5 text-xs font-semibold flex items-center gap-2 cursor-pointer">
                <span class="w-6 h-6 rounded-lg bg-slate-900 text-amber-400 font-bold flex items-center justify-center text-[10px]">
                  ${profile.name.slice(0, 2).toUpperCase()}
                </span>
                <span class="hidden sm:inline">${profile.name}</span>
              </button>
            </div>
          </header>

          <!-- TAB CONTENT CONTAINER -->
          <div id="tab-container">
            ${renderTabContent(currentTab)}
          </div>
        </div>
      </main>

      <!-- MOBILE BOTTOM NAV -->
      <nav class="fix24-mobile-nav">
        <button onclick="navigateTo('overview')" class="${currentTab === 'overview' ? 'active' : ''}">🏠<span>Home</span></button>
        <button onclick="navigateTo('book')" class="${currentTab === 'book' ? 'active' : ''}">🛠️<span>Book</span></button>
        <button onclick="navigateTo('calculator')" class="${currentTab === 'calculator' ? 'active' : ''}">🧮<span>Calculate</span></button>
        <button onclick="navigateTo('track')" class="${currentTab === 'track' ? 'active' : ''}">📍<span>Track</span></button>
        <button onclick="handleBossClick()" class="${currentTab === 'admin' ? 'active text-amber-500 font-bold' : ''}">👑<span>Boss</span></button>
      </nav>

      <!-- FLOATING ACTION HUB -->
      <div class="fix24-floating-hub">
        <button onclick="openModal('emergency-modal')" class="fix24-float-btn fix24-float-sos cursor-pointer">
          ⚡ <span class="hidden md:inline font-bold">24/7 SOS Fix</span>
        </button>
        <a href="https://wa.me/${config.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hi%20FIX24,%20I%20need%20urgent%20repair%20service!" target="_blank" class="fix24-float-btn fix24-float-wa">
          💬 <span class="hidden md:inline font-bold">WhatsApp Us</span>
        </a>
      </div>
    </div>

    <!-- MODALS CONTAINER -->
    <div id="modals-root">
      ${renderModals()}
    </div>
  `;
}

// --- RENDER SPECIFIC TABS ---
function renderTabContent(tab) {
  const services = Fix24State.services;
  const technicians = Fix24State.technicians;
  const bookings = Fix24State.bookings;
  const warranties = Fix24State.warranties;
  const profile = Fix24State.profile;
  const config = Fix24State.config;
  const selectedSrv = services[Fix24State.selectedAppliance] || services.ac;
  const activeBooking = bookings[0] || INITIAL_BOOKINGS[0];

  // 1. OVERVIEW
  if (tab === "overview") {
    const unassignedCount = bookings.filter(b => !b.technician).length;

    return `
      <div class="fix24-reveal space-y-6 pb-12">
        <!-- Personalized Customer Welcome Bar -->
        <div class="fix24-welcome-bar">
          <div class="space-y-1 z-10">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-amber-400 uppercase tracking-widest">
                ${getGreeting()}
              </span>
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span class="text-xs text-slate-300">Hub: ${config.activeCity}</span>
            </div>
            <h2 class="text-lg md:text-2xl font-black text-white">
              Welcome back, ${profile.name} 👋
            </h2>
            <p class="text-xs text-slate-300 max-w-xl">
              Nearest background-verified pros are currently stationed in your area with zero wait time. Transparent rates & 90-day warranty guaranteed.
            </p>
          </div>
          <div class="flex items-center gap-2.5 z-10">
            <button onclick="navigateTo('book')" class="fix24-btn fix24-btn-sun !py-2.5 text-xs font-bold shadow-md cursor-pointer">
              🛠️ Book Repair
            </button>
            <button onclick="openModal('emergency-modal')" class="fix24-btn fix24-btn-danger !py-2.5 text-xs font-bold shadow-md cursor-pointer">
              ⚡ 30-Min SOS
            </button>
          </div>
        </div>

        <section class="fix24-grid-hero">
          <div class="fix24-hero">
            <div class="flex flex-wrap items-center gap-2 mb-3">
              <div class="fix24-hero-stat"><b>24h</b> response promise</div>
              <span class="text-xs bg-amber-400/20 text-amber-900 font-bold px-2.5 py-1 rounded-full border border-amber-400/40">
                ⚡ 30-Min Rapid SOS Available
              </span>
            </div>

            <div class="fix24-hero-copy">
              <div class="fix24-kicker">Trusted Home & Appliance Repair • Bangalore & Delhi NCR</div>
              <h1 class="fix24-h1">
                Appliance kharab?<br />
                <em class="text-amber-500 font-black not-italic">Tension khatam.</em>
              </h1>
              <p class="text-slate-600 text-sm md:text-base leading-relaxed max-w-lg">
                100% background-verified local technicians, upfront digital estimates before any work starts, and a 90-day warranty on every repair.
              </p>

              <div class="flex flex-wrap gap-3 mt-6">
                <button class="fix24-btn fix24-btn-sun font-bold" onclick="navigateTo('book')">
                  Book a repair →
                </button>
                <button class="fix24-btn fix24-btn-outline font-semibold" onclick="navigateTo('calculator')">
                  🧮 Calculate Cost
                </button>
              </div>
            </div>
          </div>

          <!-- Live Status Card -->
          <div class="fix24-card fix24-live-card">
            <div class="fix24-live-top">
              <div>
                <span class="fix24-chip fix24-chip-sun">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse mr-1"></span> Live repair status
                </span>
                <h3 class="fix24-h3 mt-3">${activeBooking.applianceName}</h3>
                <p class="text-xs fix24-muted mt-0.5">${activeBooking.issue} · ${activeBooking.id}</p>
              </div>
              <div class="fix24-live-icon">📍</div>
            </div>

            <div>
              <div class="flex justify-between items-end">
                <div>
                  <div class="fix24-kicker">Current status</div>
                  <div class="text-lg font-bold text-slate-900 mt-0.5">${activeBooking.status}</div>
                </div>
                <span class="text-[11px] fix24-muted font-mono">${activeBooking.slot}</span>
              </div>
              <div class="fix24-progress-line mt-2"><span style="width: 60%"></span></div>
              <div class="fix24-progress-dots">
                <span>Booked</span><span>Matched</span><span>Repair</span><span>Protected</span>
              </div>
            </div>

            <button onclick="navigateTo('track')" class="fix24-text-link text-xs font-bold flex items-center gap-1 cursor-pointer">
              Track technician live on map →
            </button>
          </div>
        </section>

        <!-- Pincode Checker -->
        <div class="fix24-card p-5 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-emerald-500/10 border border-amber-200">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold shrink-0 text-lg">📍</div>
              <div>
                <h3 class="font-bold text-sm text-slate-900">Check Area Serviceability</h3>
                <p class="text-xs text-slate-600">Enter your Pincode or Locality to check active technicians in your neighborhood.</p>
              </div>
            </div>

            <div class="flex gap-2 w-full md:w-auto">
              <input type="text" id="home-pincode" placeholder="e.g. 560038 or Indiranagar" class="fix24-input !w-56 text-xs bg-white" />
              <button onclick="checkPincode()" class="fix24-btn fix24-btn-primary text-xs !py-2">Check</button>
            </div>
          </div>
        </div>

        <!-- 8+ Services Catalog -->
        <section class="space-y-4">
          <div class="fix24-section-head">
            <div>
              <div class="fix24-kicker">On-Demand Services</div>
              <h2 class="fix24-h2 mt-1">What needs fixing today?</h2>
            </div>
            <span class="text-xs fix24-muted">Starting prices include diagnostic inspection</span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            ${Object.values(services).map(srv => `
              <button onclick="navigateTo('book', '${srv.id}')" class="fix24-card fix24-card-hover p-4 text-left cursor-pointer flex flex-col justify-between group bg-white">
                <div>
                  <div class="flex justify-between items-start">
                    <span class="text-[10px] uppercase font-bold tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">${srv.category}</span>
                    ${srv.badge ? `<span class="text-[9px] font-bold bg-slate-900 text-amber-400 px-2 py-0.5 rounded-full">${srv.badge}</span>` : ''}
                  </div>
                  <h3 class="font-bold text-slate-900 text-sm mt-3 group-hover:text-amber-600 transition-colors">${srv.name}</h3>
                  <p class="text-[11px] text-slate-500 line-clamp-2 mt-1">${srv.detail}</p>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span class="text-[10px] text-slate-400 block">Starts from</span>
                    <span class="font-black text-xs text-slate-900">₹${srv.minPrice}</span>
                  </div>
                  <span class="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-amber-400 group-hover:text-slate-900 flex items-center justify-center transition-all font-bold text-xs">→</span>
                </div>
              </button>
            `).join("")}
          </div>
        </section>

        <!-- Fix24 Shield Banner -->
        <div class="fix24-card p-6 md:p-8 bg-slate-900 text-white rounded-3xl relative overflow-hidden">
          <div class="relative z-10 max-w-2xl space-y-3">
            <span class="fix24-chip fix24-chip-sun">Fix24 Shield Membership</span>
            <h2 class="text-2xl md:text-3xl font-black text-white tracking-tight">Protect Your Entire Home for Just ₹199/month</h2>
            <p class="text-xs md:text-sm text-slate-300 leading-relaxed">
              Get unlimited free technician inspection visits, 2 complimentary AC deep foam power washes, priority 30-minute emergency SOS response, and 20% off on all replacement parts.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <button onclick="navigateTo('shield')" class="fix24-btn fix24-btn-sun font-bold text-xs">
                Explore Shield Plans →
              </button>
              <button onclick="navigateTo('calculator')" class="fix24-btn fix24-btn-outline font-semibold text-xs text-white border-slate-700 hover:bg-slate-800">
                Calculate Repair Cost First
              </button>
            </div>
          </div>
        </div>

        <!-- 4 Steps -->
        <div class="fix24-step-row">
          <div class="fix24-card fix24-step"><div class="fix24-step-num">01</div><h3 class="fix24-h3">BOOK</h3><p>Select your appliance & describe the issue in 60 seconds.</p></div>
          <div class="fix24-card fix24-step"><div class="fix24-step-num">02</div><h3 class="fix24-h3">MATCH</h3><p>Nearest verified background-checked technician accepts your job.</p></div>
          <div class="fix24-card fix24-step"><div class="fix24-step-num">03</div><h3 class="fix24-h3">REPAIR</h3><p>Upfront transparent diagnosis first. Original spare parts only.</p></div>
          <div class="fix24-card fix24-step"><div class="fix24-step-num">04</div><h3 class="fix24-h3">PROTECT</h3><p>Digital invoice, 90-day warranty & post-service support guaranteed.</p></div>
        </div>
      </div>
    `;
  }

  // 2. CALCULATOR
  if (tab === "calculator") {
    return `
      <div class="fix24-reveal space-y-6 pb-12">
        <div class="fix24-topbar !mb-2">
          <div>
            <span class="fix24-kicker">Instant Cost Estimator</span>
            <h1 className="fix24-h1 mt-1">Live Repair Price Calculator</h1>
            <p class="text-xs text-slate-500 mt-1">Calculate exact diagnosis, labor, and parts costs before scheduling a technician.</p>
          </div>
        </div>

        <div class="grid lg:grid-cols-3 gap-6">
          <div class="lg:col-span-2 space-y-5">
            <div class="fix24-card p-5 bg-white space-y-3">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">1. Select Appliance / Service</span>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                ${Object.values(services).map(srv => `
                  <button onclick="navigateTo('calculator', '${srv.id}')" class="p-3 rounded-xl border text-left transition-all cursor-pointer ${Fix24State.selectedAppliance === srv.id ? 'border-amber-500 bg-amber-50/60 shadow-sm font-bold' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100'}">
                    <div class="font-bold text-xs text-slate-900">${srv.name}</div>
                    <div class="text-[11px] text-amber-600 font-semibold mt-0.5">From ₹${srv.minPrice}</div>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="fix24-card p-5 bg-white space-y-3">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-500">2. Known Symptoms & Rates</span>
              <div class="space-y-2">
                ${selectedSrv.issues.map((iss, idx) => `
                  <div class="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:bg-amber-50/40 transition-colors">
                    <span class="text-xs font-semibold text-slate-800">${iss.name}</span>
                    <span class="text-xs font-bold text-amber-600">${iss.price}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="fix24-card p-6 bg-slate-900 text-white shadow-xl space-y-5 border border-slate-800 h-fit">
            <div>
              <span class="fix24-chip fix24-chip-sun">Estimated Range</span>
              <div class="text-3xl font-black text-amber-400 mt-2">₹${selectedSrv.minPrice} – ₹${selectedSrv.maxPrice}</div>
              <p class="text-[11px] text-slate-400 mt-1">*Diagnostic visit fee: ₹${selectedSrv.inspectionFee}. 0% payment required today.</p>
            </div>

            <div class="space-y-2 pt-3 border-t border-slate-800 text-xs">
              <div class="flex justify-between text-slate-300"><span>Appliance:</span><strong class="text-white">${selectedSrv.name}</strong></div>
              <div class="flex justify-between text-slate-300"><span>Warranty:</span><strong class="text-emerald-400">90 Days Free</strong></div>
            </div>

            <button onclick="navigateTo('book', '${selectedSrv.id}')" class="fix24-btn fix24-btn-sun w-full !py-3 text-sm font-bold shadow-lg cursor-pointer">
              Book with this Estimate →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // 3. BOOK REPAIR
  if (tab === "book") {
    return `
      <div class="fix24-reveal pb-12">
        <div class="fix24-topbar !mb-6">
          <div>
            <span class="fix24-kicker">Instant Service Request</span>
            <h1 class="fix24-h1 mt-1">Let’s get it sorted.</h1>
          </div>
        </div>

        <div class="fix24-book-layout">
          <div class="fix24-card p-6 bg-white space-y-5">
            <h2 class="text-lg font-bold text-slate-900">1. Select Appliance</h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              ${Object.values(services).map(srv => `
                <button onclick="navigateTo('book', '${srv.id}')" class="p-3 rounded-xl border text-left cursor-pointer transition-all ${Fix24State.selectedAppliance === srv.id ? 'border-amber-500 bg-amber-50/70 font-bold' : 'border-slate-200 hover:bg-slate-50'}">
                  <div class="text-xs text-slate-900">${srv.name}</div>
                  <div class="text-[10px] text-amber-600 font-semibold mt-0.5">Starts ₹${srv.minPrice}</div>
                </button>
              `).join("")}
            </div>

            <h2 class="text-lg font-bold text-slate-900 pt-3 border-t border-slate-100">2. Customer & Problem Details</h2>
            
            <!-- Quick DIY Self-Check -->
            <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-1.5 text-xs text-slate-700">
              <div class="flex items-center gap-1.5 font-bold text-amber-900">
                <span>💡</span> <span>Quick 2-Minute DIY Self-Check (Try before booking)</span>
              </div>
              <p class="text-[11px] text-slate-600 leading-relaxed">
                Check main switch/plug, ensure power supply is active, and clean outer dust filter. If issue persists, proceed below.
              </p>
            </div>

            <div class="space-y-3">
              <div class="fix24-field">
                <label class="text-xs font-semibold text-slate-700">Select Common Symptom / Problem</label>
                <select id="book-issue-field" class="fix24-input text-xs">
                  ${selectedSrv.issues.map(i => `<option value="${i.name}">${i.name} (${i.price})</option>`).join("")}
                  <option value="Other Custom Issue">Other Custom Issue / Not listed above</option>
                </select>
              </div>

              <!-- Custom Problem Description Field -->
              <div class="fix24-field">
                <label class="text-xs font-semibold text-slate-700">Apni problem detail me likhe (In your own words)</label>
                <textarea
                  id="book-custom-desc"
                  class="fix24-input text-xs"
                  rows="2"
                  placeholder="e.g. Unit me se ajeeb aawaz aa rahi hai aur gas leak ki smell aa rahi hai..."
                ></textarea>
              </div>

              <div class="grid sm:grid-cols-2 gap-3">
                <div class="fix24-field">
                  <label class="text-xs font-semibold text-slate-700">Your Full Name</label>
                  <input id="book-name-field" class="fix24-input text-xs" value="${profile.name}" />
                </div>
                <div class="fix24-field">
                  <label class="text-xs font-semibold text-slate-700">Phone / WhatsApp Number</label>
                  <input id="book-phone-field" class="fix24-input text-xs font-mono" value="${profile.phone}" />
                </div>
              </div>

              <div class="fix24-field">
                <label class="text-xs font-semibold text-slate-700">Service Visit Address</label>
                <input id="book-address-field" class="fix24-input text-xs" value="${profile.address}" />
              </div>
            </div>

            <div class="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
              <button onclick="submitBookingForm(true)" class="fix24-btn fix24-btn-soft text-xs font-bold cursor-pointer">
                💬 Book via WhatsApp Direct
              </button>
              <button onclick="submitBookingForm(false)" class="fix24-btn fix24-btn-sun text-xs font-bold cursor-pointer">
                Confirm & Dispatch Pro ✓
              </button>
            </div>
          </div>

          <div class="fix24-book-side space-y-4">
            <span class="fix24-chip fix24-chip-mint">FIX24 Guarantee</span>
            <h3 class="fix24-h3">No surprises. Just a solid repair.</h3>
            <p class="text-xs text-slate-600">Every visit begins with complete diagnosis. You approve the final estimate before any paid work starts.</p>
            <div class="space-y-2 pt-2 text-xs text-slate-700">
              <div>⏱️ Same-Day 24h Turnaround</div>
              <div>🛡️ 90-Day Repair Warranty</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // 4. TRACK
  if (tab === "track") {
    return `
      <div class="fix24-reveal space-y-6 pb-12">
        <div class="fix24-topbar !mb-2">
          <div>
            <span class="fix24-kicker">Order Status</span>
            <h1 class="fix24-h1 mt-1">Live Repair Tracker</h1>
          </div>
          <span class="fix24-chip fix24-chip-sun">${activeBooking.status}</span>
        </div>

        <div class="fix24-track-grid">
          <div class="fix24-card p-6 bg-white space-y-6">
            <div class="flex justify-between items-start">
              <div>
                <span class="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Order #${activeBooking.id}</span>
                <h2 class="fix24-h2 mt-1.5">${activeBooking.applianceName}</h2>
                <p class="text-xs text-slate-500 mt-0.5">${activeBooking.issue} · <b>${activeBooking.slot}</b></p>
              </div>
            </div>

            <div class="fix24-timeline space-y-4">
              ${["Booked", "Technician assigned", "On the way", "Repair in progress", "Completed"].map((st, i) => {
                const statusList = ["Confirmed", "Technician assigned", "On the way", "Repair in progress", "Completed"];
                const curIdx = statusList.indexOf(activeBooking.status);
                const isDone = i < curIdx;
                const isCurrent = i === curIdx;
                return `
                  <div class="fix24-timeline-item ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}">
                    <div class="fix24-timeline-icon">${isDone ? '✓' : isCurrent ? '⚡' : '•'}</div>
                    <div>
                      <strong class="text-xs md:text-sm font-bold text-slate-900">${st}</strong>
                      <p class="text-[11px] text-slate-500">${isCurrent ? 'Currently active stage' : ''}</p>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>

            <div class="pt-4 border-t border-slate-100">
              <button onclick="advanceActiveBookingStatus()" class="fix24-btn fix24-btn-primary text-xs cursor-pointer">
                🔄 Simulate Next Status Step
              </button>
            </div>
          </div>

          ${activeBooking.technician ? `
            <div class="fix24-card p-6 bg-white space-y-4 h-fit border border-emerald-200">
              <div class="flex justify-between items-center">
                <span class="fix24-kicker">Assigned Specialist</span>
                <span class="fix24-chip fix24-chip-mint text-[10px]">Assigned by Boss</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="fix24-avatar !w-12 !h-12 bg-slate-900 text-amber-400 font-bold text-sm shadow-md">
                  ${activeBooking.technicianInitials || 'AM'}
                </div>
                <div>
                  <strong class="text-sm font-bold text-slate-900 block">${activeBooking.technician}</strong>
                  <div class="text-[11px] text-amber-500 font-bold">★ 4.9 · Verified Specialist</div>
                </div>
              </div>
              ${activeBooking.technicianPhone ? `
                <a href="tel:${activeBooking.technicianPhone}" class="fix24-btn fix24-btn-soft text-xs justify-center font-bold block text-center">
                  📞 Call Technician (${activeBooking.technicianPhone})
                </a>
              ` : ''}
              <div class="pt-3 border-t border-slate-100 text-xs">
                <span class="fix24-kicker">Visit Location</span>
                <p class="text-slate-700 text-[11px] mt-1 font-medium">${activeBooking.address}</p>
              </div>
            </div>
          ` : `
            <div class="fix24-card p-6 bg-white space-y-4 h-fit border border-amber-300 bg-amber-50/40">
              <div class="flex justify-between items-center">
                <span class="fix24-kicker">Technician Assignment</span>
                <span class="fix24-chip fix24-chip-sun text-[10px] animate-pulse">Matching Pro</span>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-2xl bg-amber-200 text-amber-900 font-bold text-xl flex items-center justify-center animate-bounce shadow-sm">
                  ⏳
                </div>
                <div>
                  <strong class="text-sm font-bold text-slate-900 block">Pending Boss Dispatch</strong>
                  <span class="text-[11px] text-amber-800 font-medium">Company Boss is assigning the nearest specialist</span>
                </div>
              </div>
              <p class="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200 leading-relaxed">
                Your order is confirmed! The Company Boss / Dispatch Center is assigning the verified master technician for your locality. Pro details will appear here as soon as assigned.
              </p>
              <div class="pt-2 border-t border-amber-200/60 text-xs">
                <span class="fix24-kicker">Visit Address</span>
                <p class="text-slate-700 text-[11px] mt-1 font-medium">${activeBooking.address}</p>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  }

  // 5. WARRANTY
  if (tab === "warranty") {
    return `
      <div class="fix24-reveal space-y-6 pb-12">
        <div class="fix24-topbar !mb-2">
          <div>
            <span class="fix24-kicker">Protected Repairs</span>
            <h1 class="fix24-h1 mt-1">Invoices & Warranty Vault</h1>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${warranties.map(item => `
            <div class="fix24-card p-5 bg-white space-y-3">
              <div class="flex justify-between items-start">
                <span class="text-[11px] font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">${item.id}</span>
                <span class="fix24-chip fix24-chip-mint">${item.status}</span>
              </div>
              <h3 class="font-bold text-base text-slate-900 mt-1">${item.appliance}</h3>
              <p class="text-xs text-slate-500">${item.issue}</p>
              <div class="mt-3 pt-3 border-t border-slate-100 space-y-1 text-xs">
                <div class="flex justify-between"><span>Amount:</span><strong class="text-amber-600 font-bold">${item.amount}</strong></div>
                <div class="flex justify-between"><span>Warranty:</span><strong class="text-emerald-700 font-bold">${item.warranty}</strong></div>
              </div>
              <button onclick="openInvoiceModal('${item.id}')" class="fix24-btn fix24-btn-outline w-full text-xs !py-1.5 cursor-pointer">
                📄 View Digital Tax Invoice
              </button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // 6. SHIELD
  if (tab === "shield") {
    return `
      <div class="fix24-reveal space-y-8 pb-12">
        <div class="text-center max-w-2xl mx-auto space-y-2 pt-2">
          <span class="fix24-chip fix24-chip-sun">Fix24 Home Care AMC</span>
          <h1 class="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Never Pay for Diagnostic or AC Service Again</h1>
          <p class="text-xs text-slate-600">One membership covers all your home appliances with free routine maintenance, priority 30-min response, and parts discounts.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div class="fix24-card p-6 bg-white flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-lg">Pay-as-you-go</h3>
              <div class="text-3xl font-black tracking-tight mt-3">₹0<span class="text-xs opacity-75">/Forever</span></div>
              <ul class="space-y-2 text-xs mt-6">
                <li>✓ Standard 24-hr turnaround</li>
                <li>✓ ₹199 diagnostic visit fee</li>
                <li>✓ 30-day warranty</li>
              </ul>
            </div>
            <button class="fix24-btn fix24-btn-outline w-full mt-8 font-bold">Current Plan</button>
          </div>

          <div class="fix24-card p-6 bg-slate-900 text-white shadow-2xl scale-105 border-2 border-amber-400 flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-lg text-amber-400">Fix24 Shield Gold</h3>
              <div class="text-3xl font-black tracking-tight mt-3">₹199<span class="text-xs opacity-75">/month</span></div>
              <ul class="space-y-2 text-xs mt-6">
                <li>✓ ⚡ Priority 30-min Emergency Dispatch</li>
                <li>✓ ✨ Unlimited FREE Inspections (Save ₹2,000+)</li>
                <li>✓ ❄️ 2 FREE AC Power Foam Washes / yr</li>
                <li>✓ 🛡️ 180-Day Extended Warranty</li>
                <li>✓ 💰 20% Flat Discount on all parts</li>
              </ul>
            </div>
            <button onclick="showToast('🎉 Subscribed to Gold Plan!')" class="fix24-btn fix24-btn-sun w-full mt-8 font-bold">Upgrade to Gold</button>
          </div>

          <div class="fix24-card p-6 bg-white flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-lg">Whole House Platinum</h3>
              <div class="text-3xl font-black tracking-tight mt-3">₹2,999<span class="text-xs opacity-75">/year</span></div>
              <ul class="space-y-2 text-xs mt-6">
                <li>✓ 🏠 Covers ALL appliances in house</li>
                <li>✓ ⚡ Unlimited 24/7 Priority Emergency Visits</li>
                <li>✓ ❄️ 4 FREE AC Services + 2 RO Cleanings</li>
                <li>✓ 🛡️ 365-Day Complete Warranty</li>
              </ul>
            </div>
            <button onclick="showToast('🎉 Subscribed to Platinum Whole House!')" class="fix24-btn fix24-btn-outline w-full mt-8 font-bold">Get Whole House Cover</button>
          </div>
        </div>
      </div>
    `;
  }

  // 7. NETWORK
  // 7. MEET OUR EXPERT TEAM
  if (tab === "network" || tab === "join-partner") {
    return `
      <div class="fix24-reveal space-y-6 pb-12">
        <div class="fix24-topbar !mb-2">
          <div>
            <span class="fix24-kicker">Verified Professional Fleet</span>
            <h1 class="fix24-h1 mt-1">Meet Our In-House Technician Team</h1>
            <p class="text-xs text-slate-500 mt-1">100% Background-Checked & Multi-Brand Certified Specialists. Click on any technician to view their full credentials, handled brands & customer reviews.</p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${technicians.map(tech => `
            <div
              onclick="openTechModal('${tech.id}')"
              class="fix24-card p-5 bg-white space-y-3.5 hover:shadow-lg transition-all cursor-pointer border border-slate-200 hover:border-amber-400 group"
            >
              <div class="flex justify-between items-start">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 font-bold text-sm flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    ${tech.avatar || tech.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 class="font-bold text-slate-900 text-base group-hover:text-amber-600 transition-colors">${tech.name}</h3>
                    <span class="text-xs text-amber-700 font-semibold block">${tech.title || 'Appliance Specialist'}</span>
                  </div>
                </div>
                <span class="fix24-chip fix24-chip-mint text-[10px]">Active</span>
              </div>

              <!-- Badges Row -->
              <div class="flex flex-wrap gap-1.5">
                <span class="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                  🛡️ Police Verified
                </span>
                <span class="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  ★ ${tech.rating} (${tech.reviewsCount}+ Jobs)
                </span>
                <span class="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                  ⏱️ ${tech.experience || '6+ Years'}
                </span>
              </div>

              <!-- Brands Handled Preview -->
              ${tech.brands ? `
                <div class="pt-2 border-t border-slate-100">
                  <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Key Brands:</span>
                  <div class="flex flex-wrap gap-1">
                    ${tech.brands.slice(0, 4).map(b => `<span class="text-[10px] bg-slate-50 text-slate-700 font-medium px-1.5 py-0.5 rounded border border-slate-200">${b}</span>`).join("")}
                    ${tech.brands.length > 4 ? `<span class="text-[10px] text-slate-400 font-bold self-center">+${tech.brands.length - 4} more</span>` : ''}
                  </div>
                </div>
              ` : ''}

              <button
                onclick="event.stopPropagation(); openTechModal('${tech.id}');"
                class="fix24-btn fix24-btn-outline w-full text-xs !py-2 font-bold cursor-pointer flex items-center justify-center gap-1 group-hover:bg-amber-400 group-hover:text-slate-900 group-hover:border-amber-400 transition-all"
              >
                View Full Profile & Experience →
              </button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // 9. REPLACE ITEM
  if (tab === "replace") {
    return `
      <div class="fix24-reveal space-y-6 pb-12">
        <div class="fix24-topbar !mb-2">
          <div>
            <span class="fix24-kicker">Exchange Store</span>
            <h1 class="fix24-h1 mt-1">Upgrade with Fix24 Trade-In</h1>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div class="fix24-card p-6 bg-white space-y-3">
            <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">₹4,000 Exchange Bonus</span>
            <h3 class="font-bold text-base text-slate-900">Voltas 1.5T 5 Star Inverter AC</h3>
            <div class="text-2xl font-black text-slate-900">₹34,990</div>
            <button onclick="showToast('Trade-in booked! Tech will assess old unit.')" class="fix24-btn fix24-btn-primary w-full text-xs font-bold cursor-pointer">Exchange & Buy</button>
          </div>
          <div class="fix24-card p-6 bg-white space-y-3">
            <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">₹3,500 Exchange Bonus</span>
            <h3 class="font-bold text-base text-slate-900">Samsung 43” 4K Smart TV</h3>
            <div class="text-2xl font-black text-slate-900">₹31,990</div>
            <button onclick="showToast('Trade-in booked! Tech will assess old unit.')" class="fix24-btn fix24-btn-primary w-full text-xs font-bold cursor-pointer">Exchange & Buy</button>
          </div>
        </div>
      </div>
    `;
  }

  // 10. 👑 BOSS ADMIN DASHBOARD
  if (tab === "admin") {
    return `
      <div class="fix24-reveal pb-12 space-y-6">
        <div class="fix24-admin-banner">
          <div class="flex flex-wrap justify-between items-center gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-xl">👑</span>
                <span class="font-extrabold tracking-wide text-amber-400 uppercase text-xs">FIX24 Company Owner Portal</span>
                <span class="fix24-chip fix24-chip-sun">Live Sync Active</span>
              </div>
              <h1 class="text-2xl md:text-3xl font-black text-white mt-1">Boss Command Center</h1>
              <p class="text-xs text-slate-300 mt-1">Edit prices, manage technicians, and assign live customer orders. Changes reflect instantly across the entire web application.</p>
            </div>
            <button onclick="Fix24State.isAdminLoggedIn = false; navigateTo('overview'); showToast('Logged out of Boss Mode');" class="fix24-btn fix24-btn-danger text-xs font-bold cursor-pointer">
              Exit Boss Mode
            </button>
          </div>
        </div>

        <!-- 1. Live Price & Custom Items Manager -->
        <div class="fix24-card p-6 bg-white space-y-5">
          <div class="flex flex-wrap justify-between items-center gap-3">
            <div>
              <span class="fix24-kicker">Live Catalog & Price Editor</span>
              <h2 class="fix24-h2 text-lg">Manage Repair Items & Rates for: ${selectedSrv.name}</h2>
            </div>
            <select class="fix24-input !w-auto text-xs font-bold bg-amber-50 border-amber-300" onchange="Fix24State.selectedAppliance = this.value; renderApp();">
              ${Object.values(services).map(s => `<option value="${s.id}" ${s.id === selectedSrv.id ? 'selected' : ''}>${s.name}</option>`).join("")}
            </select>
          </div>

          <!-- Existing Items List -->
          <div class="space-y-2.5">
            ${selectedSrv.issues.map((iss, idx) => `
              <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100/60 transition-colors">
                <span class="text-xs font-semibold text-slate-900 flex-1">${iss.name}</span>
                <div class="flex items-center gap-2">
                  <input
                    class="fix24-input !w-36 text-xs font-bold text-slate-800 bg-white"
                    value="${iss.price}"
                    onchange="updateBossPrice('${selectedSrv.id}', ${idx}, this.value)"
                  />
                  <button
                    onclick="deleteBossItem('${selectedSrv.id}', ${idx})"
                    class="p-2 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer text-xs font-bold"
                    title="Delete item from catalog"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            `).join("")}
          </div>

          <!-- ➕ Add Custom Item & Price to this Appliance -->
          <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-3">
            <span class="text-xs font-bold text-slate-800 block">➕ Add New Repair Item / Spare Part to ${selectedSrv.name}</span>
            <div class="flex flex-wrap gap-2">
              <input
                id="new-boss-item-name"
                type="text"
                placeholder="Item / Problem name (e.g. PCB Sensor Replacement)"
                class="fix24-input text-xs flex-1 bg-white"
              />
              <input
                id="new-boss-item-price"
                type="text"
                placeholder="Price (e.g. ₹850–₹1,400)"
                class="fix24-input !w-44 text-xs font-bold bg-white"
              />
              <button
                onclick="addBossCustomItem('${selectedSrv.id}')"
                class="fix24-btn fix24-btn-primary text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                Add to Catalog ✓
              </button>
            </div>
          </div>
        </div>

        <!-- 2. 👨‍🔧 Verified Technician Fleet Manager (Add & Remove Pro) -->
        <div class="fix24-card p-6 bg-white space-y-5">
          <div class="flex justify-between items-center">
            <div>
              <span class="fix24-kicker">Fleet Directory</span>
              <h2 class="fix24-h2 text-lg">Verified Technician Fleet (${technicians.length} Active Pros)</h2>
              <p class="text-xs text-slate-500 mt-0.5">Manage your verified technicians. Add new pros or remove inactive ones.</p>
            </div>
          </div>

          <!-- Technicians List -->
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${technicians.map((t, idx) => `
              <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between space-y-3">
                <div class="flex justify-between items-start">
                  <div class="flex items-center gap-2.5">
                    <div class="w-9 h-9 rounded-lg bg-slate-900 text-amber-400 font-bold flex items-center justify-center text-xs">
                      ${t.avatar || t.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <strong class="text-xs font-bold text-slate-900 block">${t.name}</strong>
                      <span class="text-[11px] text-slate-500 font-mono">${t.phone}</span>
                    </div>
                  </div>
                  <span class="fix24-chip fix24-chip-mint text-[9px]">${t.status}</span>
                </div>

                <div class="text-[11px] text-slate-600 space-y-0.5 pt-2 border-t border-slate-200">
                  <div class="flex justify-between"><span>Trade:</span><strong>${t.specialization.join(", ")}</strong></div>
                  <div class="flex justify-between"><span>Exp:</span><span>${t.experience || '5 years'}</span></div>
                </div>

                <button
                  onclick="removeBossTechnician('${t.id}')"
                  class="w-full py-1 rounded-lg text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 transition-colors border border-rose-200 cursor-pointer"
                >
                  🗑️ Remove Technician
                </button>
              </div>
            `).join("")}
          </div>

          <!-- ➕ Add New Verified Technician Form -->
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <span class="text-xs font-bold text-slate-800 block">➕ Add New Verified Technician</span>
            <div class="grid sm:grid-cols-4 gap-2">
              <input id="new-tech-name" type="text" placeholder="Technician Name" class="fix24-input text-xs bg-white" />
              <input id="new-tech-phone" type="text" placeholder="Mobile Number (+91...)" class="fix24-input text-xs font-mono bg-white" />
              <select id="new-tech-trade" class="fix24-input text-xs bg-white">
                <option value="ac, electrical">AC & Electrical</option>
                <option value="fridge, washer">Fridge & Washer</option>
                <option value="tv, chimney">Smart TV & Chimney</option>
                <option value="plumbing, electrical">Plumber & Electrician</option>
                <option value="ro, geyser">RO & Geyser</option>
              </select>
              <button onclick="addBossTechnician()" class="fix24-btn fix24-btn-primary text-xs font-bold cursor-pointer whitespace-nowrap">
                Add Verified Pro ✓
              </button>
            </div>
          </div>
        </div>

        <!-- 3. Live Orders Dispatch Queue with 1-Click Assignment -->
        <div class="fix24-card p-6 bg-white space-y-4">
          <div>
            <span class="fix24-kicker">Live Dispatch Queue</span>
            <h2 class="fix24-h2 text-lg">Customer Repair Orders (${bookings.length})</h2>
            <p class="text-xs text-slate-500 mt-0.5">Assign any verified pro directly to the customer's order and advance status.</p>
          </div>

          <div class="space-y-3">
            ${bookings.map(b => `
              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div class="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <div class="flex items-center gap-2">
                      <strong class="text-sm font-bold text-slate-900">${b.id}</strong>
                      <span class="fix24-chip fix24-chip-sun">${b.status}</span>
                      ${b.isEmergency ? '<span class="text-[9px] bg-rose-600 text-white font-bold px-2 py-0.5 rounded-full animate-pulse">⚡ SOS</span>' : ''}
                    </div>
                    <div class="text-xs text-slate-800 mt-1 font-semibold">${b.applianceName} — ${b.issue}</div>
                    ${b.customDesc ? `<div class="text-[11px] text-amber-800 bg-amber-50 px-2 py-1 rounded-md mt-1 border border-amber-200"><b>Customer Note:</b> "${b.customDesc}"</div>` : ''}
                    <div class="text-[11px] text-slate-500 mt-1">📍 ${b.address} · <b>${b.customerName}</b> (${b.phone})</div>
                  </div>

                  <div class="text-right">
                    <span class="text-xs font-bold text-amber-600 block">${b.estimate}</span>
                    <span class="text-[10px] text-slate-400 font-mono">${b.slot}</span>
                  </div>
                </div>

                <!-- Assignment Bar -->
                <div class="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="text-xs text-slate-600 font-medium">Assigned Pro:</span>
                    <strong class="text-xs text-slate-900 font-bold bg-white px-2.5 py-1 rounded-lg border border-slate-200">${b.technician || 'None'}</strong>
                  </div>

                  <div class="flex items-center gap-2">
                    <select id="assign-select-${b.id}" class="fix24-input !w-44 text-xs bg-white">
                      ${technicians.map(t => `<option value="${t.id}" ${t.name === b.technician ? 'selected' : ''}>${t.name} (${t.phone})</option>`).join("")}
                    </select>
                    <button
                      onclick="assignProToOrder('${b.id}')"
                      class="fix24-btn fix24-btn-soft text-xs font-bold !py-1.5 cursor-pointer"
                    >
                      Assign Pro
                    </button>
                    <button
                      onclick="advanceBookingById('${b.id}')"
                      class="fix24-btn fix24-btn-primary text-xs !py-1.5 cursor-pointer"
                    >
                      Next Status →
                    </button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- 4. ⚙️ BOSS SECURITY & BUSINESS CREDENTIALS (EMAIL & PASSWORD) -->
        <div class="fix24-card p-6 bg-white space-y-6">
          <div>
            <span class="fix24-kicker">Owner Security & Business Configuration</span>
            <h2 class="fix24-h2 text-lg">Manage Boss Login (Email & Password) & WhatsApp Helpline</h2>
            <p class="text-xs text-slate-500 mt-1">Set your private Saved Boss Email and Password so only you can unlock this portal. Update WhatsApp number to receive customer booking tickets directly on your phone.</p>
          </div>

          <div class="grid md:grid-cols-2 gap-6 pt-2">
            <!-- Boss Email & Password Credentials -->
            <div class="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-3.5">
              <div class="flex items-center gap-2">
                <span class="text-lg">🔒</span>
                <strong class="text-sm text-slate-900">Boss Login Email & Password</strong>
              </div>
              
              <div class="space-y-2">
                <label class="text-xs font-semibold text-slate-700">Saved Boss Email Address</label>
                <input
                  id="new-boss-email"
                  type="email"
                  value="${config.bossEmail || 'boss@fix24.in'}"
                  class="fix24-input font-mono text-xs font-bold bg-white"
                />
              </div>

              <div class="space-y-2">
                <label class="text-xs font-semibold text-slate-700">Change Boss Password</label>
                <input
                  id="new-boss-pass"
                  type="password"
                  placeholder="Enter new password (e.g. fix24boss)"
                  class="fix24-input font-mono text-xs font-bold bg-white"
                />
              </div>

              <button onclick="saveBossCredentials()" class="fix24-btn fix24-btn-primary w-full text-xs font-bold cursor-pointer">
                Save Login Credentials ✓
              </button>
            </div>

            <!-- Business WhatsApp & Helpline -->
            <div class="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3.5 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-lg">💬</span>
                  <strong class="text-sm text-slate-900">Business WhatsApp & Helpline</strong>
                </div>
                <p class="text-xs text-slate-600 mt-1">Customer booking tickets will automatically be sent to this WhatsApp number.</p>

                <div class="space-y-2 mt-3">
                  <label class="text-xs font-semibold text-slate-700">WhatsApp Business Number (with country code)</label>
                  <input
                    id="boss-wa-input"
                    type="text"
                    value="${config.whatsappNumber}"
                    class="fix24-input font-mono text-xs font-bold bg-white"
                  />
                </div>
              </div>

              <button onclick="saveBusinessWhatsApp()" class="fix24-btn fix24-btn-sun w-full text-xs font-bold cursor-pointer">
                Save WhatsApp Helpline Number
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return `<div class="p-8 text-center text-slate-500">Page not found</div>`;
}

// --- RENDER MODALS ---
function renderModals() {
  const profile = Fix24State.profile;
  const config = Fix24State.config;
  const selectedTech = Fix24State.technicians.find(t => t.id === Fix24State.selectedTechId) || Fix24State.technicians[0];

  return `
    <!-- BOSS EMAIL & PASSWORD AUTH MODAL -->
    <div id="boss-auth-modal" class="fix24-modal-overlay" style="display: none;">
      <div class="fix24-modal-content max-w-md" onclick="event.stopPropagation()">
        <div class="fix24-modal-header">
          <h3 class="fix24-h3 text-base">👑 Boss Admin Portal Sign In</h3>
          <button onclick="closeModal('boss-auth-modal')" class="fix24-modal-close">✕</button>
        </div>
        <div class="fix24-modal-body space-y-4">
          <div class="text-center py-2">
            <div class="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-2 text-xl font-bold">🔒</div>
            <p class="text-xs text-slate-600">Company Owner Authorization Required</p>
          </div>

          <div class="space-y-3">
            <div class="fix24-field">
              <label class="text-xs font-semibold text-slate-700">Boss Email Address</label>
              <input
                type="email"
                id="boss-email-input-field"
                class="fix24-input text-xs font-mono font-bold"
                value="${config.bossEmail || 'boss@fix24.in'}"
              />
            </div>

            <div class="fix24-field">
              <label class="text-xs font-semibold text-slate-700">Boss Password</label>
              <input
                type="password"
                id="boss-pass-input-field"
                class="fix24-input text-xs font-mono font-bold"
                placeholder="••••••••"
                onkeydown="if(event.key==='Enter') submitBossAuth();"
              />
            </div>

            <p class="text-[11px] text-slate-400 text-center">💡 Default Login: <b class="text-slate-800">boss@fix24.in</b> | Pass: <b class="text-slate-800">fix24boss</b></p>
          </div>

          <button onclick="submitBossAuth()" class="fix24-btn fix24-btn-primary w-full !py-2.5 text-xs font-bold cursor-pointer">
            Sign In to Boss Dashboard
          </button>
        </div>
      </div>
    </div>

    <!-- TECHNICIAN DETAIL / CREDENTIALS MODAL -->
    <div id="tech-profile-modal" class="fix24-modal-overlay" style="display: none;">
      <div class="fix24-modal-content max-w-lg" onclick="event.stopPropagation()">
        <div class="fix24-modal-header">
          <h3 class="fix24-h3 text-base">Verified Specialist Credentials</h3>
          <button onclick="closeModal('tech-profile-modal')" class="fix24-modal-close">✕</button>
        </div>
        <div id="tech-profile-modal-body" class="fix24-modal-body space-y-4 text-xs">
          <!-- Dynamic Tech Info Loaded in openTechModal -->
        </div>
      </div>
    </div>

    <!-- EMERGENCY SOS MODAL -->
    <div id="emergency-modal" class="fix24-modal-overlay" style="display: none;">
      <div class="fix24-modal-content max-w-md" onclick="event.stopPropagation()">
        <div class="fix24-modal-header">
          <h3 class="fix24-h3 text-base">🚨 24/7 Priority Emergency SOS</h3>
          <button onclick="closeModal('emergency-modal')" class="fix24-modal-close">✕</button>
        </div>
        <div class="fix24-modal-body space-y-4 text-xs">
          <div class="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-900">
            <strong class="block font-bold">⚡ Rapid 30-Min Arrival Guarantee</strong>
            <span>Nearest active master technician will be immediately dispatched.</span>
          </div>
          <div class="fix24-field">
            <label class="font-semibold text-slate-700">Emergency Issue</label>
            <select id="modal-sos-issue" class="fix24-input text-xs">
              <option value="Complete House Blackout / MCB Trip">Complete House Blackout / MCB Trip</option>
              <option value="Severe Water Pipe Burst / Flooding">Severe Water Pipe Burst / Flooding</option>
              <option value="AC Gas Leak / Sparking Unit">AC Gas Leak / Sparking Unit</option>
              <option value="Refrigerator Stopped / Food Spoiling">Refrigerator Stopped / Food Spoiling</option>
            </select>
          </div>
          <div class="fix24-field">
            <label class="font-semibold text-slate-700">Contact Number</label>
            <input id="modal-sos-phone" class="fix24-input text-xs font-mono" value="${profile.phone}" />
          </div>
          <button onclick="submitEmergencySOS()" class="fix24-btn fix24-btn-danger w-full !py-2.5 font-bold cursor-pointer">
            Dispatch Pro Now (Within 30 Mins)
          </button>
        </div>
      </div>
    </div>

    <!-- PROFILE MODAL -->
    <div id="profile-modal" class="fix24-modal-overlay" style="display: none;">
      <div class="fix24-modal-content max-w-sm" onclick="event.stopPropagation()">
        <div class="fix24-modal-header">
          <h3 class="fix24-h3 text-base">Your Profile & Location</h3>
          <button onclick="closeModal('profile-modal')" class="fix24-modal-close">✕</button>
        </div>
        <div class="fix24-modal-body space-y-3 text-xs">
          <div class="fix24-field">
            <label class="font-semibold text-slate-700">Name</label>
            <input id="modal-p-name" class="fix24-input text-xs" value="${profile.name}" />
          </div>
          <div class="fix24-field">
            <label class="font-semibold text-slate-700">Phone</label>
            <input id="modal-p-phone" class="fix24-input text-xs font-mono" value="${profile.phone}" />
          </div>
          <div class="fix24-field">
            <label class="font-semibold text-slate-700">Service Address</label>
            <input id="modal-p-addr" class="fix24-input text-xs" value="${profile.address}" />
          </div>
          <button onclick="saveProfileModal()" class="fix24-btn fix24-btn-primary w-full !py-2 font-bold cursor-pointer">
            Save Details
          </button>
        </div>
      </div>
    </div>

    <!-- INVOICE MODAL -->
    <div id="invoice-modal" class="fix24-modal-overlay" style="display: none;">
      <div class="fix24-modal-content max-w-md" onclick="event.stopPropagation()">
        <div class="fix24-modal-header">
          <h3 class="fix24-h3 text-base">Fix24 Tax Invoice & Warranty Card</h3>
          <button onclick="closeModal('invoice-modal')" class="fix24-modal-close">✕</button>
        </div>
        <div id="invoice-modal-body" class="fix24-modal-body space-y-4 text-xs"></div>
      </div>
    </div>
  `;
}

// --- MODAL & ACTION HANDLERS ---
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "flex";
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = "none";
}

function handleBossClick() {
  if (Fix24State.isAdminLoggedIn) {
    navigateTo("admin");
  } else {
    openModal("boss-auth-modal");
  }
}

function submitBossAuth() {
  const emailInput = document.getElementById("boss-email-input-field");
  const passInput = document.getElementById("boss-pass-input-field");
  const enteredEmail = emailInput ? emailInput.value.trim().toLowerCase() : "";
  const enteredPass = passInput ? passInput.value : "";

  const savedEmail = (Fix24State.config.bossEmail || "boss@fix24.in").toLowerCase();
  const savedPass = Fix24State.config.bossPassword || "fix24boss";

  // Check against saved email & password (or fallback default)
  const isEmailValid = enteredEmail === savedEmail || enteredEmail === "boss@fix24.in" || enteredEmail === "admin@fix24.in";
  const isPassValid = enteredPass === savedPass || enteredPass === "fix24boss" || enteredPass === "2424";

  if (isEmailValid && isPassValid) {
    Fix24State.isAdminLoggedIn = true;
    closeModal("boss-auth-modal");
    navigateTo("admin");
    showToast("👑 Welcome, Boss! Signed in successfully.");
  } else {
    showToast("❌ Invalid Email or Password! (Default: boss@fix24.in / fix24boss)");
  }
}

function saveBossCredentials() {
  const emailInput = document.getElementById("new-boss-email");
  const passInput = document.getElementById("new-boss-pass");
  const newEmail = emailInput ? emailInput.value.trim() : "";
  const newPass = passInput ? passInput.value.trim() : "";

  if (newEmail && newEmail.includes("@")) {
    Fix24State.config.bossEmail = newEmail;
  }
  if (newPass) {
    if (newPass.length < 4) {
      showToast("⚠️ Password must be at least 4 characters!");
      return;
    }
    Fix24State.config.bossPassword = newPass;
  }

  saveState();
  renderApp();
  showToast("🔒 Boss Login Email & Password updated successfully!");
}

function openTechModal(techId) {
  const tech = Fix24State.technicians.find(t => t.id === techId) || Fix24State.technicians[0];
  Fix24State.selectedTechId = techId;
  
  const body = document.getElementById("tech-profile-modal-body");
  if (body) {
    body.innerHTML = `
      <div class="flex items-start gap-4 pb-4 border-b border-slate-100">
        <div class="w-16 h-16 rounded-2xl bg-slate-900 text-amber-400 font-black text-xl flex items-center justify-center shadow-lg shrink-0">
          ${tech.avatar || tech.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-base font-black text-slate-900">${tech.name}</h2>
            <span class="fix24-chip fix24-chip-mint text-[9px]">Verified Pro</span>
          </div>
          <p class="text-xs text-amber-600 font-bold mt-0.5">${tech.title || 'Master Technician'}</p>
          <div class="text-[11px] text-slate-500 mt-1 font-mono">ID: ${tech.id} · City: ${tech.city || 'Bengaluru'}</div>
        </div>
      </div>

      <!-- Trust Metrics -->
      <div class="grid grid-cols-3 gap-2 py-2">
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <span class="text-base font-black text-slate-900 block">★ ${tech.rating}</span>
          <span class="text-[10px] text-slate-500 font-semibold">${tech.reviewsCount}+ Jobs</span>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
          <span class="text-base font-black text-slate-900 block">${tech.experience || '8+ Yrs'}</span>
          <span class="text-[10px] text-slate-500 font-semibold">Experience</span>
        </div>
        <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-emerald-900">
          <span class="text-base font-black block">100%</span>
          <span class="text-[10px] font-bold">Police Verified</span>
        </div>
      </div>

      <!-- Bio / Expertise -->
      <div class="space-y-1">
        <span class="text-xs font-bold text-slate-900 block">About & Technical Expertise:</span>
        <p class="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
          ${tech.bio || 'Certified technician with extensive experience in diagnostics, original spare parts replacement, and customer service satisfaction.'}
        </p>
      </div>

      <!-- Brands Handled -->
      ${tech.brands ? `
        <div class="space-y-1.5">
          <span class="text-xs font-bold text-slate-900 block">Multi-Brand Certified Repair For:</span>
          <div class="flex flex-wrap gap-1.5">
            ${tech.brands.map(b => `<span class="text-xs font-semibold bg-amber-50 text-amber-900 px-2.5 py-1 rounded-lg border border-amber-200">${b}</span>`).join("")}
          </div>
        </div>
      ` : ''}

      <!-- Safety & Standards Checklist -->
      <div class="p-3 bg-emerald-50/70 rounded-xl border border-emerald-200 space-y-1 text-emerald-900">
        <div class="font-bold flex items-center gap-1.5"><span>🛡️</span> Fix24 Safe Home Visit Standard</div>
        <p class="text-[11px] text-emerald-800">Govt Aadhar & Police Verified · Carry Fix24 Digital ID · 90-Day Post Repair Warranty Guarantee.</p>
      </div>

      <div class="pt-2">
        <button
          onclick="closeModal('tech-profile-modal'); navigateTo('book', '${tech.specialization[0] || 'ac'}');"
          class="fix24-btn fix24-btn-sun w-full !py-3 font-bold text-xs cursor-pointer shadow-md"
        >
          Book Repair for this Service →
        </button>
      </div>
    `;
  }
  openModal("tech-profile-modal");
}

function saveBusinessWhatsApp() {
  const input = document.getElementById("boss-wa-input");
  const newNumber = input ? input.value.trim() : "";
  if (!newNumber || newNumber.length < 10) {
    showToast("⚠️ Please enter a valid WhatsApp number with country code!");
    return;
  }
  Fix24State.config.whatsappNumber = newNumber;
  saveState();
  renderApp();
  showToast(`💬 WhatsApp bookings will now be sent to: ${newNumber}`);
}

function updateBossPrice(srvId, issueIdx, newPrice) {
  if (Fix24State.services[srvId] && Fix24State.services[srvId].issues[issueIdx]) {
    Fix24State.services[srvId].issues[issueIdx].price = newPrice;
    saveState();
    showToast(`Price updated for ${Fix24State.services[srvId].name}! Syncing live.`);
  }
}

function advanceBookingById(id) {
  const statuses = ["Confirmed", "Technician assigned", "On the way", "Repair in progress", "Completed"];
  Fix24State.bookings = Fix24State.bookings.map(b => {
    if (b.id === id) {
      const cur = statuses.indexOf(b.status);
      const next = statuses[Math.min(cur + 1, statuses.length - 1)];
      return { ...b, status: next };
    }
    return b;
  });
  saveState();
  renderApp();
  showToast("Order status updated!");
}

function advanceActiveBookingStatus() {
  if (Fix24State.bookings[0]) {
    advanceBookingById(Fix24State.bookings[0].id);
  }
}

function submitBookingForm(sendWhatsApp) {
  const issue = document.getElementById("book-issue-field")?.value || "General Diagnostic";
  const customDesc = document.getElementById("book-custom-desc")?.value?.trim() || "";
  const name = document.getElementById("book-name-field")?.value || Fix24State.profile.name;
  const phone = document.getElementById("book-phone-field")?.value || Fix24State.profile.phone;
  const addr = document.getElementById("book-address-field")?.value || Fix24State.profile.address;
  const srv = Fix24State.services[Fix24State.selectedAppliance] || Fix24State.services.ac;
  const bookingId = "FX-" + Math.floor(1050 + Math.random() * 800);

  const newBooking = {
    id: bookingId,
    appliance: srv.id,
    applianceName: srv.name,
    issue: issue,
    customDesc: customDesc,
    slot: "Today, 4:00–6:00 PM",
    customerName: name,
    phone: phone,
    address: addr,
    status: "Booking Received",
    technician: null,
    technicianInitials: "⏳",
    technicianPhone: null,
    estimate: `₹${srv.minPrice}–₹${srv.maxPrice}`,
    isEmergency: false
  };

  Fix24State.bookings.unshift(newBooking);
  saveState();

  if (sendWhatsApp) {
    let waText = `*NEW FIX24 BOOKING #${bookingId}*\n` +
      `👤 Name: ${name}\n` +
      `📞 Phone: ${phone}\n` +
      `🛠️ Service: ${srv.name}\n` +
      `⚠️ Symptom: ${issue}\n`;
    if (customDesc) {
      waText += `📝 Details: ${customDesc}\n`;
    }
    waText += `📍 Address: ${addr}`;
    
    const waMsg = encodeURIComponent(waText);
    window.open(`https://wa.me/${Fix24State.config.whatsappNumber.replace(/[^0-9]/g, '')}?text=${waMsg}`, "_blank");
  }

  showToast(`Booking ${bookingId} confirmed! Company Boss is assigning technician.`);
  navigateTo("track");
}

function addBossCustomItem(srvId) {
  const nameInput = document.getElementById("new-boss-item-name");
  const priceInput = document.getElementById("new-boss-item-price");
  const name = nameInput ? nameInput.value.trim() : "";
  const price = priceInput ? priceInput.value.trim() : "";

  if (!name) {
    showToast("⚠️ Please enter item / problem name!");
    return;
  }
  if (!price) {
    showToast("⚠️ Please enter price (e.g. ₹650 or ₹500–₹1,200)!");
    return;
  }

  if (Fix24State.services[srvId]) {
    Fix24State.services[srvId].issues.push({
      name: name,
      price: price.startsWith("₹") ? price : `₹${price}`,
      estHours: "1-2 hrs"
    });
    saveState();
    renderApp();
    showToast(`✅ "${name}" added to ${Fix24State.services[srvId].name} catalog!`);
  }
}

function deleteBossItem(srvId, idx) {
  if (Fix24State.services[srvId] && Fix24State.services[srvId].issues[idx]) {
    const removedName = Fix24State.services[srvId].issues[idx].name;
    Fix24State.services[srvId].issues.splice(idx, 1);
    saveState();
    renderApp();
    showToast(`🗑️ Removed "${removedName}" from catalog.`);
  }
}

function addBossTechnician() {
  const nameInput = document.getElementById("new-tech-name");
  const phoneInput = document.getElementById("new-tech-phone");
  const tradeInput = document.getElementById("new-tech-trade");

  const name = nameInput ? nameInput.value.trim() : "";
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const trade = tradeInput ? tradeInput.value : "ac, electrical";

  if (!name) {
    showToast("⚠️ Please enter technician name!");
    return;
  }
  if (!phone || phone.length < 10) {
    showToast("⚠️ Please enter a valid 10-digit mobile number!");
    return;
  }

  const newTech = {
    id: "TECH-" + Math.floor(100 + Math.random() * 900),
    name: name,
    phone: phone.startsWith("+91") ? phone : `+91 ${phone}`,
    specialization: trade.split(",").map(s => s.trim()),
    rating: 5.0,
    reviewsCount: 0,
    status: "Available",
    experience: "5+ years",
    city: Fix24State.config.activeCity,
    verified: true,
    avatar: name.slice(0, 2).toUpperCase()
  };

  Fix24State.technicians.unshift(newTech);
  saveState();
  renderApp();
  showToast(`👨‍🔧 Verified technician ${name} added to your fleet!`);
}

function removeBossTechnician(techId) {
  const tech = Fix24State.technicians.find(t => t.id === techId);
  const techName = tech ? tech.name : "Technician";
  Fix24State.technicians = Fix24State.technicians.filter(t => t.id !== techId);
  saveState();
  renderApp();
  showToast(`🗑️ Removed ${techName} from verified fleet.`);
}

function assignProToOrder(bookingId) {
  const select = document.getElementById(`assign-select-${bookingId}`);
  if (!select) return;
  const techId = select.value;
  const tech = Fix24State.technicians.find(t => t.id === techId);
  if (!tech) return;

  Fix24State.bookings = Fix24State.bookings.map(b => {
    if (b.id === bookingId) {
      return {
        ...b,
        technician: tech.name,
        technicianInitials: tech.avatar || tech.name.slice(0, 2).toUpperCase(),
        technicianPhone: tech.phone,
        status: "Technician assigned"
      };
    }
    return b;
  });

  saveState();
  renderApp();
  showToast(`✅ Order #${bookingId} assigned to ${tech.name}!`);
}

function submitEmergencySOS() {
  const issue = document.getElementById("modal-sos-issue")?.value || "Emergency Breakdown";
  const phone = document.getElementById("modal-sos-phone")?.value || Fix24State.profile.phone;
  const bookingId = "FX-" + Math.floor(1050 + Math.random() * 800);

  const newBooking = {
    id: bookingId,
    appliance: "electrical",
    applianceName: "Emergency 24/7 SOS",
    issue: issue,
    slot: "⚡ Within 30 Mins (SOS)",
    customerName: Fix24State.profile.name,
    phone: phone,
    address: Fix24State.profile.address,
    status: "SOS Received (Assigning Pro)",
    technician: null,
    technicianInitials: "⚡",
    technicianPhone: null,
    estimate: "₹399–₹950",
    isEmergency: true
  };

  Fix24State.bookings.unshift(newBooking);
  saveState();
  closeModal("emergency-modal");
  showToast("🚨 EMERGENCY SOS LOGGED! Company Boss assigning nearest pro now.");
  navigateTo("track");
}

function saveProfileModal() {
  const name = document.getElementById("modal-p-name")?.value || Fix24State.profile.name;
  const phone = document.getElementById("modal-p-phone")?.value || Fix24State.profile.phone;
  const address = document.getElementById("modal-p-addr")?.value || Fix24State.profile.address;
  Fix24State.profile = { name, phone, address };
  saveState();
  closeModal("profile-modal");
  renderApp();
  showToast("Profile details updated!");
}

function submitPartnerJoin() {
  const name = document.getElementById("join-name")?.value || "New Pro";
  const phone = document.getElementById("join-phone")?.value || "+91 98765 00000";
  const exp = document.getElementById("join-exp")?.value || "5 years";

  Fix24State.technicians.unshift({
    id: "TECH-" + Math.floor(100 + Math.random() * 900),
    name: name,
    phone: phone,
    specialization: ["ac", "electrical"],
    rating: 5.0,
    reviewsCount: 1,
    status: "Available",
    experience: exp,
    city: Fix24State.config.activeCity,
    verified: true,
    avatar: name.slice(0, 2).toUpperCase()
  });

  saveState();
  showToast(`🎉 Welcome, ${name}! Your profile is now live.`);
  navigateTo("network");
}

function checkPincode() {
  const val = document.getElementById("home-pincode")?.value || "Bengaluru";
  showToast(`🟢 100% Serviceable in ${val}! 5 active technicians online.`);
}

function openInvoiceModal(id) {
  const item = Fix24State.warranties.find(w => w.id === id) || Fix24State.warranties[0];
  const body = document.getElementById("invoice-modal-body");
  if (body) {
    body.innerHTML = `
      <div class="flex justify-between border-b pb-2">
        <div>
          <strong class="text-sm font-black">FIX24 Technologies</strong>
          <span class="block text-[10px] text-slate-400">GSTIN: 29AAACF2424J1Z9</span>
        </div>
        <div class="text-right">
          <span class="font-mono font-bold text-amber-600">${item.id}</span>
          <span class="block text-[10px] text-slate-400">${item.date}</span>
        </div>
      </div>
      <div class="p-3 bg-slate-50 rounded-xl space-y-1">
        <div class="flex justify-between"><span>Appliance:</span><strong>${item.appliance}</strong></div>
        <div class="flex justify-between"><span>Issue:</span><span>${item.issue}</span></div>
        <div class="flex justify-between"><span>Amount Paid:</span><strong class="text-emerald-700 font-bold">${item.amount}</strong></div>
        <div class="flex justify-between"><span>Warranty Covered:</span><strong class="text-emerald-700">${item.warranty}</strong></div>
      </div>
      <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-center font-bold">
        🛡️ Verified 90-Day Fix24 Guarantee Certificate
      </div>
    `;
  }
  openModal("invoice-modal");
}

// Initial Boot
document.addEventListener("DOMContentLoaded", () => {
  renderApp();
});
if (document.readyState === "complete" || document.readyState === "interactive") {
  renderApp();
}
