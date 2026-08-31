// FIX24 Central Database Defaults
// Everything here is editable in real-time by the Boss via the Admin Panel (/admin)

export const DEFAULT_SERVICES = {
  ac: {
    id: "ac",
    name: "Air Conditioner",
    category: "Cooling",
    detail: "Cooling issue, gas refill, water leak, PCB fix, deep foam jet service",
    minPrice: 499,
    maxPrice: 2499,
    inspectionFee: 199,
    badge: "Most Booked",
    popular: true,
    issues: [
      { name: "Not cooling / Low cooling", price: "₹650–₹1,850", estHours: "1-2 hrs" },
      { name: "Water leakage from indoor unit", price: "₹499–₹899", estHours: "1 hr" },
      { name: "Gas leak & full top-up (R32 / R410)", price: "₹1,800–₹2,600", estHours: "2 hrs" },
      { name: "Deep power jet foam cleaning", price: "₹599–₹999", estHours: "45 mins" },
      { name: "Strange noise / PCB sensor issue", price: "₹750–₹2,200", estHours: "1-3 hrs" },
      { name: "Complete AC uninstallation / installation", price: "₹799–₹1,499", estHours: "2 hrs" }
    ],
    parts: [
      { name: "Capacitor 45/50 MFD", price: 450, warranty: "1 Year" },
      { name: "Fan Motor (Indoor/Outdoor)", price: 1650, warranty: "6 Months" },
      { name: "Inverter PCB Board Repair", price: 2200, warranty: "3 Months" },
      { name: "Copper Piping (per ft)", price: 280, warranty: "1 Year" }
    ]
  },
  fridge: {
    id: "fridge",
    name: "Refrigerator",
    category: "Kitchen",
    detail: "Single door, double door, side-by-side inverter fridge repair & gas recharge",
    minPrice: 399,
    maxPrice: 2299,
    inspectionFee: 199,
    badge: "Essential",
    popular: true,
    issues: [
      { name: "Freezer working but bottom not cooling", price: "₹599–₹1,450", estHours: "1-2 hrs" },
      { name: "Compressor not starting / clicking noise", price: "₹850–₹2,400", estHours: "2 hrs" },
      { name: "Gas leakage & recharge", price: "₹1,400–₹2,100", estHours: "2 hrs" },
      { name: "Excessive ice build-up in freezer", price: "₹499–₹950", estHours: "1 hr" },
      { name: "Water leaking on floor", price: "₹399–₹699", estHours: "45 mins" }
    ],
    parts: [
      { name: "Thermostat / Defrost Timer", price: 650, warranty: "6 Months" },
      { name: "Compressor Relay & OLP", price: 480, warranty: "1 Year" },
      { name: "Defrost Heater & Sensor", price: 850, warranty: "6 Months" }
    ]
  },
  washer: {
    id: "washer",
    name: "Washing Machine",
    category: "Laundry",
    detail: "Top load, front load, semi-automatic drum, drainage & motor fixes",
    minPrice: 449,
    maxPrice: 2199,
    inspectionFee: 199,
    badge: "Fast Dispatch",
    popular: true,
    issues: [
      { name: "Drum not spinning / vibrating heavily", price: "₹650–₹1,650", estHours: "1-2 hrs" },
      { name: "Water not draining out / error code (OE/E2)", price: "₹450–₹850", estHours: "1 hr" },
      { name: "Machine not powering on / PCB dead", price: "₹850–₹2,400", estHours: "2 hrs" },
      { name: "Water continuously filling in", price: "₹499–₹899", estHours: "45 mins" },
      { name: "Deep tub descaling & hygiene service", price: "₹599", estHours: "1 hr" }
    ],
    parts: [
      { name: "Drain Pump Motor", price: 850, warranty: "6 Months" },
      { name: "Inlet Solenoid Valve", price: 550, warranty: "6 Months" },
      { name: "Drive Belt / Suspension Rods", price: 600, warranty: "1 Year" }
    ]
  },
  tv: {
    id: "tv",
    name: "Smart LED / OLED TV",
    category: "Entertainment",
    detail: "Sound without picture, screen lines, motherboard & backlight replacement",
    minPrice: 499,
    maxPrice: 3499,
    inspectionFee: 199,
    badge: "Expert Techs",
    popular: true,
    issues: [
      { name: "Sound coming but display is black (Backlight issue)", price: "₹1,200–₹2,800", estHours: "2-3 hrs" },
      { name: "Horizontal / vertical colored lines on screen", price: "₹950–₹2,600", estHours: "2 hrs" },
      { name: "TV not turning on / red light blinking", price: "₹850–₹2,200", estHours: "1-2 hrs" },
      { name: "HDMI / WiFi / Smart OS crashing", price: "₹499–₹1,100", estHours: "1 hr" },
      { name: "Wall mounting installation (32 to 75 inch)", price: "₹399–₹799", estHours: "45 mins" }
    ],
    parts: [
      { name: "LED Backlight Strip Kit", price: 1450, warranty: "6 Months" },
      { name: "Power Supply Board (SMPS)", price: 1650, warranty: "6 Months" },
      { name: "Universal Main Board", price: 2400, warranty: "3 Months" }
    ]
  },
  ro: {
    id: "ro",
    name: "RO Water Purifier",
    category: "Health & Kitchen",
    detail: "Filter replacement, membrane service, TDS tuning & booster pump repair",
    minPrice: 349,
    maxPrice: 1899,
    inspectionFee: 149,
    badge: "Pure Water",
    popular: true,
    issues: [
      { name: "Water taste bad / foul smell", price: "₹349–₹750", estHours: "45 mins" },
      { name: "Slow water flow / tank not filling", price: "₹450–₹950", estHours: "1 hr" },
      { name: "Continuous water leaking from bottom", price: "₹399–₹650", estHours: "45 mins" },
      { name: "Complete 4-Stage Filter & Membrane Service", price: "₹1,299–₹1,899", estHours: "1 hr" }
    ],
    parts: [
      { name: "Sediment + Carbon Filter Set", price: 650, warranty: "6 Months" },
      { name: "RO Membrane 75/80 GPD", price: 1100, warranty: "1 Year" },
      { name: "Booster Pump 100 GPD", price: 1450, warranty: "1 Year" }
    ]
  },
  geyser: {
    id: "geyser",
    name: "Geyser & Water Heater",
    category: "Bathroom",
    detail: "Heating coil replacement, thermostat repair, tank leakage & descaling",
    minPrice: 399,
    maxPrice: 1699,
    inspectionFee: 149,
    badge: "Quick Fix",
    popular: false,
    issues: [
      { name: "Water not heating at all", price: "₹499–₹1,200", estHours: "1 hr" },
      { name: "Water overheating / steam coming out", price: "₹450–₹850", estHours: "45 mins" },
      { name: "Electric shock sensation / MCB tripping", price: "₹550–₹1,100", estHours: "1 hr" },
      { name: "Tank water leaking", price: "₹399–₹899", estHours: "1 hr" }
    ],
    parts: [
      { name: "Heavy Duty Heating Element (2kW/3kW)", price: 750, warranty: "1 Year" },
      { name: "Stem/Capillary Thermostat", price: 420, warranty: "6 Months" }
    ]
  },
  chimney: {
    id: "chimney",
    name: "Kitchen Chimney & Microwave",
    category: "Kitchen",
    detail: "Deep baffle filter degreasing, motor suction repair, magnetron heating fix",
    minPrice: 499,
    maxPrice: 1999,
    inspectionFee: 199,
    badge: "Deep Clean",
    popular: false,
    issues: [
      { name: "Chimney suction very weak / high vibration", price: "₹599–₹1,150", estHours: "1-2 hrs" },
      { name: "Deep chemical degreasing & duct cleaning", price: "₹799–₹1,299", estHours: "2 hrs" },
      { name: "Microwave not heating food", price: "₹650–₹1,650", estHours: "1 hr" },
      { name: "Microwave plate not spinning / sparking", price: "₹450–₹950", estHours: "45 mins" }
    ],
    parts: [
      { name: "High Voltage Magnetron", price: 1400, warranty: "6 Months" },
      { name: "Chimney Blower Motor", price: 1600, warranty: "1 Year" }
    ]
  },
  electrical: {
    id: "electrical",
    name: "Electrician 24/7 SOS",
    category: "Emergency & Home",
    detail: "Short circuit, MCB trip, fan repair, switchboard replacement, inverter wiring",
    minPrice: 199,
    maxPrice: 1499,
    inspectionFee: 99,
    badge: "24/7 Emergency",
    popular: true,
    issues: [
      { name: "Complete house blackout / MCB tripping repeatedly", price: "₹399–₹950", estHours: "30-60 mins" },
      { name: "Burning smell from switchboard / wiring", price: "₹350–₹850", estHours: "30 mins" },
      { name: "Ceiling fan installation / capacitor replacement", price: "₹199–₹399", estHours: "30 mins" },
      { name: "Inverter & Battery wiring setup", price: "₹499–₹999", estHours: "1 hr" }
    ],
    parts: [
      { name: "Havells / Schneider 32A MCB", price: 320, warranty: "2 Years" },
      { name: "Modular Switch & Socket Unit", price: 180, warranty: "1 Year" }
    ]
  },
  plumbing: {
    id: "plumbing",
    name: "Plumber 24/7 SOS",
    category: "Emergency & Home",
    detail: "Major pipe bursts, tap leakages, drain blockage, motor pump & flush cistern fix",
    minPrice: 249,
    maxPrice: 1599,
    inspectionFee: 99,
    badge: "24/7 Emergency",
    popular: true,
    issues: [
      { name: "Emergency pipe burst / heavy water leakage", price: "₹450–₹1,200", estHours: "30-60 mins" },
      { name: "Drain blockage / kitchen sink clogged", price: "₹399–₹799", estHours: "45 mins" },
      { name: "Flush tank / toilet jet leakage", price: "₹249–₹550", estHours: "30 mins" },
      { name: "Water motor pump not lifting water", price: "₹550–₹1,250", estHours: "1 hr" }
    ],
    parts: [
      { name: "Brass Concealed Valve", price: 480, warranty: "2 Years" },
      { name: "Dual Flush Syphon Kit", price: 650, warranty: "1 Year" }
    ]
  }
};

