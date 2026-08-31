import React, { useState } from "react";
import { Link } from "wouter";
import { useApp } from "../context/AppContext";
import {
  ShieldCheck,
  Star,
  Phone,
  CheckCircle2,
  Users,
  TrendingUp,
  MapPin,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Button, Chip } from "../components/BaseUI";

export function Network() {
  const { technicians, services, config } = useApp();
  const [filterTrade, setFilterTrade] = useState("all");

  const filteredTechs =
    filterTrade === "all"
      ? technicians
      : technicians.filter((t) =>
          Array.isArray(t.specialization)
            ? t.specialization.includes(filterTrade)
            : t.specialization === filterTrade
        );

  return (
    <div className="fix24-reveal space-y-8 pb-12">
      {/* Header */}
      <div className="fix24-topbar !mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="fix24-kicker">Fleet Directory</span>
            <Chip tone="mint">{technicians.length} Verified Pros</Chip>
          </div>
          <h1 className="fix24-h1 mt-1">Our Technician Network</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Every Fix24 technician is background verified, skill certified, and equipped with OEM tools.
          </p>
        </div>

        <Link
          href="/join-partner"
          className="fix24-btn fix24-btn-sun font-bold text-xs inline-flex items-center gap-1.5"
        >
          Join as a Fixer Pro <ArrowRight size={14} />
        </Link>
      </div>

      {/* Filter by Trade */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterTrade("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            filterTrade === "all"
              ? "bg-slate-900 text-white shadow-sm"
              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          All Fleet ({technicians.length})
        </button>
        {Object.values(services).map((srv) => (
          <button
            key={srv.id}
            onClick={() => setFilterTrade(srv.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filterTrade === srv.id
                ? "bg-amber-500 text-slate-950 shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {srv.name}
          </button>
        ))}
      </div>

      {/* Technicians Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTechs.map((tech) => (
          <div
            key={tech.id}
            className="fix24-card p-5 bg-white border border-slate-200 space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="fix24-avatar !w-12 !h-12 text-sm font-bold bg-slate-900 text-amber-400">
                    {tech.avatar || tech.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base flex items-center gap-1">
                      {tech.name}
                      <CheckCircle2 size={14} className="text-emerald-500" />
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">{tech.id}</span>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    tech.status === "Available"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : tech.status === "On a job"
                      ? "bg-amber-50 text-amber-700 border-amber-200"
                      : "bg-slate-100 text-slate-500 border-slate-200"
                  }`}
                >
                  {tech.status}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer Rating:</span>
                  <span className="font-bold text-amber-500 flex items-center gap-1">
                    <Star size={11} fill="currentColor" /> {tech.rating} ({tech.reviewsCount || 120}+ jobs)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Experience:</span>
                  <strong className="text-slate-700">{tech.experience}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Specialization:</span>
                  <span className="font-semibold text-slate-800 capitalize">
                    {Array.isArray(tech.specialization)
                      ? tech.specialization.join(", ")
                      : tech.specialization}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Operating City:</span>
                  <strong className="text-slate-700">{tech.city || config.activeCity}</strong>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <Link
                href={`/book?appliance=${Array.isArray(tech.specialization) ? tech.specialization[0] : "ac"}`}
                className="fix24-btn fix24-btn-outline w-full text-xs justify-center font-bold"
              >
                Request This Pro
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Network Stats & Business Model */}
      <div className="fix24-card p-6 bg-slate-50 border border-slate-200 space-y-4">
        <div>
          <span className="fix24-kicker">Startup Transparency</span>
          <h3 className="font-bold text-slate-900 text-base">How Fix24 Empowers Local Technicians</h3>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
          Unlike traditional aggregators that charge 30-40% commission, Fix24 operates on a fair 15-20% model with guaranteed insurance, OEM parts logistics, and instant daily payouts.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
          <div className="p-3 bg-white rounded-xl border border-slate-200">
            <span className="text-slate-400 block text-[10px]">PRO RETENTION</span>
            <strong className="text-slate-900 text-base font-bold">96.4%</strong>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200">
            <span className="text-slate-400 block text-[10px]">AVG REPAIR TIME</span>
            <strong className="text-slate-900 text-base font-bold">48 Mins</strong>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200">
            <span className="text-slate-400 block text-[10px]">CUSTOMER CSAT</span>
            <strong className="text-amber-500 text-base font-bold">4.9 / 5.0</strong>
          </div>
          <div className="p-3 bg-white rounded-xl border border-slate-200">
            <span className="text-slate-400 block text-[10px]">AVG MONTHLY PRO PAY</span>
            <strong className="text-emerald-600 text-base font-bold">₹58,500</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
