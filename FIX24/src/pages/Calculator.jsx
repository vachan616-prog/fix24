import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  Calculator as CalcIcon,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  Info,
  Clock,
  Wrench
} from "lucide-react";
import { Button, Chip } from "../components/BaseUI";

export function Calculator() {
  const { services } = useApp();
  const [, setLocation] = useLocation();

  const serviceKeys = Object.keys(services);
  const [selectedServiceId, setSelectedServiceId] = useState(serviceKeys[0] || "ac");
  const [selectedIssueIdx, setSelectedIssueIdx] = useState(0);
  const [includeDeepClean, setIncludeDeepClean] = useState(false);
  const [includeExtendedWarranty, setIncludeExtendedWarranty] = useState(true);

  const activeService = services[selectedServiceId] || services[serviceKeys[0]];
  const activeIssue = activeService?.issues?.[selectedIssueIdx] || activeService?.issues?.[0];

  // Price Calculation Logic
  const parsePriceMin = (str) => {
    if (!str) return 499;
    const match = str.match(/₹?([0-9,]+)/);
    return match ? Number(match[1].replace(/,/g, "")) : 499;
  };

  const baseLabor = parsePriceMin(activeIssue?.price);
  const inspectionFee = activeService?.inspectionFee || 199;
  const deepCleanAddon = includeDeepClean ? 499 : 0;
  const warrantyAddon = includeExtendedWarranty ? 199 : 0;

  const totalMin = baseLabor + deepCleanAddon + (includeExtendedWarranty ? warrantyAddon : 0);
  const totalMax = Math.round(totalMin * 1.55);

  const handleBookWithEstimate = () => {
    setLocation(`/book?appliance=${selectedServiceId}`);
  };

  return (
    <div className="fix24-reveal space-y-6 pb-12">
      {/* Header */}
      <div className="fix24-topbar !mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="fix24-kicker">Instant Cost Estimator</span>
            <Chip tone="sun">100% Upfront Transparency</Chip>
          </div>
          <h1 className="fix24-h1 mt-1">Live Repair Price Calculator</h1>
          <p className="text-xs text-slate-500 mt-1">
            Calculate exact diagnosis, labor, and parts costs before scheduling a technician.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Appliance & Issue Selection */}
        <div className="lg:col-span-2 space-y-5">
          {/* Step 1: Pick Appliance */}
          <div className="fix24-card p-5 bg-white space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Select Appliance / Service
              </span>
              <span className="text-xs text-emerald-600 font-semibold">
                {Object.keys(services).length} Categories
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {Object.values(services).map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => {
                    setSelectedServiceId(srv.id);
                    setSelectedIssueIdx(0);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedServiceId === srv.id
                      ? "border-amber-500 bg-amber-50/50 shadow-sm"
                      : "border-slate-200 bg-slate-50/50 hover:bg-slate-100"
                  }`}
                >
                  <div className="font-bold text-xs text-slate-900 line-clamp-1">{srv.name}</div>
                  <div className="text-[11px] text-amber-600 font-semibold mt-0.5">
                    From ₹{srv.minPrice}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Pick Symptom / Issue */}
          {activeService && (
            <div className="fix24-card p-5 bg-white space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                2. What problem are you facing?
              </span>

              <div className="space-y-2">
                {activeService.issues?.map((iss, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedIssueIdx(idx)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      selectedIssueIdx === idx
                        ? "border-amber-500 bg-amber-50/60 font-semibold text-slate-900"
                        : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center border text-xs ${
                          selectedIssueIdx === idx
                            ? "border-amber-500 bg-amber-500 text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {selectedIssueIdx === idx && <CheckCircle2 size={13} />}
                      </div>
                      <span className="text-xs">{iss.name}</span>
                    </div>
                    <span className="text-xs font-bold text-amber-600">{iss.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Optional Add-ons */}
          <div className="fix24-card p-5 bg-white space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              3. Recommended Value Add-Ons
            </span>

            <div className="grid sm:grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  includeDeepClean ? "border-emerald-500 bg-emerald-50/40" : "border-slate-200"
                }`}
              >
                <input
                  type="checkbox"
                  className="mt-1 accent-emerald-600 rounded"
                  checked={includeDeepClean}
                  onChange={(e) => setIncludeDeepClean(e.target.checked)}
                />
                <div>
                  <strong className="text-xs text-slate-900 block">
                    Deep Power Foam Cleaning (+₹499)
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Kills 99.9% germs, removes deep sludge & restores optimal performance.
                  </span>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                  includeExtendedWarranty ? "border-emerald-500 bg-emerald-50/40" : "border-slate-200"
                }`}
              >
                <input
                  type="checkbox"
                  className="mt-1 accent-emerald-600 rounded"
                  checked={includeExtendedWarranty}
                  onChange={(e) => setIncludeExtendedWarranty(e.target.checked)}
                />
                <div>
                  <strong className="text-xs text-slate-900 block">
                    180-Day Extended Shield (+₹199)
                  </strong>
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    Double the standard 90-day warranty with zero repeat visit fees.
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Live Calculation Summary Card */}
        <div className="space-y-4">
          <div className="fix24-card p-6 bg-slate-900 text-white shadow-xl space-y-5 border border-slate-800">
            <div>
              <Chip tone="sun">Estimated Total</Chip>
              <div className="text-3xl font-black text-amber-400 mt-2">
                ₹{totalMin} – ₹{totalMax}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                *Final cost depends on parts required after physical diagnosis.
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Selected Service</span>
                <strong className="text-white">{activeService?.name}</strong>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Symptom / Issue</span>
                <strong className="text-white text-right max-w-[150px] truncate">
                  {activeIssue?.name}
                </strong>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Labor & Diagnosis</span>
                <strong className="text-amber-400">₹{baseLabor}</strong>
              </div>
              {includeDeepClean && (
                <div className="flex justify-between text-slate-300">
                  <span>Deep Power Foam Wash</span>
                  <strong className="text-emerald-400">+₹499</strong>
                </div>
              )}
              {includeExtendedWarranty && (
                <div className="flex justify-between text-slate-300">
                  <span>180-Day Warranty Cover</span>
                  <strong className="text-emerald-400">+₹199</strong>
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-800/80 rounded-xl text-[11px] text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <ShieldCheck size={14} /> 0% Payment Today
              </div>
              <p>You only pay the technician after the repair is completed & verified.</p>
            </div>

            <Button
              className="fix24-btn-sun w-full !py-3 text-sm font-bold shadow-lg"
              onClick={handleBookWithEstimate}
            >
              Book with this Estimate <ArrowRight size={16} />
            </Button>
          </div>

          {/* Guarantee Badge */}
          <div className="fix24-card p-4 bg-white border border-slate-200 text-xs space-y-2">
            <strong className="text-slate-800 flex items-center gap-1.5 font-bold">
              <Clock size={14} className="text-amber-500" /> FIX24 Pricing Promise
            </strong>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              If our technician cannot diagnose or quote transparently, your inspection visit is 100% free under the Fix24 Satisfaction Shield.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