export const DEFAULT_TECHNICIANS = [
  {
    id: "TECH-101",
    name: "Arjun Mehta",
    phone: "+91 98450 11223",
    specialization: ["ac", "fridge", "geyser"],
    rating: 4.9,
    reviewsCount: 284,
    status: "Available",
    experience: "8 years",
    city: "Bengaluru",
    verified: true,
    badge: "Master Fixer",
    avatar: "AM"
  },
  {
    id: "TECH-102",
    name: "Nisha Kulkarni",
    phone: "+91 97310 44556",
    specialization: ["tv", "chimney"],
    rating: 4.8,
    reviewsCount: 196,
    status: "On a job",
    experience: "6 years",
    city: "Bengaluru",
    verified: true,
    badge: "Electronics Pro",
    avatar: "NK"
  },
  {
    id: "TECH-103",
    name: "Vikram Shah",
    phone: "+91 99800 66778",
    specialization: ["washer", "ro"],
    rating: 4.9,
    reviewsCount: 312,
    status: "Available",
    experience: "9 years",
    city: "Bengaluru",
    verified: true,
    badge: "Top Rated",
    avatar: "VS"
  },
  {
    id: "TECH-104",
    name: "Farah Khan",
    phone: "+91 98110 33445",
    specialization: ["ac", "electrical"],
    rating: 4.7,
    reviewsCount: 154,
    status: "Available",
    experience: "5 years",
    city: "Bengaluru",
    verified: true,
    badge: "Fast Responder",
    avatar: "FK"
  },
  {
    id: "TECH-105",
    name: "Suresh Kumar",
    phone: "+91 98220 77889",
    specialization: ["plumbing", "electrical"],
    rating: 4.9,
    reviewsCount: 240,
    status: "Available",
    experience: "11 years",
    city: "Bengaluru",
    verified: true,
    badge: "24/7 SOS Hero",
    avatar: "SK"
  }
];

