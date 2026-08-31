import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  Wrench,
  BadgeCheck,
  TrendingUp,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Check,
  Clock,
  ArrowRight
} from "lucide-react";
import { Button, Chip } from "../components/BaseUI";

export function JoinPartner() {
  const { services, addPartnerApplication, showToast } = useApp();
  const [, setLocation] = useLocation();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "Bengaluru",
    experience: "5+ years",
    skills: ["ac", "electrical"],
    toolsAvailable: true,
    aadhaarNumber: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleToggleSkill = (serviceId) => {
    if (form.skills.includes(serviceId)) {
      setForm({ ...form, skills: form.skills.filter((s) => s !== serviceId) });
    } else {
      setForm({ ...form, skills: [...form.skills, serviceId] });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    addPartnerApplication(form);
    setSubmitted(true);
  };

  return (
    <div className="fix24-reveal space-y-8 pb-12 max-w-4xl mx-auto">
      {/* Hero */}
      <div className="text-center space-y-3 pt-2">
        <Chip tone="sun">Fix24 Pro Network</Chip>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          Earn ₹40,000 to ₹75,000/month as a Verified Fixer
        </h1>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          Get high-paying appliance repair jobs in your neighborhood. Flexible hours, instant payouts, and zero registration fees.
        </p>
      </div>

      {/* Perks Grid */}
      <div className="grid sm:grid-cols-3 gap-4 text-xs">
        <div className="fix24-card p-4 bg-white border border-slate-200 space-y-1.5">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            ⚡
          </div>
          <strong className="text-slate-900 block text-sm">Instant Daily Payouts</strong>
          <p className="text-slate-500">
            Keep 80% commission on every job with money transferred straight to your UPI.
          </p>
        </div>

        <div className="fix24-card p-4 bg-white border border-slate-200 space-y-1.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            🛡️
          </div>
          <strong className="text-slate-900 block text-sm">Free Insurance & Parts Support</strong>
          <p className="text-slate-500">
            Fix24 supplies genuine OEM spare parts directly to your job location.
          </p>
        </div>

        <div className="fix24-card p-4 bg-white border border-slate-200 space-y-1.5">
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            📍
          </div>
          <strong className="text-slate-900 block text-sm">Jobs in Your Pincode</strong>
          <p className="text-slate-500">
            No long travel. Get dispatched to customers within a 5 km radius of your home.
          </p>
        </div>
      </div>

      {/* Application Form */}
      <div className="fix24-card p-6 md:p-8 bg-white border border-slate-200 shadow-sm">
        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Application Submitted!</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Our City Operations team will review your application and contact you on{" "}
              <b>{form.phone}</b> within 2 hours for onboarding and ID verification.
            </p>
            <div className="pt-4">
              <Link href="/" className="fix24-btn fix24-btn-primary">
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <span className="fix24-kicker">Step 1 of 1</span>
              <h2 className="text-lg font-bold text-slate-900 mt-1">Technician Registration Form</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  required
                  placeholder="e.g. Ramesh Kumar"
                  className="fix24-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">WhatsApp / Mobile Number</label>
                <input
                  required
                  placeholder="+91 98765 43210"
                  className="fix24-input font-mono"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">City / Operational Area</label>
                <select
                  className="fix24-input text-xs"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                >
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Pune">Pune</option>
                  <option value="Hyderabad">Hyderabad</option>
                </select>
              </div>

              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">Total Work Experience</label>
                <select
                  className="fix24-input text-xs"
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                >
                  <option value="1-3 years">1-3 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="5-10 years">5-10 years</option>
                  <option value="10+ years">10+ years</option>
                </select>
              </div>
            </div>

            {/* Skills checklist */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 block">
                Select Your Specialized Skills (Appliances You Can Repair)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.values(services).map((srv) => {
                  const isChecked = form.skills.includes(srv.id);
                  return (
                    <button
                      type="button"
                      key={srv.id}
                      onClick={() => handleToggleSkill(srv.id)}
                      className={`p-2.5 rounded-xl border text-xs text-left flex items-center justify-between transition-all ${
                        isChecked
                          ? "border-amber-500 bg-amber-50/70 font-semibold text-slate-900"
                          : "border-slate-200 bg-slate-50 text-slate-600"
                      }`}
                    >
                      <span>{srv.name}</span>
                      {isChecked && <Check size={14} className="text-amber-600" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
              <ShieldCheck size={18} className="text-emerald-600 shrink-0" />
              <span>
                By submitting, you agree to background check & onboarding terms as a Fix24 verified technician partner.
              </span>
            </div>

            <Button type="submit" className="fix24-btn-primary w-full !py-3 font-bold">
              Submit Partner Application <ArrowRight size={16} />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
