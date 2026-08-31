import React, { useState } from "react";
import { Zap, ShieldCheck, Phone, MessageCircle, Lock, X, Check, Star } from "lucide-react";

export function Brand({ size = "normal" }) {
  return (
    <div className={`fix24-brand-wrap ${size === "large" ? "brand-lg" : ""}`}>
      <div className="fix24-logo-icon">
        <Zap size={size === "large" ? 22 : 18} className="text-amber-400 fill-amber-400" />
      </div>
      <div className="fix24-logo-text">
        <span className="font-extrabold tracking-tight text-slate-900">FIX</span>
        <span className="font-black text-amber-500">24</span>
      </div>
      <span className="fix24-live-badge">
        <span className="fix24-live-pulse"></span>
        24/7 Live
      </span>
    </div>
  );
}

export function Button({
  children,
  className = "fix24-btn-primary",
  onClick,
  type = "button",
  disabled = false,
  "data-testid": testId,
  style,
  title
}) {
  return (
    <button
      type={type}
      className={`fix24-btn ${className}`}
      onClick={onClick}
      disabled={disabled}
      data-testid={testId}
      style={style}
      title={title}
    >
      {children}
    </button>
  );
}

export function Chip({ children, tone = "default", className = "" }) {
  return (
    <span className={`fix24-chip fix24-chip-${tone} ${className}`}>
      {children}
    </span>
  );
}

export function Modal({ isOpen, onClose, title, children, maxWidth = "max-w-lg" }) {
  if (!isOpen) return null;

  return (
    <div className="fix24-modal-overlay" onClick={onClose}>
      <div
        className={`fix24-modal-content ${maxWidth}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="fix24-modal-header">
          <h3 className="fix24-h3 text-lg font-bold text-slate-900">{title}</h3>
          <button
            onClick={onClose}
            className="fix24-modal-close"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>
        <div className="fix24-modal-body">{children}</div>
      </div>
    </div>
  );
}

export function AdminPinModal({ isOpen, onClose, onUnlock }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onUnlock(pin)) {
      setPin("");
      setError("");
      onClose();
    } else {
      setError("Incorrect PIN. (Default Boss PIN is 2424)");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="👑 Boss Admin Portal Access" maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="text-center py-2">
          <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
            <Lock size={26} />
          </div>
          <p className="text-sm text-slate-600 font-medium">
            Company Owner Authorization Required
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage services, live pricing, technicians & customer dispatch.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Enter Secret Boss PIN
          </label>
          <input
            type="password"
            maxLength={6}
            autoFocus
            className="fix24-input text-center text-2xl tracking-[0.5em] font-mono font-bold text-slate-900 bg-slate-50 focus:bg-white"
            placeholder="••••"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setError("");
            }}
          />
          {error && <p className="text-xs text-rose-500 font-medium text-center">{error}</p>}
          <p className="text-[11px] text-slate-400 text-center">
            💡 Default Boss Demo PIN: <strong className="text-slate-700">2424</strong>
          </p>
        </div>

        <div className="flex gap-2 pt-2">
          <Button className="fix24-btn-outline flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" className="fix24-btn-primary flex-1">
            Unlock Dashboard <Check size={16} />
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function FloatingActionHub({ onOpenSos, phone = "+919876543210" }) {
  const whatsappUrl = `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=Hi%20FIX24,%20I%20need%20urgent%20appliance%20repair%20service!`;

  return (
    <div className="fix24-floating-hub">
      {/* 24/7 Emergency SOS Button */}
      <button
        onClick={onOpenSos}
        className="fix24-float-btn fix24-float-sos"
        title="24/7 Emergency Repair Dispatch"
      >
        <Zap size={18} className="animate-bounce" />
        <span className="hidden md:inline font-bold">24/7 SOS Fix</span>
      </button>

      {/* Instant WhatsApp Quick Book */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fix24-float-btn fix24-float-wa"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={20} />
        <span className="hidden md:inline font-bold">WhatsApp Us</span>
      </a>
    </div>
  );
}

export function StarRating({ rating = 5 }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={13}
          className={i < Math.floor(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"}
        />
      ))}
      <span className="text-xs font-semibold text-slate-700 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}
