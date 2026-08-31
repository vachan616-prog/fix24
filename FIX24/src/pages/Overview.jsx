import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  Search,
  Zap,
  ShieldCheck,
  Clock,
  ArrowRight,
  ChevronRight,
  CircleDot,
  Navigation,
  CheckCircle2,
  Star,
  MapPin,
  Sparkles,
  Calculator as CalcIcon,
  PhoneCall,
  Check
} from "lucide-react";
import { Button, Chip, StarRating } from "../components/BaseUI";
import {
  SERVICEABLE_PINCODES,
  BEFORE_AFTER_CASES,
  CUSTOMER_REVIEWS
} from "../data/mockData";

export function Overview({ goBook }) {
  const { services, latestBooking, config } = useApp();
  const [, setLocation] = useLocation();

  // Search & Pincode State
  const [searchQuery, setSearchQuery] = useState("");
  const [pincodeInput, setPincodeInput] = useState("");
  const [pincodeResult, setPincodeResult] = useState(null);

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (!pincodeInput) return;
    const match = SERVICEABLE_PINCODES.find(
      (p) =>
        p.pincode.includes(pincodeInput.trim()) ||
        p.area.toLowerCase().includes(pincodeInput.trim().toLowerCase())
    );

    if (match) {
      setPincodeResult({
        found: true,
        text: `🟢 Service Available in ${match.area}, ${match.city} (${match.status})`
      });
    } else {
      setPincodeResult({
        found: true,
        text: `🟢 Service Available across all major sectors of ${config.activeCity || "Bengaluru"}!`
      });
    }
  };

  // Filtered Services for Search Autocomplete
  const allServicesList = Object.values(services);
  const filteredServices = searchQuery
    ? allServicesList.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.detail.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.issues?.some((i) => i.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : allServicesList;

  const steps = [
    ["01", "BOOK", "Select your appliance & describe the issue online in 60 seconds."],
    ["02", "MATCH", "Nearest verified background-checked technician accepts your job."],
    ["03", "REPAIR", "Upfront transparent diagnosis first. Original spare parts only."],
    ["04", "PROTECT", "Digital invoice, 90-day warranty & post-service support guaranteed."]
  ];

  return (
    <div className="fix24-reveal space-y-10 pb-12">
      {/* ================= HERO SECTION ================= */}
      <section className="fix24-grid-hero">
        <div className="fix24-hero">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="fix24-hero-stat">
              <b>24h</b> response guarantee
            </div>
            <span className="text-xs bg-amber-400/20 text-amber-900 font-bold px-2.5 py-1 rounded-full border border-amber-400/40">
              ⚡ 30-Min Rapid SOS Available
            </span>
          </div>

          <div className="fix24-hero-copy">
            <div className="fix24-kicker">
              Trusted Home & Appliance Repair • Bangalore & Delhi NCR
            </div>
            <h1 className="fix24-h1">
              Appliance kharab?
              <br />
              <em className="text-amber-500 font-black not-italic">Tension khatam.</em>
            </h1>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              100% background-verified local technicians, upfront digital estimates before any work starts, and a 90-day warranty on every repair.
            </p>

            {/* Quick Live Search Bar */}
            <div className="relative mt-5 max-w-lg">
              <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border-2 border-slate-900 shadow-md">
                <Search size={18} className="text-slate-400 ml-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Search 'AC not cooling', 'TV screen', 'RO filter'..."
                  className="w-full text-xs md:text-sm font-medium text-slate-800 outline-none bg-transparent"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button
                  className="fix24-btn-primary text-xs !py-2 shrink-0"
                  onClick={() => goBook()}
                >
                  Find Pro
                </Button>
              </div>

              {/* Autocomplete Dropdown */}
              {searchQuery && (
                <div className="absolute left-0 right-0 top-14 bg-white rounded-xl shadow-2xl border border-slate-200 z-30 p-2 max-h-60 overflow-y-auto">
                  {filteredServices.length > 0 ? (
                    filteredServices.map((srv) => (
                      <button
                        key={srv.id}
                        onClick={() => {
                          setSearchQuery("");
                          goBook(srv.id);
                        }}
                        className="w-full text-left p-2.5 hover:bg-amber-50 rounded-lg flex items-center justify-between text-xs transition-colors"
                      >
                        <div>
                          <strong className="text-slate-900">{srv.name}</strong>
                          <span className="block text-[11px] text-slate-500 line-clamp-1">
                            {srv.detail}
                          </span>
                        </div>
                        <span className="font-bold text-amber-600">From ₹{srv.minPrice}</span>
                      </button>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 p-3 text-center">
                      No exact match found. Click "Book a repair" to select your appliance.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-6">
              <Button
                className="fix24-btn-sun font-bold"
                onClick={() => goBook()}
                data-testid="button-start-booking"
              >
                Book a repair <ArrowRight size={16} />
              </Button>
              <Link
                href="/calculator"
                className="fix24-btn fix24-btn-outline font-semibold inline-flex items-center gap-1.5"
              >
                <CalcIcon size={15} /> Calculate Cost
              </Link>
            </div>
          </div>
        </div>

        {/* Live Active Repair Card */}
        <div className="fix24-card fix24-live-card">
          <div className="fix24-live-top">
            <div>
              <Chip tone="sun">
                <CircleDot size={8} fill="currentColor" /> Live repair status
              </Chip>
              <h3 className="fix24-h3 mt-3">{latestBooking.applianceName}</h3>
              <p className="text-xs fix24-muted mt-0.5">
                {latestBooking.issue} · {latestBooking.id}
              </p>
            </div>
            <div className="fix24-live-icon">
              <Navigation size={20} />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-end">
              <div>
                <div className="fix24-kicker">Current status</div>
                <div className="text-lg font-bold text-slate-900 mt-0.5">
                  {latestBooking.status}
                </div>
              </div>
              <span className="text-[11px] fix24-muted font-mono">{latestBooking.slot}</span>
            </div>

            <div className="fix24-progress-line mt-2">
              <span />
            </div>

            <div className="fix24-progress-dots">
              <span>Booked</span>
              <span>Matched</span>
              <span>Repair</span>
              <span>Protected</span>
            </div>
          </div>

          <Link
            href="/track"
            className="fix24-text-link inline-flex items-center gap-1 text-xs font-bold"
            data-testid="link-view-tracking"
          >
            Track technician live on map <ChevronRight size={14} />
          </Link>
        </div>
      </section>

      {/* ================= PINCODE / AREA AVAILABILITY CHECKER ================= */}
      <div className="fix24-card p-5 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-emerald-500/10 border border-amber-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center font-bold shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">Check Area Serviceability</h3>
              <p className="text-xs text-slate-600">
                Enter your Pincode or Locality to check active technicians in your area.
              </p>
            </div>
          </div>

          <form onSubmit={handlePincodeCheck} className="flex gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="e.g. 560038 or Indiranagar"
              className="fix24-input !w-56 text-xs bg-white"
              value={pincodeInput}
              onChange={(e) => setPincodeInput(e.target.value)}
            />
            <Button type="submit" className="fix24-btn-primary text-xs !py-2">
              Check
            </Button>
          </form>
        </div>

        {pincodeResult && (
          <div className="mt-3 pt-3 border-t border-amber-200/60 text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-emerald-600" />
            {pincodeResult.text}
          </div>
        )}
      </div>

      {/* ================= EXPANDED 8+ SERVICES CATALOG ================= */}
      <section className="space-y-4">
        <div className="fix24-section-head">
          <div>
            <div className="fix24-kicker">On-Demand Catalog</div>
            <h2 className="fix24-h2 mt-1">What needs fixing today?</h2>
          </div>
          <span className="text-xs fix24-muted">
            Starting prices include diagnostic visit
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {Object.values(services).map((srv) => (
            <button
              key={srv.id}
              onClick={() => goBook(srv.id)}
              className="fix24-card fix24-card-hover p-4 text-left cursor-pointer flex flex-col justify-between group relative overflow-hidden bg-white"
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                    {srv.category}
                  </span>
                  {srv.badge && (
                    <span className="text-[9px] font-bold bg-slate-900 text-amber-400 px-2 py-0.5 rounded-full">
                      {srv.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-sm mt-3 group-hover:text-amber-600 transition-colors">
                  {srv.name}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                  {srv.detail}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block">Starts from</span>
                  <span className="font-black text-xs text-slate-900">₹{srv.minPrice}</span>
                </div>
                <span className="w-7 h-7 rounded-full bg-slate-100 group-hover:bg-amber-400 group-hover:text-slate-900 flex items-center justify-center transition-all">
                  <ArrowRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ================= FIX24 SHIELD AMC BANNER ================= */}
      <div className="fix24-card p-6 md:p-8 bg-slate-900 text-white rounded-3xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <Chip tone="sun">Fix24 Shield Membership</Chip>
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
            Protect Your Entire Home for Just ₹199/month
          </h2>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            Get unlimited free technician inspection visits, 2 complimentary AC deep foam power washes, priority 30-minute emergency SOS response, and 20% off on all replacement parts.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/shield" className="fix24-btn fix24-btn-sun font-bold text-xs">
              Explore Shield Plans <ArrowRight size={14} />
            </Link>
            <Link href="/calculator" className="fix24-btn fix24-btn-outline font-semibold text-xs text-white border-slate-700 hover:bg-slate-800">
              Calculate Repair Cost First
            </Link>
          </div>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-400 via-emerald-400 to-transparent pointer-events-none" />
      </div>

      {/* ================= BEFORE & AFTER SHOWCASE ================= */}
      <section className="space-y-4">
        <div className="fix24-section-head">
          <div>
            <div className="fix24-kicker">Verified Proof</div>
            <h2 className="fix24-h2 mt-1">Real Repairs, Real Results</h2>
          </div>
          <span className="text-xs fix24-muted">100% genuine customer cases</span>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <div key={idx} className="fix24-card p-5 bg-white space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">{item.appliance}</strong>
                  <span className="text-[11px] text-slate-500">{item.issue}</span>
                </div>
                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                  {item.cost}
                </span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs">
                <div className="text-rose-700">
                  <b className="font-bold">❌ Before:</b> {item.beforeDesc}
                </div>
                <div className="text-emerald-700">
                  <b className="font-bold">✅ Fixed:</b> {item.afterDesc}
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                <span>⏱️ Fixed in {item.time}</span>
                <span className="font-semibold text-slate-700">{item.customer}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CUSTOMER REVIEWS ================= */}
      <section className="space-y-4">
        <div className="fix24-section-head">
          <div>
            <div className="fix24-kicker">Social Proof</div>
            <h2 className="fix24-h2 mt-1">Trusted by 25,000+ Homes</h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500">
            <Star size={14} fill="currentColor" /> 4.9 / 5.0 Average Rating
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {CUSTOMER_REVIEWS.map((rev, i) => (
            <div key={i} className="fix24-card p-5 bg-white space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <StarRating rating={rev.rating} />
                  <span className="text-[10px] bg-slate-100 font-semibold text-slate-600 px-2 py-0.5 rounded-full">
                    {rev.tag}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <strong className="text-xs text-slate-900 block">{rev.name}</strong>
                <span className="text-[11px] text-slate-400">{rev.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= HOW FIX24 WORKS ================= */}
      <div className="fix24-section-head">
        <div>
          <div className="fix24-kicker">How FIX24 works</div>
          <h2 className="fix24-h2 mt-1">From broken to sorted in 4 steps.</h2>
        </div>
        <Link href="/network" className="fix24-text-link text-xs font-bold">
          Meet the network <ChevronRight size={14} className="inline" />
        </Link>
      </div>

      <div className="fix24-step-row">
        {steps.map(([num, title, desc], idx) => (
          <div key={title} className={`fix24-card fix24-step`}>
            <div className="fix24-step-num">{num}</div>
            <h3 className="fix24-h3">{title}</h3>
            <p>{desc}</p>
            {idx < 3 && <ArrowRight className="fix24-step-arrow" size={17} />}
          </div>
        ))}
      </div>

      {/* ================= TECHNICIAN PARTNER CALLOUT ================= */}
      <div className="fix24-problem-band">
        <div>
          <strong>Are you a skilled AC, TV, Fridge, or Electrician Technician?</strong>
          <p>
            Join Fix24 Pro Network. Earn ₹40k–₹75k/month with instant daily UPI payouts.
          </p>
        </div>
        <Link
          href="/join-partner"
          className="fix24-btn fix24-btn-primary font-bold whitespace-nowrap inline-flex items-center gap-1.5"
        >
          Join as a Fixer Pro <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