export const DEFAULT_BOOKINGS = [
  {
    id: "FX-1048",
    appliance: "ac",
    applianceName: "Air Conditioner",
    issue: "Not cooling / Low cooling",
    slot: "Today, 4:00–6:00 PM",
    customerName: "Priya Shah",
    phone: "+91 98765 43210",
    address: "18B, Palm Grove, Indiranagar, Bengaluru",
    status: "On the way",
    technician: "Arjun Mehta",
    technicianInitials: "AM",
    technicianPhone: "+91 98450 11223",
    createdAt: "Today, 1:30 PM",
    estimate: "₹650–₹1,850",
    isEmergency: false,
    paymentStatus: "Pending after diagnosis"
  },
  {
    id: "FX-1049",
    appliance: "electrical",
    applianceName: "Electrician 24/7 SOS",
    issue: "Complete house blackout / MCB tripping repeatedly",
    slot: "Emergency SOS (Within 30 mins)",
    customerName: "Rahul Sharma",
    phone: "+91 98201 55667",
    address: "Flat 402, Green Glen Layout, Bellandur, Bengaluru",
    status: "Technician assigned",
    technician: "Suresh Kumar",
    technicianInitials: "SK",
    technicianPhone: "+91 98220 77889",
    createdAt: "Today, 3:15 PM",
    estimate: "₹399–₹950",
    isEmergency: true,
    paymentStatus: "Pending after diagnosis"
  }
];

