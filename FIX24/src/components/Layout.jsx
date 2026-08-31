import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  Wrench,
  Navigation,
  ShieldCheck,
  PackageOpen,
  BadgeCheck,
  CircleDot,
  UserRound,
  ChevronRight,
  X,
  Calculator as CalcIcon,
  Crown,
  Zap,
  MapPin,
  MessageCircle,
  PhoneCall,
  UserPlus
} from "lucide-react";
import { Brand, Button, AdminPinModal, FloatingActionHub, Modal } from "./BaseUI";

export function Layout({ children }) {
  const {
    profile,
    setProfile,
    config,
    setConfig,
    isAdminLoggedIn,
    loginAdmin,
    toast,
    showToast,
    addBooking
  } = useApp();

  const [location, setLocation] = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [draftProfile, setDraftProfile] = useState(profile);
  const [isAdminPinModalOpen, setIsAdminPinModalOpen] = useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [emergencyIssue, setEmergencyIssue] = useState("Water Burst / Electrical MCB Trip");

  const navItems = [
    { href: "/", label: "Overview", icon: LayoutDashboard },
    { href: "/book", label: "Book a repair", icon: Wrench },
    { href: "/calculator", label: "Cost Calculator", icon: CalcIcon, highlight: true },
    { href: "/track", label: "Track repair", icon: Navigation },
    { href: "/warranty", label: "Invoices & warranty", icon: ShieldCheck },
    { href: "/shield", label: "Fix24 Shield AMC", icon: Zap },
    { href: "/replace", label: "Replace an item", icon: PackageOpen },
    { href: "/network", label: "Our network", icon: BadgeCheck },
    { href: "/join-partner", label: "Join as a Pro", icon: UserPlus }
  ];

  const handleSaveProfile = () => {
    setProfile(draftProfile);
    setProfileOpen(false);
    showToast("Profile details updated.");
  };

  const handleAdminClick = (e) => {
    if (!isAdminLoggedIn) {
      e.preventDefault();
      setIsAdminPinModalOpen(true);
    } else {
      setLocation("/admin");
    }
  };

  const handleUnlockAdmin = (pin) => {
    const success = loginAdmin(pin);
    if (success) {
      setLocation("/admin");
    }
    return success;
  };

  const handleQuickEmergencySubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      id: `FX-${Math.floor(1050 + Math.random() * 800)}`,
      appliance: "electrical",
      applianceName: "Emergency 24/7 SOS Fix",
      issue: emergencyIssue,
      slot: "⚡ Emergency SOS (Within 30 Mins)",
      customerName: profile.name || "Emergency Customer",
      phone: profile.phone || "+91 98765 43210",
      address: profile.address || "Indiranagar, Bengaluru",
      status: "Technician assigned",
      technician: "Suresh Kumar",
      technicianInitials: "SK",
      technicianPhone: "+91 98220 77889",
      createdAt: "Just now",
      estimate: "₹399–₹950",
      isEmergency: true,
      paymentStatus: "Pending after diagnosis"
    };

    addBooking(newBooking);
    setIsEmergencyModalOpen(false);
    showToast("🚨 EMERGENCY DISPATCHED! Technician Suresh arriving in ~25 mins.");
    setLocation("/track");
  };

  const initials = (profile.name || "PS")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="fix24-shell">
      {/* Desktop Sidebar */}
      <aside className="fix24-sidebar">
        <Link href="/" className="fix24-brand" data-testid="link-logo">
          <Brand />
        </Link>
        <div className="fix24-sidebar-caption">24/7 Repair Command</div>

        <nav className="fix24-nav" aria-label="Main navigation">
          {navItems.map(({ href, label, icon: Icon, highlight }) => (
            <Link
              key={href}
              href={href}
              className={`fix24-nav-link ${location === href ? "active" : ""}`}
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
              {highlight && (
                <span className="ml-auto text-[9px] bg-amber-400 text-slate-900 font-extrabold px-1.5 py-0.5 rounded">
                  NEW
                </span>
              )}
              {href === "/track" && (
                <CircleDot size={7} fill="currentColor" className="ml-auto text-emerald-500" />
              )}
            </Link>
          ))}

          {/* Boss Portal Link */}
          <div className="pt-3 mt-2 border-t border-slate-100">
            <button
              onClick={handleAdminClick}
              className={`fix24-nav-link w-full text-left font-bold ${
                location === "/admin"
                  ? "active bg-amber-500/10 text-amber-600"
                  : "text-amber-700 bg-amber-50/60 hover:bg-amber-100/70"
              }`}
            >
              <Crown size={17} className="text-amber-500" />
              <span>👑 Boss Admin Portal</span>
              {isAdminLoggedIn && (
                <span className="ml-auto text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded">
                  ACTIVE
                </span>
              )}
            </button>
          </div>
        </nav>

        <div className="fix24-side-bottom">
          <div className="fix24-side-tip">
            <strong>Need Instant Emergency Fix?</strong> Tap below for priority 30-min technician arrival.
          </div>
          <Button
            className="fix24-btn-danger w-full mt-2 text-xs font-bold"
            onClick={() => setIsEmergencyModalOpen(true)}
          >
            <Zap size={14} className="animate-pulse" /> 24/7 SOS Dispatch
          </Button>

          <Button
            className="fix24-btn-mint w-full mt-2 text-xs"
            onClick={() => {
              setDraftProfile(profile);
              setProfileOpen(true);
            }}
            data-testid="button-open-profile"
          >
            <UserRound size={14} /> My Profile
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="fix24-main">
        <div className="fix24-content">
          <header className="fix24-topbar">
            <div className="flex items-center gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="fix24-kicker flex items-center gap-1">
                    <MapPin size={11} className="text-amber-500" /> FIX24 /
                  </span>
                  <select
                    className="text-xs font-bold text-slate-800 bg-transparent border-b border-dashed border-slate-400 cursor-pointer outline-none"
                    value={config.activeCity}
                    onChange={(e) => setConfig({ ...config, activeCity: e.target.value })}
                  >
                    {config.allCities?.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="text-[11px] fix24-muted mt-0.5">
                  Fastest 24-Hour Home & Commercial Service.
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Quick Boss Toggle in Header */}
              <button
                onClick={handleAdminClick}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 hover:bg-amber-200 transition-colors"
                title="Open Boss Admin Portal"
              >
                <Crown size={13} className="text-amber-600" />
                <span>{isAdminLoggedIn ? "Boss Mode: ON" : "Boss Portal"}</span>
              </button>

              <div className="relative">
                <Button
                  className="fix24-btn-outline"
                  onClick={() => {
                    setDraftProfile(profile);
                    setProfileOpen(!profileOpen);
                  }}
                  data-testid="button-profile"
                >
                  <span className="fix24-avatar !w-7 !h-7 !rounded-lg !text-[11px] bg-slate-900 text-amber-400 font-bold">
                    {initials}
                  </span>
                  <span className="hidden sm:inline text-xs font-semibold">{profile.name}</span>
                  <ChevronRight size={14} className={profileOpen ? "rotate-90" : ""} />
                </Button>

                {profileOpen && (
                  <div
                    className="absolute right-0 top-12 z-40 fix24-card p-4 w-72 bg-white shadow-2xl border border-slate-200"
                    data-testid="panel-profile"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <strong className="fix24-h3 text-base">Your details</strong>
                      <button
                        onClick={() => setProfileOpen(false)}
                        className="cursor-pointer text-slate-400 hover:text-slate-700"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <div className="grid gap-2.5 text-xs">
                      <input
                        className="fix24-input"
                        value={draftProfile.name}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, name: e.target.value })
                        }
                        placeholder="Your Name"
                      />
                      <input
                        className="fix24-input font-mono"
                        value={draftProfile.phone}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, phone: e.target.value })
                        }
                        placeholder="Phone Number"
                      />
                      <input
                        className="fix24-input"
                        value={draftProfile.address}
                        onChange={(e) =>
                          setDraftProfile({ ...draftProfile, address: e.target.value })
                        }
                        placeholder="Service Address"
                      />
                      <Button className="fix24-btn-primary w-full text-xs" onClick={handleSaveProfile}>
                        Save details
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fix24-mobile-nav" aria-label="Mobile navigation">
        <Link href="/" className={location === "/" ? "active" : ""}>
          <LayoutDashboard size={18} />
          <span>Home</span>
        </Link>
        <Link href="/book" className={location === "/book" ? "active" : ""}>
          <Wrench size={18} />
          <span>Book</span>
        </Link>
        <Link href="/calculator" className={location === "/calculator" ? "active" : ""}>
          <CalcIcon size={18} />
          <span>Calculate</span>
        </Link>
        <Link href="/track" className={location === "/track" ? "active" : ""}>
          <Navigation size={18} />
          <span>Track</span>
        </Link>
        <button
          onClick={handleAdminClick}
          className={`flex flex-col items-center justify-center ${
            location === "/admin" ? "text-amber-500 font-bold" : "text-slate-500"
          }`}
        >
          <Crown size={18} />
          <span className="text-[10px]">Boss</span>
        </button>
      </nav>

      {/* Floating Action Hub (WhatsApp + SOS Call) */}
      <FloatingActionHub
        onOpenSos={() => setIsEmergencyModalOpen(true)}
        phone={config.whatsappNumber}
      />

      {/* Admin PIN Unlock Modal */}
      <AdminPinModal
        isOpen={isAdminPinModalOpen}
        onClose={() => setIsAdminPinModalOpen(false)}
        onUnlock={handleUnlockAdmin}
      />

      {/* 24/7 Priority Emergency SOS Modal */}
      <Modal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        title="🚨 24/7 Priority Emergency SOS Dispatch"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleQuickEmergencySubmit} className="space-y-4 text-xs">
          <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-900 space-y-1">
            <strong className="text-sm font-bold flex items-center gap-1">
              <Zap size={16} className="text-rose-600" /> Rapid 30-Min Arrival Guarantee
            </strong>
            <p className="text-[11px] leading-relaxed">
              Nearest active master technician will be immediately dispatched to your address.
            </p>
          </div>

          <div className="space-y-3">
            <div className="fix24-field">
              <label className="text-xs font-semibold text-slate-700">What is the Emergency?</label>
              <select
                className="fix24-input text-xs"
                value={emergencyIssue}
                onChange={(e) => setEmergencyIssue(e.target.value)}
              >
                <option value="Complete House Blackout / MCB Trip">Complete House Blackout / MCB Trip</option>
                <option value="Severe Water Pipe Burst / Flooding">Severe Water Pipe Burst / Flooding</option>
                <option value="AC Gas Leak / Sparking Unit">AC Gas Leak / Sparking Unit</option>
                <option value="Refrigerator Stopped / Food Spoiling">Refrigerator Stopped / Food Spoiling</option>
                <option value="Geyser Electric Shock / Boiling Steam">Geyser Electric Shock / Boiling Steam</option>
              </select>
            </div>

            <div className="fix24-field">
              <label className="text-xs font-semibold text-slate-700">Emergency Contact Number</label>
              <input
                required
                className="fix24-input font-mono text-xs"
                defaultValue={profile.phone}
              />
            </div>

            <div className="fix24-field">
              <label className="text-xs font-semibold text-slate-700">Your Address</label>
              <input
                required
                className="fix24-input text-xs"
                defaultValue={profile.address}
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              className="fix24-btn-outline flex-1"
              onClick={() => setIsEmergencyModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="fix24-btn-danger flex-1 font-bold">
              Dispatch Pro Now <Zap size={14} />
            </Button>
          </div>
        </form>
      </Modal>

      {/* Global Toast Message */}
      {toast && (
        <div className="fix24-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
