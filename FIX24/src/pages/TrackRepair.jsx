import React from "react";
import { useApp } from "../context/AppContext";
import {
  Wrench,
  CircleDot,
  Check,
  RefreshCw,
  CalendarDays,
  Star,
  Phone,
  MessageCircle,
  Sparkles,
  MapPin,
  ShieldCheck,
  Zap,
  Clock
} from "lucide-react";
import { Button, Chip } from "../components/BaseUI";
import { TIMELINE_STEPS } from "../data/mockData";

export function TrackRepair() {
  const { latestBooking, updateBookingStatus, showToast } = useApp();

  const statusIndex =
    latestBooking.status === "Confirmed"
      ? 0
      : latestBooking.status === "Technician assigned"
      ? 1
      : latestBooking.status === "On the way"
      ? 2
      : latestBooking.status === "Repair in progress"
      ? 3
      : 4;

  const handleAdvanceStatus = () => {
    const statuses = [
      "Confirmed",
      "Technician assigned",
      "On the way",
      "Repair in progress",
      "Completed"
    ];
    const nextStatus = statuses[Math.min(statusIndex + 1, 4)];
    if (nextStatus !== latestBooking.status) {
      updateBookingStatus(latestBooking.id, nextStatus);
    } else {
      showToast("This repair order is already marked as completed.");
    }
  };

  const hasTechnician = latestBooking.technician && latestBooking.technician !== "Finding your best match";
  const whatsappUrl = `https://wa.me/${(latestBooking.technicianPhone || "919876543210").replace(/[^0-9]/g, "")}?text=Hi%20${encodeURIComponent(latestBooking.technician || "Fix24")},%20regarding%20my%20repair%20order%20${latestBooking.id}`;

  return (
    <div className="fix24-reveal space-y-6 pb-12">
      <div className="fix24-topbar !mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="fix24-kicker">Live Order Tracker</span>
            <Chip tone={latestBooking.status === "Completed" ? "mint" : "sun"}>
              <CircleDot size={8} fill="currentColor" /> {latestBooking.status}
            </Chip>
          </div>
          <h1 className="fix24-h1 mt-1">You’re in good hands.</h1>
        </div>
      </div>

      <div className="fix24-track-grid">
        {/* Main Tracking Section */}
        <section className="fix24-card fix24-track-main bg-white p-6 space-y-6">
          <div className="fix24-track-header">
            <div>
              <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                Order #{latestBooking.id}
              </span>
              <h2 className="fix24-h2 mt-1.5">{latestBooking.applianceName}</h2>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                {latestBooking.issue} · <b className="text-slate-800">{latestBooking.slot}</b>
              </div>
            </div>
            <div className="fix24-live-icon">
              <Wrench size={20} />
            </div>
          </div>

          {/* Timeline */}
          <div className="fix24-timeline space-y-4">
            {TIMELINE_STEPS.map((step, idx) => (
              <div
                key={step.label}
                className={`fix24-timeline-item ${
                  idx < statusIndex ? "done" : ""
                } ${idx === statusIndex ? "current" : ""}`}
              >
                <div className="fix24-timeline-icon">
                  {idx < statusIndex ? (
                    <Check size={14} />
                  ) : idx === statusIndex ? (
                    <CircleDot size={13} fill="currentColor" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  )}
                </div>
                <div>
                  <strong className="text-xs md:text-sm font-bold text-slate-900">
                    {step.label}
                  </strong>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {idx === 2 && statusIndex >= 2
                      ? `${latestBooking.technician} is heading over · arriving shortly`
                      : step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Demo Status Advance Controls */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
            <Button
              className="fix24-btn-primary text-xs"
              onClick={handleAdvanceStatus}
              data-testid="button-advance-status"
            >
              <RefreshCw size={13} />{" "}
              {latestBooking.status === "Completed"
                ? "Repair Completed"
                : "Simulate Next Status Step"}
            </Button>
            <Button
              className="fix24-btn-outline text-xs"
              onClick={() => showToast("Reminder scheduled! We’ll notify you 30 mins before arrival.")}
            >
              <CalendarDays size={13} /> Reschedule Visit
            </Button>
          </div>
        </section>

        {/* Technician Profile Card */}
        <aside className="fix24-card fix24-tech-card bg-white p-6 space-y-4">
          <div className="fix24-kicker">Assigned Technician</div>
          {hasTechnician ? (
            <>
              <div className="fix24-tech-top">
                <div className="fix24-avatar !w-12 !h-12 text-sm font-bold bg-slate-900 text-amber-400">
                  {latestBooking.technicianInitials || "FX"}
                </div>
                <div>
                  <strong className="text-sm font-bold text-slate-900 block">
                    {latestBooking.technician}
                  </strong>
                  <div className="fix24-rating mt-0.5">
                    <Star size={11} fill="currentColor" className="inline mr-1" />
                    4.9 · 180+ successful repairs
                  </div>
                </div>
              </div>

              <div className="grid gap-2 pt-2">
                <a
                  href={`tel:${latestBooking.technicianPhone || "+919876543210"}`}
                  className="fix24-btn fix24-btn-soft text-xs justify-center font-bold"
                >
                  <Phone size={14} /> Call Technician
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fix24-btn fix24-btn-outline text-xs justify-center font-bold text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                >
                  <MessageCircle size={14} className="text-emerald-600" /> WhatsApp Direct
                </a>
              </div>
            </>
          ) : (
            <div className="fix24-empty !p-4 text-center space-y-2">
              <Sparkles size={24} className="mx-auto text-amber-500" />
              <strong className="block text-xs font-bold text-slate-900">
                Finding Nearest Verified Pro
              </strong>
              <p className="text-[11px] text-slate-500">
                We're dispatching a technician within 5km of your address.
              </p>
            </div>
          )}

          <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
            <div className="fix24-kicker">Service Address</div>
            <div className="flex gap-2 text-slate-700">
              <MapPin size={15} className="text-amber-500 shrink-0 mt-0.5" />
              <span className="text-[11px] font-medium">{latestBooking.address}</span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
            <span>90-Day Free Fix24 Warranty on this repair.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