export const DEFAULT_WARRANTIES = [
  {
    id: "WR-8842",
    bookingId: "FX-1021",
    customerName: "Priya Shah",
    appliance: "Air Conditioner",
    issue: "Annual service + gas top-up",
    date: "12 Aug 2026",
    amount: "₹1,450",
    warranty: "90 days (Active)",
    technician: "Arjun Mehta",
    status: "Active"
  },
  {
    id: "WR-8561",
    bookingId: "FX-0994",
    customerName: "Priya Shah",
    appliance: "Smart LED / OLED TV",
    issue: "Backlight LED replacement",
    date: "04 Jul 2026",
    amount: "₹2,800",
    warranty: "180 days (Active)",
    technician: "Nisha Kulkarni",
    status: "Active"
  }
];

export const DEFAULT_AMC_PLANS = [
  {
    id: "basic",
    name: "Fix24 Pay-as-you-go",
    price: "₹0",
    period: "Forever",
    badge: "Standard",
    features: [
      "Standard 24-hour turnaround",
      "₹199 diagnostic visit fee",
      "30-day post repair warranty",
      "Verified local technicians",
      "Digital invoice with GST"
    ],
    cta: "Current Plan",
    recommended: false
  },
  {
    id: "gold",
    name: "Fix24 Shield Gold",
    price: "₹199",
    period: "per month (or ₹1,499/yr)",
    badge: "Most Popular",
    features: [
      "⚡ Priority 30-min Emergency Dispatch",
      "✨ Unlimited FREE Diagnostic Inspections (Save ₹2,000+)",
      "❄️ 2 FREE AC Deep Foam Jet Services / year",
      "🛡️ Extended 180-Day Warranty on all parts",
      "💰 Flat 20% Discount on all spare parts",
      "👨‍🔧 Dedicated Relationship Manager"
    ],
    cta: "Upgrade to Gold",
    recommended: true
  },
  {
    id: "platinum",
    name: "Fix24 Home Care Platinum",
    price: "₹2,999",
    period: "per year (Whole House Covered)",
    badge: "Zero-Tension Cover",
    features: [
      "🏠 Covers ALL Appliances (AC, Fridge, TV, Washer, RO, Geyser)",
      "⚡ Unlimited 24/7 Priority Emergency SOS Visits",
      "❄️ 4 FREE AC Services + 2 RO Filter Cleanings / year",
      "🛡️ 365-Day Complete Warranty on repairs",
      "💰 Flat 30% Discount on all parts & free labor",
      "⚡ VIP Priority Helpline Access"
    ],
    cta: "Get Whole House Cover",
    recommended: false
  }
];

