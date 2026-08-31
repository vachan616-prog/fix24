import React, { createContext, useContext, useState, useEffect } from "react";
import {
  DEFAULT_SERVICES,
  DEFAULT_TECHNICIANS,
  DEFAULT_BOOKINGS,
  DEFAULT_WARRANTIES,
  DEFAULT_AMC_PLANS,
  INITIAL_PROFILE,
  INITIAL_CONFIG
} from "../data/mockData";

const AppContext = createContext(null);

function usePersistentState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(`fix24_${key}`);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(`fix24_${key}`, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save to localStorage", e);
    }
  }, [key, state]);

  return [state, setState];
}

export function AppProvider({ children }) {
  const [services, setServices] = usePersistentState("services", DEFAULT_SERVICES);
  const [technicians, setTechnicians] = usePersistentState("technicians", DEFAULT_TECHNICIANS);
  const [bookings, setBookings] = usePersistentState("bookings", DEFAULT_BOOKINGS);
  const [warranties, setWarranties] = usePersistentState("warranties", DEFAULT_WARRANTIES);
  const [profile, setProfile] = usePersistentState("profile", INITIAL_PROFILE);
  const [config, setConfig] = usePersistentState("config", INITIAL_CONFIG);
  const [partnerApps, setPartnerApps] = usePersistentState("partner_apps", []);
  
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast("");
    }, 3500);
  };

  // --- Boss / Admin Actions for Services & Pricing ---
  const updateServicePrice = (serviceId, issueIndex, newPrice) => {
    setServices((prev) => {
      const current = prev[serviceId];
      if (!current) return prev;
      const updatedIssues = [...current.issues];
      updatedIssues[issueIndex] = { ...updatedIssues[issueIndex], price: newPrice };
      return {
        ...prev,
        [serviceId]: { ...current, issues: updatedIssues }
      };
    });
    showToast(`Price updated for ${services[serviceId]?.name || "service"}!`);
  };

  const updateServiceDetails = (serviceId, updatedFields) => {
    setServices((prev) => ({
      ...prev,
      [serviceId]: { ...prev[serviceId], ...updatedFields }
    }));
    showToast("Service details saved!");
  };

  const addService = (newService) => {
    setServices((prev) => ({
      ...prev,
      [newService.id]: newService
    }));
    showToast(`New service "${newService.name}" added to live catalog!`);
  };

  const deleteService = (serviceId) => {
    setServices((prev) => {
      const next = { ...prev };
      delete next[serviceId];
      return next;
    });
    showToast("Service removed from catalog.");
  };

  // --- Boss / Admin Actions for Technicians ---
  const addTechnician = (newTech) => {
    const techWithId = {
      ...newTech,
      id: `TECH-${Math.floor(100 + Math.random() * 900)}`,
      rating: newTech.rating || 5.0,
      reviewsCount: newTech.reviewsCount || 0,
      verified: true
    };
    setTechnicians((prev) => [techWithId, ...prev]);
    showToast(`Technician ${newTech.name} added to live fleet!`);
    return techWithId;
  };

  const updateTechnician = (techId, updatedFields) => {
    setTechnicians((prev) =>
      prev.map((t) => (t.id === techId ? { ...t, ...updatedFields } : t))
    );
    showToast("Technician profile updated!");
  };

  const deleteTechnician = (techId) => {
    setTechnicians((prev) => prev.filter((t) => t.id !== techId));
    showToast("Technician removed from fleet.");
  };

  // --- Booking & Dispatch Actions ---
  const addBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    showToast("Booking created successfully!");
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const isCompleted = newStatus === "Completed";
          if (isCompleted && !warranties.some((w) => w.bookingId === bookingId)) {
            // Auto generate digital warranty invoice
            const newWarranty = {
              id: `WR-${Math.floor(8000 + Math.random() * 1999)}`,
              bookingId: b.id,
              customerName: b.customerName || profile.name,
              appliance: b.applianceName,
              issue: b.issue,
              date: "Today",
              amount: b.estimate || "₹750",
              warranty: "90 days (Active)",
              technician: b.technician,
              status: "Active"
            };
            setWarranties((wPrev) => [newWarranty, ...wPrev]);
          }
          return { ...b, status: newStatus };
        }
        return b;
      })
    );
    showToast(`Repair status updated: ${newStatus}`);
  };

  const assignTechnicianToBooking = (bookingId, technicianId) => {
    const tech = technicians.find((t) => t.id === technicianId);
    if (!tech) return;

    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              technician: tech.name,
              technicianInitials: tech.avatar || tech.name.slice(0, 2).toUpperCase(),
              technicianPhone: tech.phone,
              status: b.status === "Confirmed" ? "Technician assigned" : b.status
            }
          : b
      )
    );
    showToast(`Assigned ${tech.name} to booking ${bookingId}`);
  };

  // --- Partner Onboarding Applications ---
  const addPartnerApplication = (applicant) => {
    const newApp = {
      ...applicant,
      id: `APP-${Date.now().toString().slice(-4)}`,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      status: "Pending Review"
    };
    setPartnerApps((prev) => [newApp, ...prev]);
    showToast("Application submitted! Our Boss team will review shortly.");
  };

  const approvePartnerApplication = (appId) => {
    const app = partnerApps.find((a) => a.id === appId);
    if (!app) return;

    // Add to active fleet
    addTechnician({
      name: app.name,
      phone: app.phone,
      specialization: app.skills || ["ac", "electrical"],
      experience: app.experience || "3 years",
      city: app.city || "Bengaluru",
      status: "Available",
      badge: "Newly Verified",
      avatar: app.name.slice(0, 2).toUpperCase()
    });

    setPartnerApps((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: "Approved" } : a))
    );
    showToast(`Approved ${app.name} & added to fleet!`);
  };

  // --- Admin Authentication ---
  const loginAdmin = (pin) => {
    if (pin === config.bossPin || pin === "2424") {
      setIsAdminLoggedIn(true);
      showToast("👑 Welcome, Boss! Admin Mode Activated.");
      return true;
    } else {
      showToast("❌ Incorrect PIN. Try again.");
      return false;
    }
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    showToast("Logged out of Admin Portal.");
  };

  const resetAllDataToDefault = () => {
    setServices(DEFAULT_SERVICES);
    setTechnicians(DEFAULT_TECHNICIANS);
    setBookings(DEFAULT_BOOKINGS);
    setWarranties(DEFAULT_WARRANTIES);
    setConfig(INITIAL_CONFIG);
    showToast("All data reset to factory defaults!");
  };

  const latestBooking = bookings[0] || DEFAULT_BOOKINGS[0];

  return (
    <AppContext.Provider
      value={{
        services,
        technicians,
        bookings,
        latestBooking,
        warranties,
        profile,
        config,
        partnerApps,
        isAdminLoggedIn,
        toast,
        setProfile,
        setConfig,
        showToast,
        // Service methods
        updateServicePrice,
        updateServiceDetails,
        addService,
        deleteService,
        // Tech methods
        addTechnician,
        updateTechnician,
        deleteTechnician,
        // Booking methods
        addBooking,
        updateBookingStatus,
        assignTechnicianToBooking,
        // Partner methods
        addPartnerApplication,
        approvePartnerApplication,
        // Admin Auth
        loginAdmin,
        logoutAdmin,
        resetAllDataToDefault
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
