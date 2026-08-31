import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  PackageOpen,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
  Wrench
} from "lucide-react";
import { Button, Chip } from "../components/BaseUI";
import { REPLACEMENT_PRODUCTS } from "../data/mockData";

export function ReplaceItem() {
  const { showToast } = useApp();
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("ac");

  const products = REPLACEMENT_PRODUCTS[selectedCategory] || REPLACEMENT_PRODUCTS.ac || [];

  const handleExchangeBook = (item) => {
    showToast(`Exchange request for ${item.product} received! Tech will inspect old unit.`);
  };

  return (
    <div className="fix24-reveal space-y-6 pb-12">
      {/* Header */}
      <div className="fix24-topbar !mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="fix24-kicker">Exchange & Upgrade</span>
            <Chip tone="sun">Up to ₹6,000 Exchange Bonus</Chip>
          </div>
          <h1 className="fix24-h1 mt-1">Repair not worth it? Replace with Fix24.</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            If your appliance is older than 8–10 years, get guaranteed trade-in scrap value plus free installation on brand new energy-efficient appliances.
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "ac", label: "Air Conditioners" },
          { key: "fridge", label: "Refrigerators" },
          { key: "washer", label: "Washing Machines" },
          { key: "tv", label: "Smart TVs" }
        ].map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat.key
                ? "bg-slate-900 text-amber-400 shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4">
        {products.map((item, idx) => (
          <div
            key={idx}
            className="fix24-card p-6 bg-white border border-slate-200 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {item.badge}
                </span>
                <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                  Free Installation
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mt-1">{item.product}</h3>
              <p className="text-xs text-slate-500">{item.detail}</p>

              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-end">
                <div>
                  <span className="text-xs text-slate-400 block">Offer Price</span>
                  <span className="text-2xl font-black text-slate-900">{item.price}</span>
                </div>
                <div className="text-right text-[11px] text-slate-500">
                  <span className="block text-emerald-600 font-semibold flex items-center gap-1 justify-end">
                    <Truck size={12} /> {item.delivery}
                  </span>
                  <span>{item.warranty}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <Button
                className="fix24-btn-primary flex-1 text-xs font-bold"
                onClick={() => handleExchangeBook(item)}
              >
                Exchange Old & Buy <ArrowRight size={14} />
              </Button>
              <Link
                href={`/book?appliance=${selectedCategory}`}
                className="fix24-btn fix24-btn-outline text-xs font-semibold"
              >
                Try Repair First
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