export const SERVICEABLE_PINCODES = [
  { pincode: "560038", area: "Indiranagar", city: "Bengaluru", status: "Available (4 Pros active)" },
  { pincode: "560034", area: "Koramangala", city: "Bengaluru", status: "Available (6 Pros active)" },
  { pincode: "560066", area: "Whitefield", city: "Bengaluru", status: "Available (5 Pros active)" },
  { pincode: "560102", area: "HSR Layout", city: "Bengaluru", status: "Available (3 Pros active)" },
  { pincode: "560100", area: "Electronic City", city: "Bengaluru", status: "Available (4 Pros active)" },
  { pincode: "560001", area: "MG Road & Central", city: "Bengaluru", status: "Available (5 Pros active)" },
  { pincode: "110001", area: "Connaught Place", city: "Delhi NCR", status: "Available (7 Pros active)" },
  { pincode: "122001", area: "Cyber City & Golf Course Rd", city: "Gurugram", status: "Available (6 Pros active)" },
  { pincode: "400050", area: "Bandra & Western Suburbs", city: "Mumbai", status: "Available (8 Pros active)" }
];

export const BEFORE_AFTER_CASES = [
  {
    appliance: "1.5T Split AC",
    issue: "Severe cooling drop + Heavy dust choke",
    solution: "Pressure power jet foam wash + Gas tuning",
    cost: "₹799",
    time: "40 mins",
    rating: 5.0,
    customer: "Amit Verma (Indiranagar)",
    beforeDesc: "Airflow restricted, high power bill",
    afterDesc: "Ice cold 16°C cooling restored instantly"
  },
  {
    appliance: "55\" 4K Smart TV",
    issue: "Sound was working, pitch black screen",
    solution: "Full original LED backlight strip kit replaced",
    cost: "₹1,850",
    time: "2 hours",
    rating: 5.0,
    customer: "Sunita Reddy (Koramangala)",
    beforeDesc: "Company center asked ₹12,000 for panel",
    afterDesc: "Fixed same day with 6-month warranty at ₹1,850"
  },
  {
    appliance: "Front Load Washer",
    issue: "Tremendous shaking & loud banging in spin cycle",
    solution: "Heavy duty shock absorbers & drum belt replaced",
    cost: "₹1,250",
    time: "1 hour",
    rating: 4.9,
    customer: "Dr. K. George (HSR Layout)",
    beforeDesc: "Machine was jumping across bathroom",
    afterDesc: "Whisper-quiet spin restored"
  }
];

export const CUSTOMER_REVIEWS = [
  {
    name: "Dr. Rohan Kapoor",
    role: "Verified Customer · Indiranagar",
    comment: "My AC stopped cooling at 11 PM in peak summer. Booked through Fix24 Emergency SOS and technician Arjun was at my door within 35 minutes! Transparent billing on my phone, fixed in 40 mins.",
    rating: 5,
    tag: "AC Repair SOS"
  },
  {
    name: "Sneha Mukherjee",
    role: "Verified Customer · Whitefield",
    comment: "What I love about Fix24 is that you see the exact price before the technician starts work. No hidden charges, and the 90-day warranty invoice came directly on WhatsApp.",
    rating: 5,
    tag: "Washing Machine Fix"
  },
  {
    name: "Karan Johar",
    role: "Tech Entrepreneur · Koramangala",
    comment: "The Boss Admin feature and live tracking is super slick. Finally a home repair startup that values customer time and technician respect. 10/10 recommendation!",
    rating: 5,
    tag: "TV & Electronics"
  }
];

export const INITIAL_PROFILE = {
  name: "Priya Shah",
  phone: "+91 98765 43210",
  address: "18B, Palm Grove, Indiranagar, Bengaluru",
  city: "Bengaluru",
  pincode: "560038"
};

