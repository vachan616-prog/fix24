import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { DEFAULT_AMC_PLANS } from "../data/mockData";
import { useApp } from "../context/AppContext";
import {
  ShieldCheck,
  Zap,
  Check,
  Star,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Clock,
  PhoneCall
} from "lucide-react";
import { Button, Chip, Modal } from "../components/BaseUI";

export function Shield() {
  const { showToast } = useApp();
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleSubscribe = (plan) => {
    if (plan.id === "basic") {
      showToast("You are already on the Free Pay-as-you-go Plan.");
    } else {
      setSelectedPlan(plan);
    }
  };

  const handleConfirmSubscription = () => {
    showToast(`🎉 Congratulations! You have subscribed to ${selectedPlan.name}.`);
    setSelectedPlan(null);
  };

  return (
    <div className="fix24-reveal space-y-8 pb-12">
      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pt-2">
        <Chip tone="sun">Fix24 Home Care AMC</Chip>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
          Never Pay for Diagnostic or AC Service Again
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          One single membership covers all your home appliances with free routine maintenance, priority 30-min emergency response, and extended warranty.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {DEFAULT_AMC_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`fix24-card p-6 flex flex-col justify-between transition-all relative ${
              plan.recommended
                ? "bg-slate-900 text-white shadow-2xl scale-105 border-2 border-amber-400 z-10"
                : "bg-white text-slate-900 border border-slate-200"
            }`}
          >
            {plan.recommended && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-[11px] font-extrabold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                ⭐ Most Popular Choice
              </div>
            )}

            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{plan.name}</h3>
                  <span
                    className={`text-xs ${
                      plan.recommended ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>
              </div>

              <div className="mt-4 mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black tracking-tight">{plan.price}</span>
                  <span
                    className={`text-xs ${
                      plan.recommended ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    /{plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 text-xs">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check
                      size={15}
                      className={
                        plan.recommended ? "text-amber-400 shrink-0" : "text-emerald-600 shrink-0"
                      }
                    />
                    <span className={plan.recommended ? "text-slate-200" : "text-slate-700"}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              className={`w-full mt-8 font-bold !py-2.5 ${
                plan.recommended ? "fix24-btn-sun" : "fix24-btn-outline"
              }`}
              onClick={() => handleSubscribe(plan)}
            >
              {plan.cta} <ArrowRight size={15} />
            </Button>
          </div>
        ))}
      </div>

      {/* Savings Breakdown */}
      <div className="fix24-card p-6 bg-amber-50/60 border border-amber-200 max-w-4xl mx-auto">
        <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Sparkles size={18} className="text-amber-600" /> Average Indian Household Savings
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-500 block">2x AC Foam Services</span>
            <strong className="text-slate-800 text-sm">₹1,598 value</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Unlimited Inspections</span>
            <strong className="text-slate-800 text-sm">₹800+ value</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Parts Discount (20%)</span>
            <strong className="text-slate-800 text-sm">₹1,200+ value</strong>
          </div>
          <div>
            <span className="text-emerald-700 font-bold block">Total Annual Savings</span>
            <strong className="text-emerald-700 text-sm font-black">₹3,500+ / year</strong>
          </div>
        </div>
      </div>

      {/* Subscription Modal */}
      <Modal
        isOpen={!!selectedPlan}
        onClose={() => setSelectedPlan(null)}
        title={`Activate ${selectedPlan?.name}`}
      >
        <div className="space-y-4 text-xs">
          <p className="text-slate-600">
            You are subscribing to <b>{selectedPlan?.name}</b> at <b>{selectedPlan?.price}</b> {selectedPlan?.period}.
          </p>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
            <strong className="text-slate-800 block text-sm">Member Benefits:</strong>
            <ul className="space-y-1 text-slate-600">
              <li>• Instant VIP priority on all emergency repair calls</li>
              <li>• 180-day guarantee on every spare part replaced</li>
              <li>• Zero visiting / diagnosis charges for 1 full year</li>
            </ul>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800">
            <span className="font-bold">💳 Payment Mode:</span> Pay online via UPI or Cash after first service.
          </div>

          <div className="flex gap-2 pt-2">
            <Button className="fix24-btn-outline flex-1" onClick={() => setSelectedPlan(null)}>
              Cancel
            </Button>
            <Button className="fix24-btn-primary flex-1" onClick={handleConfirmSubscription}>
              Confirm & Activate Plan <Check size={15} />
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
