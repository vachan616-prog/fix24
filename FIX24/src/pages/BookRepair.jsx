import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleHelp,
  CalendarDays,
  Clock3,
  BadgeCheck,
  FileText,
  ShieldCheck,
  Zap,
  MessageCircle,
  Phone
} from "lucide-react";
import { Button, Chip } from "../components/BaseUI";

export function BookRepair({ initialAppliance }) {
  const { services, profile, config, addBooking, showToast } = useApp();
  const [, setLocation] = useLocation();

  const serviceKeys = Object.keys(services);
  const defaultAppliance = initialAppliance && services[initialAppliance] ? initialAppliance : serviceKeys[0] || "ac";

  const [step, setStep] = useState(1);
  const [selectedAppliance, setSelectedAppliance] = useState(defaultAppliance);
  const [selectedIssue, setSelectedIssue] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("Today, 4:00–6:00 PM");
  const [isEmergency, setIsEmergency] = useState(false);
  const [visitAddress, setVisitAddress] = useState(profile.address || "18B, Palm Grove, Indiranagar");
  const [customerName, setCustomerName] = useState(profile.name || "Customer");
  const [customerPhone, setCustomerPhone] = useState(profile.phone || "+91 98765 43210");

  const currentService = services[selectedAppliance] || services[serviceKeys[0]];
  const issuesList = currentService?.issues || [];

  useEffect(() => {
    if (initialAppliance && services[initialAppliance]) {
      setSelectedAppliance(initialAppliance);
    }
  }, [initialAppliance, services]);

  useEffect(() => {
    if (issuesList.length > 0 && (!selectedIssue || !issuesList.some((i) => i.name === selectedIssue))) {
      setSelectedIssue(issuesList[0].name);
    }
  }, [selectedAppliance, issuesList]);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirm = (sendWhatsapp = false) => {
    const bookingId = `FX-${Math.floor(1050 + Math.random() * 800)}`;
    const matchedIssue = issuesList.find((i) => i.name === selectedIssue);

    const newBooking = {
      id: bookingId,
      appliance: selectedAppliance,
      applianceName: currentService.name,
      issue: selectedIssue,
      slot: isEmergency ? "Emergency SOS (Within 30 mins)" : selectedSlot,
      customerName: customerName,
      phone: customerPhone,
      address: visitAddress,
      status: "Confirmed",
      technician: "Finding your best match",
      technicianInitials: "FX",
      technicianPhone: "+91 98450 11223",
      createdAt: "Just now",
      estimate: matchedIssue?.price || `₹${currentService.minPrice}–₹${currentService.maxPrice}`,
      isEmergency: isEmergency,
      paymentStatus: "Pending after diagnosis"
    };

    addBooking(newBooking);

    if (sendWhatsapp) {
      const waMsg = encodeURIComponent(
        `*NEW FIX24 BOOKING #${bookingId}*\n` +
        `👤 Name: ${customerName}\n` +
        `📞 Phone: ${customerPhone}\n` +
        `🛠️ Appliance: ${currentService.name}\n` +
        `⚠️ Issue: ${selectedIssue}\n` +
        `⏱️ Slot: ${newBooking.slot}\n` +
        `📍 Address: ${visitAddress}\n` +
        `💰 Est. Price: ${newBooking.estimate}`
      );
      const waNumber = config.whatsappNumber?.replace(/[^0-9]/g, "") || "919876543210";
      window.open(`https://wa.me/${waNumber}?text=${waMsg}`, "_blank");
    }

    showToast(`Booking ${bookingId} confirmed! Dispatching technician.`);
    setLocation("/track");
  };

  return (
    <div className="fix24-reveal pb-12">
      <div className="fix24-topbar !mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="fix24-kicker">Instant Request</span>
            <Chip tone="sun">Step 0{step} of 04</Chip>
          </div>
          <h1 className="fix24-h1 mt-1">Let’s get it sorted.</h1>
        </div>
        <Link href="/" className="fix24-btn fix24-btn-outline text-xs">
          <ArrowLeft size={14} /> Back home
        </Link>
      </div>

      <div className="fix24-book-layout">
        {/* Main Step Panel */}
        <section className="fix24-card fix24-book-panel bg-white p-6">
          {/* Stepper Header */}
          <div className="fix24-stepper mb-6">
            {["Appliance", "Symptom", "Visit & Details", "Confirm"].map((name, idx) => (
              <div
                key={name}
                className={`fix24-stepper-item ${step >= idx + 1 ? "active" : ""}`}
              >
                <span>{step > idx + 1 ? <Check size={13} /> : idx + 1}</span>
                {name}
              </div>
            ))}
          </div>

          {/* STEP 1: APPLIANCE */}
          {step === 1 && (
            <div className="fix24-reveal space-y-4">
              <div>
                <span className="fix24-kicker">Step 01</span>
                <h2 className="fix24-h2 mt-1">What needs repair or service?</h2>
                <p className="fix24-muted text-xs mt-1">
                  Choose from our verified home & appliance categories.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {Object.values(services).map((srv) => {
                  const isSelected = selectedAppliance === srv.id;
                  return (
                    <button
                      key={srv.id}
                      className={`fix24-choice text-left !p-3.5 relative transition-all ${
                        isSelected ? "selected border-amber-500 bg-amber-50/60" : ""
                      }`}
                      onClick={() => setSelectedAppliance(srv.id)}
                    >
                      <strong className="text-xs md:text-sm text-slate-900 block">
                        {srv.name}
                      </strong>
                      <small className="text-[11px] text-slate-500 line-clamp-1 block mt-0.5">
                        {srv.detail}
                      </small>
                      <span className="text-[10px] font-bold text-amber-600 block mt-2">
                        Starts ₹{srv.minPrice}
                      </span>
                      {isSelected && (
                        <Check size={16} className="absolute right-3 top-3 text-amber-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: SYMPTOM / ISSUE */}
          {step === 2 && (
            <div className="fix24-reveal space-y-4">
              <div>
                <span className="fix24-kicker">Step 02 / {currentService.name}</span>
                <h2 className="fix24-h2 mt-1">What’s the symptom?</h2>
                <p className="fix24-muted text-xs mt-1">
                  Select the closest issue. Transparent starting estimates shown upfront.
                </p>
              </div>

              <div className="space-y-2.5">
                {issuesList.map((issue) => {
                  const isSelected = selectedIssue === issue.name;
                  return (
                    <button
                      key={issue.name}
                      className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "border-amber-500 bg-amber-50/70 font-semibold text-slate-900 shadow-sm"
                          : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                      }`}
                      onClick={() => setSelectedIssue(issue.name)}
                    >
                      <div className="flex items-center gap-2.5">
                        <CircleHelp size={18} className="text-amber-500 shrink-0" />
                        <div>
                          <strong className="text-xs md:text-sm block">{issue.name}</strong>
                          <span className="text-[11px] text-slate-400">
                            Est. time: {issue.estHours || "1-2 hrs"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-amber-600">{issue.price}</span>
                        {isSelected && <Check size={16} className="text-amber-600" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: VISIT SLOT & ADDRESS */}
          {step === 3 && (
            <div className="fix24-reveal space-y-4">
              <div>
                <span className="fix24-kicker">Step 03</span>
                <h2 className="fix24-h2 mt-1">Select Visit Slot & Details</h2>
                <p className="fix24-muted text-xs mt-1">
                  0% payment today. You only pay after diagnosis & satisfaction.
                </p>
              </div>

              {/* Emergency SOS Toggle */}
              <div
                onClick={() => setIsEmergency(!isEmergency)}
                className={`p-3.5 rounded-xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                  isEmergency
                    ? "border-rose-500 bg-rose-50/80 text-rose-950"
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Zap
                    size={20}
                    className={isEmergency ? "text-rose-600 animate-pulse fill-rose-600" : "text-slate-400"}
                  />
                  <div>
                    <strong className="text-xs md:text-sm block font-bold">
                      ⚡ Priority Emergency SOS (Arrival within 30 Mins)
                    </strong>
                    <span className="text-[11px] text-slate-500">
                      For urgent water bursts, electrical trips, gas leakage, or fridge shutdown.
                    </span>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border text-xs ${
                    isEmergency ? "bg-rose-600 text-white border-rose-600" : "border-slate-300"
                  }`}
                >
                  {isEmergency && <Check size={14} />}
                </div>
              </div>

              {/* Standard Slots */}
              {!isEmergency && (
                <div className="grid sm:grid-cols-3 gap-2 pt-1">
                  {[
                    "Today, 4:00–6:00 PM",
                    "Tomorrow, 10:00 AM–12:00 PM",
                    "Tomorrow, 2:00–4:00 PM"
                  ].map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-3 rounded-xl border text-xs text-left transition-all ${
                        selectedSlot === slot
                          ? "border-amber-500 bg-amber-50/60 font-bold text-slate-900"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <CalendarDays size={16} className="text-amber-500 mb-1" />
                      <div>{slot}</div>
                    </button>
                  ))}
                </div>
              )}

              {/* Customer Contact Details */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="fix24-field">
                  <label className="text-xs font-semibold text-slate-700">Your Full Name</label>
                  <input
                    required
                    className="fix24-input text-xs"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>

                <div className="fix24-field">
                  <label className="text-xs font-semibold text-slate-700">Mobile / WhatsApp Number</label>
                  <input
                    required
                    className="fix24-input text-xs font-mono"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">Service Visit Address</label>
                <input
                  required
                  className="fix24-input text-xs"
                  value={visitAddress}
                  onChange={(e) => setVisitAddress(e.target.value)}
                  placeholder="Flat No, Society / Landmark, Locality"
                />
              </div>
            </div>
          )}

          {/* STEP 4: CONFIRM & WHATSAPP GENERATOR */}
          {step === 4 && (
            <div className="fix24-confirm fix24-reveal space-y-4">
              <div className="fix24-confirm-mark">
                <Check size={36} />
              </div>
              <div>
                <span className="fix24-kicker">Step 04 / Ready to Dispatch</span>
                <h2 className="fix24-h2 mt-1">Review & Confirm Booking</h2>
                <p className="fix24-muted text-xs max-w-sm mx-auto mt-1">
                  A verified local technician will be dispatched to your location.
                </p>
              </div>

              <div className="fix24-card bg-slate-50 p-4 text-left grid gap-2.5 max-w-md mx-auto border border-slate-200 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Service:</span>
                  <strong className="text-slate-900">{currentService.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Selected Issue:</span>
                  <strong className="text-slate-900 text-right max-w-[200px] truncate">
                    {selectedIssue}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Visit Time:</span>
                  <strong className={isEmergency ? "text-rose-600 font-bold" : "text-slate-900"}>
                    {isEmergency ? "⚡ Within 30 Mins (SOS)" : selectedSlot}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer:</span>
                  <strong className="text-slate-900">{customerName} ({customerPhone})</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Address:</span>
                  <strong className="text-slate-900 text-right max-w-[220px] truncate">
                    {visitAddress}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="fix24-book-footer mt-8 pt-4 border-t border-slate-100 flex justify-between items-center">
            {step > 1 ? (
              <Button className="fix24-btn-outline text-xs" onClick={handleBack}>
                <ArrowLeft size={14} /> Back
              </Button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <Button className="fix24-btn-primary text-xs font-bold" onClick={handleNext}>
                Continue <ArrowRight size={14} />
              </Button>
            ) : (
              <div className="flex flex-wrap gap-2">
                <Button
                  className="fix24-btn-soft text-xs font-bold"
                  onClick={() => handleConfirm(true)}
                  title="Confirm and send instant copy on WhatsApp"
                >
                  <MessageCircle size={14} className="text-emerald-600" /> Book via WhatsApp
                </Button>
                <Button
                  className="fix24-btn-sun text-xs font-bold"
                  onClick={() => handleConfirm(false)}
                >
                  Confirm Booking <Check size={14} />
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Side Info Panel */}
        <aside className="fix24-book-side space-y-6">
          <div>
            <Chip tone="mint">
              <ShieldCheck size={12} /> FIX24 Guarantee
            </Chip>
            <h3 className="fix24-h3 mt-3">
              No surprises.
              <br />
              Just a solid repair.
            </h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Every job begins with complete diagnosis. You approve the final estimate before any paid work starts.
            </p>
          </div>

          <div className="grid gap-3 text-xs">
            <div className="flex gap-2.5">
              <Clock3 size={16} className="text-amber-500 shrink-0" />
              <div>
                <strong className="text-slate-900">30-Min to 24-Hour Dispatch</strong>
                <p className="text-slate-500 text-[11px]">Same-day technician visit in your area.</p>
              </div>
            </div>
            <div className="flex gap-2.5">
              <BadgeCheck size={16} className="text-emerald-600 shrink-0" />
              <div>
                <strong className="text-slate-900">Background Checked Humans</strong>
                <p className="text-slate-500 text-[11px]">100% verified, rated 4.8+ by neighbors.</p>
              </div>
            </div>
            <div className="flex gap-2.5">
              <FileText size={16} className="text-blue-500 shrink-0" />
              <div>
                <strong className="text-slate-900">90-Day Service Warranty</strong>
                <p className="text-slate-500 text-[11px]">Digital invoice with GST & warranty code.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
