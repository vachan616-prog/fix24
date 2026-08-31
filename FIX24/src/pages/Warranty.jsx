import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  ShieldCheck,
  FileText,
  QrCode,
  Download,
  Share2,
  CheckCircle2,
  AlertCircle,
  Calendar,
  IndianRupee,
  Clock,
  Printer
} from "lucide-react";
import { Button, Chip, Modal } from "../components/BaseUI";

export function Warranty() {
  const { warranties, showToast } = useApp();
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const handleClaimWarranty = (item) => {
    showToast(`Warranty claim ticket generated for ${item.appliance}! Free inspection scheduled.`);
  };

  return (
    <div className="fix24-reveal space-y-6 pb-12">
      <div className="fix24-topbar !mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="fix24-kicker">Protected Repairs</span>
            <Chip tone="mint">100% Guaranteed</Chip>
          </div>
          <h1 className="fix24-h1 mt-1">Invoices & Warranty Vault</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Every completed Fix24 job includes a verifiable digital invoice and warranty coverage.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {warranties.map((item) => (
          <div
            key={item.id}
            className="fix24-card p-5 bg-white border border-slate-200 space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[11px] font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                  {item.id}
                </span>
                <Chip tone="mint">{item.status || "Active"}</Chip>
              </div>

              <h3 className="font-bold text-base text-slate-900 mt-2.5">
                {item.appliance}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-1">{item.issue}</p>

              <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Service Date:</span>
                  <strong className="text-slate-700">{item.date}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Billed:</span>
                  <strong className="text-amber-600 font-bold">{item.amount}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Warranty Term:</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <ShieldCheck size={13} /> {item.warranty}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Serviced By:</span>
                  <strong className="text-slate-700">{item.technician}</strong>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <Button
                className="fix24-btn-outline flex-1 text-xs !py-1.5"
                onClick={() => setSelectedInvoice(item)}
              >
                <FileText size={13} /> View Invoice
              </Button>
              <Button
                className="fix24-btn-soft text-xs !py-1.5"
                onClick={() => handleClaimWarranty(item)}
              >
                Claim Fix
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Digital Invoice & QR Modal */}
      <Modal
        isOpen={!!selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        title="Fix24 Tax Invoice & Warranty Card"
        maxWidth="max-w-lg"
      >
        {selectedInvoice && (
          <div className="space-y-4 text-xs">
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-3">
              <div>
                <h4 className="text-lg font-black text-slate-900">
                  FIX<span className="text-amber-500">24</span> Technologies
                </h4>
                <p className="text-[10px] text-slate-400">GSTIN: 29AAACF2424J1Z9</p>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-slate-700">
                  {selectedInvoice.id}
                </span>
                <span className="block text-[10px] text-slate-400">{selectedInvoice.date}</span>
              </div>
            </div>

            {/* Billed To */}
            <div className="grid grid-cols-2 gap-2 text-slate-700">
              <div>
                <span className="text-slate-400 block text-[10px]">BILLED TO:</span>
                <strong>{selectedInvoice.customerName || "Customer"}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">SERVICED BY:</span>
                <strong>{selectedInvoice.technician} (Verified Pro)</strong>
              </div>
            </div>

            {/* Itemized Table */}
            <div className="border rounded-lg overflow-hidden border-slate-200">
              <table className="w-full text-left">
                <thead className="bg-slate-100 text-[10px] uppercase font-bold text-slate-600">
                  <tr>
                    <th className="p-2">Description</th>
                    <th className="p-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2">
                      <b>{selectedInvoice.appliance}</b>
                      <span className="block text-[10px] text-slate-500">
                        {selectedInvoice.issue}
                      </span>
                    </td>
                    <td className="p-2 text-right font-bold">{selectedInvoice.amount}</td>
                  </tr>
                  <tr>
                    <td className="p-2 text-slate-500">90-Day Free Fix24 Warranty Cover</td>
                    <td className="p-2 text-right text-emerald-600 font-bold">FREE (₹0)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* QR Code Pay / Verify section */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <QrCode size={14} className="text-amber-500" /> Digital Verification QR
                </span>
                <p className="text-[10px] text-slate-500 max-w-[240px]">
                  Scan to verify genuine repair warranty or pay technician balance instantly via UPI.
                </p>
              </div>
              <div className="w-14 h-14 bg-white p-1 rounded-lg border border-slate-300 flex items-center justify-center font-mono text-[9px] text-center font-bold text-slate-700 shadow-inner shrink-0">
                [UPI QR]
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                className="fix24-btn-outline flex-1 text-xs"
                onClick={() => {
                  window.print();
                }}
              >
                <Printer size={14} /> Print Receipt
              </Button>
              <Button
                className="fix24-btn-primary flex-1 text-xs"
                onClick={() => {
                  showToast("Invoice link copied to clipboard!");
                  setSelectedInvoice(null);
                }}
              >
                <Share2 size={14} /> Share Invoice
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