export const INITIAL_CONFIG = {
  companyName: "FIX24",
  tagline: "Trusted Home & Appliance Repair Within 24 Hours",
  supportPhone: "+91 98765 43210",
  whatsappNumber: "+919876543210",
  emergencyHotline: "+91 1800 2424 00",
  bossPin: "2424",
  activeCity: "Bengaluru",
  allCities: ["Bengaluru", "Delhi NCR", "Mumbai", "Pune", "Hyderabad"]
};

export const TIMELINE_STEPS = [
  {
    label: "Booked",
    description: "Your booking request has been confirmed."
  },
  {
    label: "Technician assigned",
    description: "A top-rated specialist has been assigned to your order."
  },
  {
    label: "On the way",
    description: "Technician has left and will arrive at Indyranagar shortly."
  },
  {
    label: "Repair in progress",
    description: "Diagnosis, spare-part fixing & testing in progress."
  },
  {
    label: "Completed",
    description: "Repair finished successfully and 90-day warranty activated."
  }
];

export const REPLACEMENT_PRODUCTS = {
  ac: [
    {
      badge: "₹4,000 Exchange Bonus",
      product: "Voltas 1.5 Ton 5 Star Inverter AC",
      detail: "High-ambient cooling, copper condenser coil, anti-dust filter, PM 2.5 filter.",
      price: "₹34,990",
      delivery: "Delivery in 24 hours",
      warranty: "1 Year Product + 10 Years Compressor Warranty"
    },
    {
      badge: "₹3,500 Exchange Bonus",
      product: "Daikin 1.5 Ton 3 Star Inverter AC",
      detail: "Coanda airflow, PM 2.5 filter, stabilizer-free operation, 3D airflow.",
      price: "₹31,990",
      delivery: "Delivery in 24 hours",
      warranty: "1 Year Product + 10 Years Compressor Warranty"
    }
  ],
  fridge: [
    {
      badge: "₹3,000 Exchange Bonus",
      product: "Samsung 253L 3 Star Inverter Refrigerator",
      detail: "Frost-free double door, digital inverter technology, smart connect inverter.",
      price: "₹24,490",
      delivery: "Delivery in 24 hours",
      warranty: "1 Year Product + 20 Years Compressor Warranty"
    },
    {
      badge: "₹2,500 Exchange Bonus",
      product: "LG 190L 4 Star Direct Cool Refrigerator",
      detail: "Single door, smart inverter compressor, fast ice making, base stand drawer.",
      price: "₹16,990",
      delivery: "Delivery in 24 hours",
      warranty: "1 Year Product + 10 Years Compressor Warranty"
    }
  ],
  washer: [
    {
      badge: "₹3,500 Exchange Bonus",
      product: "LG 7.0 Kg 5 Star Front Load Washing Machine",
      detail: "Direct drive motor, steam wash, 6 motion technology, smart diagnosis.",
      price: "₹28,990",
      delivery: "Delivery in 24 hours",
      warranty: "2 Years Product + 10 Years Motor Warranty"
    },
    {
      badge: "₹2,000 Exchange Bonus",
      product: "Samsung 6.5 Kg Fully Automatic Top Load",
      detail: "Wobble technology, diamond drum, eco tub clean, digital inverter.",
      price: "₹15,490",
      delivery: "Delivery in 24 hours",
      warranty: "2 Years Product + 20 Years Motor Warranty"
    }
  ],
  tv: [
    {
      badge: "₹4,500 Exchange Bonus",
      product: "Samsung 43\" Crystal 4K UHD Smart TV",
      detail: "HDR 10+, PurColor, crystal processor 4K, 3 side bezel-less design.",
      price: "₹29,990",
      delivery: "Delivery in 24 hours",
      warranty: "1 Year Comprehensive + 1 Year Additional Panel Warranty"
    },
    {
      badge: "₹3,000 Exchange Bonus",
      product: "OnePlus 32\" Y Series HD Ready LED Smart Android TV",
      detail: "Dolby Audio, Android TV 11, OnePlus Connect 2.0, bezel-less design.",
      price: "₹12,990",
      delivery: "Delivery in 24 hours",
      warranty: "1 Year Comprehensive Warranty"
    }
  ]
};


