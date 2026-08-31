import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "../context/AppContext";
import {
  ShieldAlert,
  Wrench,
  Users,
  ClipboardList,
  UserCheck,
  Settings,
  Plus,
  Trash2,
  Edit3,
  Check,
  Save,
  RotateCcw,
  LogOut,
  IndianRupee,
  PhoneCall,
  Star,
  Zap,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Clock,
  Sparkles
} from "lucide-react";
import { Button, Chip, Modal } from "../components/BaseUI";

export function Admin() {
  const {
    services,
    technicians,
    bookings,
    partnerApps,
    config,
    isAdminLoggedIn,
    logoutAdmin,
    updateServicePrice,
    updateServiceDetails,
    addService,
    deleteService,
    addTechnician,
    updateTechnician,
    deleteTechnician,
    updateBookingStatus,
    assignTechnicianToBooking,
    approvePartnerApplication,
    setConfig,
    showToast,
    resetAllDataToDefault
  } = useApp();

  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("pricing"); // pricing, technicians, bookings, partners, settings

  // Service Edit State
  const [selectedServiceId, setSelectedServiceId] = useState(Object.keys(services)[0] || "ac");
  const [newIssueName, setNewIssueName] = useState("");
  const [newIssuePrice, setNewIssuePrice] = useState("");
  const [newPartName, setNewPartName] = useState("");
  const [newPartPrice, setNewPartPrice] = useState("");
  const [newPartWarranty, setNewPartWarranty] = useState("6 Months");

  // Add Service Modal
  const [isAddServiceOpen, setIsAddServiceOpen] = useState(false);
  const [newServiceForm, setNewServiceForm] = useState({
    id: "",
    name: "",
    category: "Appliances",
    detail: "",
    minPrice: 399,
    maxPrice: 1999,
    inspectionFee: 149,
    badge: "New Service"
  });

  // Add/Edit Technician Modal
  const [isAddTechOpen, setIsAddTechOpen] = useState(false);
  const [techForm, setTechForm] = useState({
    name: "",
    phone: "+91 ",
    specialization: ["ac"],
    experience: "5 years",
    city: "Bengaluru",
    rating: 4.9,
    badge: "Verified Pro"
  });
  const [editingTechId, setEditingTechId] = useState(null);

  // Settings State
  const [settingsForm, setSettingsForm] = useState({ ...config });

  const activeService = services[selectedServiceId] || services[Object.keys(services)[0]];

  // Quick Stats
  const totalRevenueEst = bookings.length * 1250;
  const activeBookingsCount = bookings.filter((b) => b.status !== "Completed").length;
  const emergencyCount = bookings.filter((b) => b.isEmergency && b.status !== "Completed").length;
  const availableTechs = technicians.filter((t) => t.status === "Available").length;

  const handleSaveServiceBase = (field, value) => {
    updateServiceDetails(selectedServiceId, { [field]: value });
  };

  const handleAddIssue = (e) => {
    e.preventDefault();
    if (!newIssueName || !newIssuePrice) return;
    const currentIssues = activeService.issues || [];
    const updatedIssues = [
      ...currentIssues,
      { name: newIssueName, price: newIssuePrice, estHours: "1 hr" }
    ];
    updateServiceDetails(selectedServiceId, { issues: updatedIssues });
    setNewIssueName("");
    setNewIssuePrice("");
  };

  const handleDeleteIssue = (idx) => {
    const updatedIssues = activeService.issues.filter((_, i) => i !== idx);
    updateServiceDetails(selectedServiceId, { issues: updatedIssues });
  };

  const handleAddPart = (e) => {
    e.preventDefault();
    if (!newPartName || !newPartPrice) return;
    const currentParts = activeService.parts || [];
    const updatedParts = [
      ...currentParts,
      { name: newPartName, price: Number(newPartPrice), warranty: newPartWarranty }
    ];
    updateServiceDetails(selectedServiceId, { parts: updatedParts });
    setNewPartName("");
    setNewPartPrice("");
  };

  const handleDeletePart = (idx) => {
    const updatedParts = activeService.parts.filter((_, i) => i !== idx);
    updateServiceDetails(selectedServiceId, { parts: updatedParts });
  };

  const handleCreateService = (e) => {
    e.preventDefault();
    if (!newServiceForm.name) return;
    const generatedId = newServiceForm.id || newServiceForm.name.toLowerCase().replace(/\s+/g, "_");
    const serviceObj = {
      ...newServiceForm,
      id: generatedId,
      issues: [
        { name: "General inspection & diagnosis", price: `₹${newServiceForm.inspectionFee}–₹499`, estHours: "45 mins" },
        { name: "Standard repair & service", price: `₹${newServiceForm.minPrice}–₹${newServiceForm.maxPrice}`, estHours: "1-2 hrs" }
      ],
      parts: []
    };
    addService(serviceObj);
    setSelectedServiceId(generatedId);
    setIsAddServiceOpen(false);
    setNewServiceForm({
      id: "",
      name: "",
      category: "Appliances",
      detail: "",
      minPrice: 399,
      maxPrice: 1999,
      inspectionFee: 149,
      badge: "New Service"
    });
  };

  const handleSaveTech = (e) => {
    e.preventDefault();
    if (!techForm.name || !techForm.phone) return;

    if (editingTechId) {
      updateTechnician(editingTechId, techForm);
      setEditingTechId(null);
    } else {
      addTechnician({
        ...techForm,
        avatar: techForm.name.slice(0, 2).toUpperCase(),
        status: "Available"
      });
    }
    setIsAddTechOpen(false);
    setTechForm({
      name: "",
      phone: "+91 ",
      specialization: ["ac"],
      experience: "5 years",
      city: "Bengaluru",
      rating: 4.9,
      badge: "Verified Pro"
    });
  };

  return (
    <div className="fix24-reveal pb-12">
      {/* Admin Top Header */}
      <div className="fix24-admin-banner">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">👑</span>
              <span className="font-extrabold tracking-wide text-amber-400 uppercase text-xs">
                FIX24 Company Owner Portal
              </span>
              <Chip tone="sun">Live Sync Active</Chip>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white mt-1">
              Boss Command Center
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Real-time control: Changes made here update instantly across the customer booking engine, cost calculator, and technician network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              className="fix24-btn-soft text-xs"
              onClick={() => {
                if (window.confirm("Reset all services, prices, and bookings back to factory default?")) {
                  resetAllDataToDefault();
                }
              }}
            >
              <RotateCcw size={13} /> Reset Demo Data
            </Button>
            <Button
              className="fix24-btn-danger text-xs"
              onClick={() => {
                logoutAdmin();
                setLocation("/");
              }}
            >
              <LogOut size={13} /> Exit Boss Mode
            </Button>
          </div>
        </div>

        {/* Live Business KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-700/60">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-[11px] text-slate-400 font-medium">Estimated GMV</span>
            <div className="text-xl font-bold text-amber-400 mt-0.5">₹{totalRevenueEst.toLocaleString("en-IN")}</div>
            <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
              <TrendingUp size={10} /> +18% this week
            </span>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-[11px] text-slate-400 font-medium">Active Bookings</span>
            <div className="text-xl font-bold text-white mt-0.5">{activeBookingsCount} Live</div>
            <span className="text-[10px] text-amber-300 mt-1 block">
              {emergencyCount > 0 ? `⚡ ${emergencyCount} Emergency SOS` : "All on schedule"}
            </span>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-[11px] text-slate-400 font-medium">Fleet Availability</span>
            <div className="text-xl font-bold text-emerald-400 mt-0.5">
              {availableTechs} / {technicians.length} Online
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">
              {technicians.length - availableTechs} on active job
            </span>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700">
            <span className="text-[11px] text-slate-400 font-medium">Service Catalog</span>
            <div className="text-xl font-bold text-cyan-400 mt-0.5">
              {Object.keys(services).length} Categories
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">
              50+ repair issues managed
            </span>
          </div>
        </div>
      </div>

      {/* Admin Tab Navigation */}
      <div className="fix24-admin-nav mt-6">
        <button
          className={`fix24-admin-tab ${activeTab === "pricing" ? "active" : ""}`}
          onClick={() => setActiveTab("pricing")}
        >
          <IndianRupee size={16} /> Services & Pricing
        </button>
        <button
          className={`fix24-admin-tab ${activeTab === "technicians" ? "active" : ""}`}
          onClick={() => setActiveTab("technicians")}
        >
          <Users size={16} /> Technician Fleet ({technicians.length})
        </button>
        <button
          className={`fix24-admin-tab ${activeTab === "bookings" ? "active" : ""}`}
          onClick={() => setActiveTab("bookings")}
        >
          <ClipboardList size={16} /> Live Orders & Dispatch ({bookings.length})
        </button>
        <button
          className={`fix24-admin-tab ${activeTab === "partners" ? "active" : ""}`}
          onClick={() => setActiveTab("partners")}
        >
          <UserCheck size={16} /> Partner Requests ({partnerApps.length})
        </button>
        <button
          className={`fix24-admin-tab ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          <Settings size={16} /> Company Config
        </button>
      </div>

      {/* ================= TAB 1: SERVICES & PRICING ================= */}
      {activeTab === "pricing" && (
        <div className="mt-6 space-y-6">
          {/* Appliance Selector Strip */}
          <div className="fix24-card p-4 bg-white">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-3">
              <div>
                <span className="fix24-kicker">Catalog Editor</span>
                <h3 className="fix24-h3 text-base">Select Appliance to Edit Prices</h3>
              </div>
              <Button
                className="fix24-btn-mint text-xs"
                onClick={() => setIsAddServiceOpen(true)}
              >
                <Plus size={14} /> Add New Appliance / Trade
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.values(services).map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => setSelectedServiceId(srv.id)}
                  className={`fix24-service-pill ${
                    selectedServiceId === srv.id ? "active" : ""
                  }`}
                >
                  <span className="font-semibold">{srv.name}</span>
                  <span className="text-[10px] opacity-75 ml-1">
                    (₹{srv.minPrice}+)
                  </span>
                </button>
              ))}
            </div>
          </div>

          {activeService && (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Left Column: Base Pricing & Overview */}
              <div className="fix24-card p-5 bg-white space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="fix24-kicker">{activeService.category}</span>
                    <h2 className="text-xl font-bold text-slate-900 mt-1">
                      {activeService.name}
                    </h2>
                  </div>
                  {Object.keys(services).length > 1 && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete ${activeService.name} service?`)) {
                          deleteService(activeService.id);
                          setSelectedServiceId(Object.keys(services)[0]);
                        }
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1 rounded"
                      title="Delete Service"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <div className="space-y-3 pt-2">
                  <div className="fix24-field">
                    <label className="text-xs font-semibold text-slate-700">
                      Service Description
                    </label>
                    <textarea
                      rows={2}
                      className="fix24-input text-xs"
                      value={activeService.detail}
                      onChange={(e) => handleSaveServiceBase("detail", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="fix24-field">
                      <label className="text-xs font-semibold text-slate-700">
                        Inspection Fee (₹)
                      </label>
                      <input
                        type="number"
                        className="fix24-input font-bold text-amber-600"
                        value={activeService.inspectionFee}
                        onChange={(e) =>
                          handleSaveServiceBase("inspectionFee", Number(e.target.value))
                        }
                      />
                    </div>

                    <div className="fix24-field">
                      <label className="text-xs font-semibold text-slate-700">
                        Badge Text
                      </label>
                      <input
                        className="fix24-input text-xs"
                        value={activeService.badge || "Standard"}
                        onChange={(e) => handleSaveServiceBase("badge", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="fix24-field">
                      <label className="text-xs font-semibold text-slate-700">
                        Min Starting (₹)
                      </label>
                      <input
                        type="number"
                        className="fix24-input text-sm"
                        value={activeService.minPrice}
                        onChange={(e) =>
                          handleSaveServiceBase("minPrice", Number(e.target.value))
                        }
                      />
                    </div>

                    <div className="fix24-field">
                      <label className="text-xs font-semibold text-slate-700">
                        Max Est. (₹)
                      </label>
                      <input
                        type="number"
                        className="fix24-input text-sm"
                        value={activeService.maxPrice}
                        onChange={(e) =>
                          handleSaveServiceBase("maxPrice", Number(e.target.value))
                        }
                      />
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-800 font-semibold">
                      <Check size={14} /> Auto-Saved & Live
                    </div>
                    <p className="text-[11px] text-emerald-700 mt-1">
                      Customers browsing the website right now will see these rates immediately.
                    </p>
                  </div>
                </div>
              </div>

              {/* Middle Column: Common Issues & Custom Prices */}
              <div className="fix24-card p-5 bg-white space-y-4 md:col-span-2">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="fix24-kicker">Repair Issues & Price Tag</span>
                    <h3 className="fix24-h3 text-base">Standard Symptom Rates</h3>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    {activeService.issues?.length || 0} Issues Configured
                  </span>
                </div>

                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {activeService.issues?.map((issue, idx) => (
                    <div
                      key={idx}
                      className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-1 min-w-[200px]">
                        <span className="font-semibold text-sm text-slate-900 block">
                          {issue.name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Est. Time: {issue.estHours || "1-2 hrs"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          className="fix24-input !w-36 !py-1 text-xs font-bold text-slate-800 bg-white"
                          value={issue.price}
                          onChange={(e) =>
                            updateServicePrice(selectedServiceId, idx, e.target.value)
                          }
                          title="Edit price for this issue"
                        />
                        <button
                          onClick={() => handleDeleteIssue(idx)}
                          className="text-slate-400 hover:text-rose-500 p-1"
                          title="Remove Issue"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Add Issue Form */}
                <form
                  onSubmit={handleAddIssue}
                  className="flex flex-wrap gap-2 pt-3 border-t border-slate-200"
                >
                  <input
                    placeholder="New repair issue (e.g. PCB repair)"
                    className="fix24-input flex-1 min-w-[180px] text-xs"
                    value={newIssueName}
                    onChange={(e) => setNewIssueName(e.target.value)}
                  />
                  <input
                    placeholder="Price range (e.g. ₹550–₹1,200)"
                    className="fix24-input w-36 text-xs font-semibold"
                    value={newIssuePrice}
                    onChange={(e) => setNewIssuePrice(e.target.value)}
                  />
                  <Button type="submit" className="fix24-btn-primary text-xs !py-1.5">
                    <Plus size={14} /> Add Issue
                  </Button>
                </form>

                {/* Spare Parts Section */}
                <div className="pt-5 border-t border-slate-200">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Genuine Replacement Parts & Warranties
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      Transparent spare pricing
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2 mb-3">
                    {activeService.parts?.map((part, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex justify-between items-center p-2.5 rounded-lg border border-slate-200 bg-white text-xs"
                      >
                        <div>
                          <strong className="text-slate-800">{part.name}</strong>
                          <span className="block text-[10px] text-emerald-600 font-medium">
                            {part.warranty} Warranty
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-amber-600">₹{part.price}</span>
                          <button
                            onClick={() => handleDeletePart(pIdx)}
                            className="text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleAddPart} className="flex flex-wrap gap-2">
                    <input
                      placeholder="Part name (e.g. Motor/Capacitor)"
                      className="fix24-input flex-1 min-w-[140px] text-xs"
                      value={newPartName}
                      onChange={(e) => setNewPartName(e.target.value)}
                    />
                    <input
                      type="number"
                      placeholder="Price ₹"
                      className="fix24-input w-24 text-xs font-semibold"
                      value={newPartPrice}
                      onChange={(e) => setNewPartPrice(e.target.value)}
                    />
                    <select
                      className="fix24-input w-28 text-xs"
                      value={newPartWarranty}
                      onChange={(e) => setNewPartWarranty(e.target.value)}
                    >
                      <option value="3 Months">3 Months</option>
                      <option value="6 Months">6 Months</option>
                      <option value="1 Year">1 Year</option>
                      <option value="2 Years">2 Years</option>
                    </select>
                    <Button type="submit" className="fix24-btn-outline text-xs !py-1.5">
                      <Plus size={13} /> Add Part
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 2: TECHNICIAN FLEET ================= */}
      {activeTab === "technicians" && (
        <div className="mt-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <span className="fix24-kicker">Fleet Operations</span>
              <h2 className="fix24-h2 text-xl">Manage Active Repair Pros</h2>
            </div>
            <Button
              className="fix24-btn-mint text-xs"
              onClick={() => {
                setEditingTechId(null);
                setTechForm({
                  name: "",
                  phone: "+91 ",
                  specialization: ["ac"],
                  experience: "5 years",
                  city: config.activeCity || "Bengaluru",
                  rating: 4.9,
                  badge: "Verified Pro"
                });
                setIsAddTechOpen(true);
              }}
            >
              <Plus size={14} /> Add New Technician
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {technicians.map((tech) => (
              <div key={tech.id} className="fix24-card p-5 bg-white space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex gap-3 items-center">
                    <div className="fix24-avatar !w-11 !h-11 font-bold text-sm bg-slate-900 text-amber-400">
                      {tech.avatar || tech.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                        {tech.name}
                        {tech.verified && <Check size={14} className="text-emerald-500" />}
                      </h4>
                      <span className="text-xs text-slate-500 font-mono">{tech.phone}</span>
                    </div>
                  </div>

                  <select
                    className={`text-[11px] font-bold py-1 px-2.5 rounded-full border cursor-pointer ${
                      tech.status === "Available"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : tech.status === "On a job"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-slate-100 text-slate-600 border-slate-300"
                    }`}
                    value={tech.status}
                    onChange={(e) => updateTechnician(tech.id, { status: e.target.value })}
                  >
                    <option value="Available">🟢 Available</option>
                    <option value="On a job">🟡 On a Job</option>
                    <option value="Offline">⚪ Offline</option>
                  </select>
                </div>

                <div className="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Experience:</span>
                    <strong className="text-slate-700">{tech.experience}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Rating:</span>
                    <span className="font-bold text-amber-500 flex items-center gap-1">
                      <Star size={11} fill="currentColor" /> {tech.rating} ({tech.reviewsCount || 100}+ jobs)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Skills / Trade:</span>
                    <span className="font-semibold text-slate-700 capitalize">
                      {Array.isArray(tech.specialization)
                        ? tech.specialization.join(", ")
                        : tech.specialization}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setEditingTechId(tech.id);
                      setTechForm({
                        name: tech.name,
                        phone: tech.phone,
                        specialization: tech.specialization,
                        experience: tech.experience,
                        city: tech.city || "Bengaluru",
                        rating: tech.rating,
                        badge: tech.badge || "Verified Pro"
                      });
                      setIsAddTechOpen(true);
                    }}
                    className="flex-1 fix24-btn fix24-btn-outline !py-1.5 text-xs inline-flex items-center justify-center gap-1"
                  >
                    <Edit3 size={13} /> Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Remove ${tech.name} from fleet?`)) {
                        deleteTechnician(tech.id);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    title="Delete Technician"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 3: LIVE ORDERS & DISPATCH ================= */}
      {activeTab === "bookings" && (
        <div className="mt-6 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <span className="fix24-kicker">Real-Time Dispatch Queue</span>
              <h2 className="fix24-h2 text-xl">Customer Repair Orders</h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              {bookings.length} Total Records
            </span>
          </div>

          <div className="space-y-3">
            {bookings.map((b) => (
              <div
                key={b.id}
                className={`fix24-card p-5 bg-white border-l-4 ${
                  b.isEmergency
                    ? "border-l-rose-500 bg-rose-50/20"
                    : b.status === "Completed"
                    ? "border-l-emerald-500"
                    : "border-l-amber-500"
                }`}
              >
                <div className="flex flex-wrap justify-between items-start gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-base">{b.id}</span>
                      <Chip
                        tone={
                          b.isEmergency
                            ? "danger"
                            : b.status === "Completed"
                            ? "mint"
                            : "sun"
                        }
                      >
                        {b.isEmergency && "⚡ SOS Emergency"} {b.status}
                      </Chip>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">
                      {b.applianceName} — {b.issue}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      📍 {b.address} · <b>{b.customerName || "Customer"}</b> ({b.phone})
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Requested Slot:</span>
                    <strong className="text-xs text-slate-800 font-mono">{b.slot}</strong>
                    <span className="text-sm font-bold text-emerald-600 block mt-1">
                      Est. {b.estimate}
                    </span>
                  </div>
                </div>

                {/* Dispatch & Assign Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-medium">Assigned Pro:</span>
                    <select
                      className="fix24-input !w-auto !py-1 text-xs font-semibold bg-white"
                      value={
                        technicians.find((t) => t.name === b.technician)?.id || ""
                      }
                      onChange={(e) => assignTechnicianToBooking(b.id, e.target.value)}
                    >
                      <option value="">-- Assign Technician --</option>
                      {technicians.map((tech) => (
                        <option key={tech.id} value={tech.id}>
                          {tech.name} ({tech.status})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Status Progression Controls */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      "Confirmed",
                      "Technician assigned",
                      "On the way",
                      "Repair in progress",
                      "Completed"
                    ].map((st) => (
                      <button
                        key={st}
                        onClick={() => updateBookingStatus(b.id, st)}
                        className={`text-[11px] px-2.5 py-1 rounded-md font-medium transition-all ${
                          b.status === st
                            ? "bg-slate-900 text-white shadow-sm"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: PARTNER APPLICATIONS ================= */}
      {activeTab === "partners" && (
        <div className="mt-6 space-y-4">
          <div>
            <span className="fix24-kicker">Technician Recruitment</span>
            <h2 className="fix24-h2 text-xl">Pros Wanting to Join Fix24</h2>
          </div>

          {partnerApps.length === 0 ? (
            <div className="fix24-card p-8 text-center bg-white">
              <Sparkles size={32} className="mx-auto text-amber-400 mb-2" />
              <h4 className="font-bold text-slate-800">No Pending Applications</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Local repair technicians who submit the <b>/join-partner</b> onboarding form will appear here for 1-click Boss approval.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {partnerApps.map((app) => (
                <div key={app.id} className="fix24-card p-5 bg-white space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{app.name}</h4>
                      <span className="text-xs text-slate-500 font-mono">{app.phone}</span>
                    </div>
                    <Chip tone={app.status === "Approved" ? "mint" : "sun"}>
                      {app.status}
                    </Chip>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p>📍 <b>City / Area:</b> {app.city}</p>
                    <p>💼 <b>Experience:</b> {app.experience}</p>
                    <p>🛠️ <b>Specialization:</b> {Array.isArray(app.skills) ? app.skills.join(", ") : app.skills}</p>
                  </div>

                  {app.status !== "Approved" && (
                    <Button
                      className="fix24-btn-mint w-full text-xs"
                      onClick={() => approvePartnerApplication(app.id)}
                    >
                      <Check size={14} /> Approve & Add to Fleet Pro List
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 5: SETTINGS ================= */}
      {activeTab === "settings" && (
        <div className="mt-6 max-w-xl space-y-4">
          <div className="fix24-card p-6 bg-white space-y-4">
            <div>
              <span className="fix24-kicker">Startup Configuration</span>
              <h2 className="fix24-h2 text-xl">Company & Security Settings</h2>
            </div>

            <div className="space-y-3">
              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">Company Name</label>
                <input
                  className="fix24-input"
                  value={settingsForm.companyName}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, companyName: e.target.value })
                  }
                />
              </div>

              <div className="fix24-field">
                <label className="text-xs font-semibold text-slate-700">
                  Secret Boss Admin PIN (4–6 Digits)
                </label>
                <input
                  type="password"
                  className="fix24-input font-mono font-bold tracking-widest"
                  value={settingsForm.bossPin}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, bossPin: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="fix24-field">
                  <label className="text-xs font-semibold text-slate-700">
                    WhatsApp Helpline Number
                  </label>
                  <input
                    className="fix24-input text-xs"
                    value={settingsForm.whatsappNumber}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                    }
                  />
                </div>

                <div className="fix24-field">
                  <label className="text-xs font-semibold text-slate-700">
                    24/7 Emergency Phone
                  </label>
                  <input
                    className="fix24-input text-xs"
                    value={settingsForm.emergencyHotline}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, emergencyHotline: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button
                className="fix24-btn-primary w-full mt-2"
                onClick={() => {
                  setConfig(settingsForm);
                  showToast("Company settings saved!");
                }}
              >
                <Save size={15} /> Save Business Settings
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Service / Appliance */}
      <Modal
        isOpen={isAddServiceOpen}
        onClose={() => setIsAddServiceOpen(false)}
        title="Add New Appliance / Repair Category"
      >
        <form onSubmit={handleCreateService} className="space-y-3">
          <div className="fix24-field">
            <label className="text-xs font-semibold">Service Name</label>
            <input
              required
              placeholder="e.g. Solar Inverter / Smart Door Lock"
              className="fix24-input text-sm"
              value={newServiceForm.name}
              onChange={(e) =>
                setNewServiceForm({ ...newServiceForm, name: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="fix24-field">
              <label className="text-xs font-semibold">Category</label>
              <select
                className="fix24-input text-xs"
                value={newServiceForm.category}
                onChange={(e) =>
                  setNewServiceForm({ ...newServiceForm, category: e.target.value })
                }
              >
                <option value="Cooling">Cooling</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Laundry">Laundry</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Health & Kitchen">Health & Kitchen</option>
                <option value="Emergency & Home">Emergency & Home</option>
                <option value="Smart Home">Smart Home</option>
              </select>
            </div>

            <div className="fix24-field">
              <label className="text-xs font-semibold">Inspection Fee (₹)</label>
              <input
                type="number"
                className="fix24-input text-xs"
                value={newServiceForm.inspectionFee}
                onChange={(e) =>
                  setNewServiceForm({
                    ...newServiceForm,
                    inspectionFee: Number(e.target.value)
                  })
                }
              />
            </div>
          </div>

          <div className="fix24-field">
            <label className="text-xs font-semibold">Short Description</label>
            <input
              placeholder="e.g. Installation, PCB diagnostics, wiring repair"
              className="fix24-input text-xs"
              value={newServiceForm.detail}
              onChange={(e) =>
                setNewServiceForm({ ...newServiceForm, detail: e.target.value })
              }
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              className="fix24-btn-outline flex-1"
              onClick={() => setIsAddServiceOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="fix24-btn-mint flex-1">
              Add to Catalog <Plus size={15} />
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal: Add/Edit Technician */}
      <Modal
        isOpen={isAddTechOpen}
        onClose={() => setIsAddTechOpen(false)}
        title={editingTechId ? "Edit Technician Profile" : "Add Technician to Fleet"}
      >
        <form onSubmit={handleSaveTech} className="space-y-3">
          <div className="fix24-field">
            <label className="text-xs font-semibold">Technician Full Name</label>
            <input
              required
              placeholder="e.g. Rajesh Sharma"
              className="fix24-input text-sm"
              value={techForm.name}
              onChange={(e) => setTechForm({ ...techForm, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="fix24-field">
              <label className="text-xs font-semibold">Phone Number</label>
              <input
                required
                placeholder="+91 98..."
                className="fix24-input text-xs font-mono"
                value={techForm.phone}
                onChange={(e) => setTechForm({ ...techForm, phone: e.target.value })}
              />
            </div>

            <div className="fix24-field">
              <label className="text-xs font-semibold">Experience</label>
              <input
                placeholder="e.g. 7 years"
                className="fix24-input text-xs"
                value={techForm.experience}
                onChange={(e) => setTechForm({ ...techForm, experience: e.target.value })}
              />
            </div>
          </div>

          <div className="fix24-field">
            <label className="text-xs font-semibold">
              Specialized Skills (Select primary trade)
            </label>
            <select
              className="fix24-input text-xs"
              value={
                Array.isArray(techForm.specialization)
                  ? techForm.specialization[0]
                  : techForm.specialization
              }
              onChange={(e) =>
                setTechForm({ ...techForm, specialization: [e.target.value] })
              }
            >
              {Object.values(services).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              className="fix24-btn-outline flex-1"
              onClick={() => setIsAddTechOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="fix24-btn-primary flex-1">
              Save Technician <Check size={15} />
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
