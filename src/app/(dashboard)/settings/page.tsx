"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Settings,
  Building2,
  Receipt,
  CreditCard,
  QrCode,
  FileSpreadsheet,
  Check,
  AlertCircle,
  Sparkles,
  Smartphone,
  Download,
  ShieldCheck,
  Printer,
  Share2,
  Zap,
} from "lucide-react";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [companyForm, setCompanyForm] = useState({
    name: "Ultimate Graphics",
    legalName: "Ultimate Graphics Signage & Fabrication",
    tagline: "Signage • Printing • Branding • Fabrication • Billboards • LED Displays",
    gstin: "29AABCU9603R1ZM",
    pan: "AABCU9603R",
    state: "Karnataka",
    stateCode: "29",
    email: "billing@ultimategraphics.com",
    phone: "80500 93019",
    website: "https://ultimategraphics.com",
    address: "Shop no, 1, Avalahali anjanpura post, Avalahalii, JP Nagar 9th Phase, J. P. Nagar",
    city: "Bengaluru",
    pincode: "560108",
  });

  const [bankForm, setBankForm] = useState({
    accountHolder: "Ultimate Graphics",
    bankName: "HDFC Bank Ltd",
    accountNumber: "50200012345678",
    ifsc: "HDFC0000142",
    branch: "Peenya Industrial Area, Bengaluru",
  });

  const [upiForm, setUpiForm] = useState({
    upiId: "ultimategraphics@hdfcbank",
    payeeName: "Ultimate Graphics",
  });

  const [settingsForm, setSettingsForm] = useState({
    invoicePrefix: "UG/INV",
    quotationPrefix: "UG/QTN",
    proformaPrefix: "UG/PI",
    financialYear: "2026-27",
    defaultPaymentTerms: "50% Advance with Work Order, 50% Balance on Delivery & Installation.",
    defaultQuotationValidityDays: 30,
    defaultTerms: "1. All dimensions and site measurements are subject to final site inspection.\n2. Delivery and installation: 7-10 working days post final artwork and advance clearance.\n3. Civil work, structural load approval, and external 230V electrical feed to be arranged by the client.\n4. Quotation valid for 30 calendar days from issue date.",
    defaultNotes: "Thank you for partnering with Ultimate Graphics. 16 years of signage craftsmanship.",
    enableRoundOff: true,
  });

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          const c = json.data;
          setCompanyForm({
            name: c.name,
            legalName: c.legalName,
            tagline: c.tagline || "",
            gstin: c.gstin || "",
            pan: c.pan || "",
            state: c.state,
            stateCode: c.stateCode,
            email: c.email,
            phone: c.phone,
            website: c.website || "",
            address: c.address,
            city: c.city,
            pincode: c.pincode,
          });

          if (c.bankAccounts?.[0]) {
            const b = c.bankAccounts[0];
            setBankForm({
              accountHolder: b.accountHolder,
              bankName: b.bankName,
              accountNumber: b.accountNumber,
              ifsc: b.ifsc,
              branch: b.branch || "",
            });
          }

          if (c.upiDetails?.[0]) {
            const u = c.upiDetails[0];
            setUpiForm({
              upiId: u.upiId,
              payeeName: u.payeeName,
            });
          }

          if (c.settings) {
            const s = c.settings;
            setSettingsForm({
              invoicePrefix: s.invoicePrefix,
              quotationPrefix: s.quotationPrefix,
              proformaPrefix: s.proformaPrefix,
              financialYear: s.financialYear,
              defaultPaymentTerms: s.defaultPaymentTerms || "",
              defaultQuotationValidityDays: s.defaultQuotationValidityDays,
              defaultTerms: s.defaultTerms || "",
              defaultNotes: s.defaultNotes || "",
              enableRoundOff: s.enableRoundOff,
            });
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: companyForm,
          bank: bankForm,
          upi: upiForm,
          settings: settingsForm,
        }),
      });

      const json = await res.json();
      if (!json.success) {
        setMessage({ type: "error", text: json.error || "Failed to update settings" });
      } else {
        setMessage({ type: "success", text: "Settings and company profile updated successfully." });
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Failed to update settings" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Company & Billing Settings
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Configure company profile, GST tax details, bank account, UPI QR codes, and document numbering
            </p>
          </div>

          <Button
            onClick={handleSave}
            variant="brand"
            disabled={saving || loading}
            className="text-xs h-9 gap-2 w-full sm:w-auto shadow-sm"
          >
            <Check className="w-4 h-4" />
            <span>{saving ? "Saving Changes..." : "Save Settings"}</span>
          </Button>
        </div>

        {message && (
          <div
            className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
              message.type === "success"
                ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                : "bg-rose-50 border border-rose-200 text-rose-800"
            }`}
          >
            {message.type === "success" ? (
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* MOBILE APP DOWNLOAD SECTION */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-4 sm:p-7 border border-slate-800 shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 via-rose-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 p-2 flex items-center justify-center shrink-0 shadow-md">
                <Image
                  src="/logos/main-logo.png"
                  alt="UG App Emblem"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base sm:text-lg font-black tracking-tight text-white">
                    Ultimate Graphics Mobile App
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                    Android APK (v1.0.0)
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-400 bg-white/5">
                    4.8 MB
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Make identical desktop-format quotations & GST tax invoices anywhere from your phone.
                  Includes native 1-tap Print / Save-as-PDF, instant WhatsApp sharing, and camera uploads for site inspections.
                </p>

                <div className="pt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Printer className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Native A4 PDF & Print</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>WhatsApp Bill Share</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>100% GST Compliant</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-2 w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
              <a
                href="/downloads/UG-ERP.apk"
                download="Ultimate-Graphics-ERP.apk"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-rose-500 to-orange-500 text-white font-bold text-sm shadow-lg hover:opacity-95 transition-all transform hover:scale-[1.02] active:scale-[0.98] text-center w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download Android APK</span>
              </a>
              <span className="text-[10px] text-center text-slate-400">
                Compatible with all Android phones (7.0+)
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* SECTION 1: BRAND IDENTITY & LOGOS */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="py-3 sm:py-4 px-4 sm:px-6 border-b border-slate-100">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span>Brand Identity & Official Assets</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Official Bill Lockup (U | Ultimate Graphics)
                  </div>
                  <div className="p-3 bg-white rounded-xl shadow-xs border border-slate-100 flex items-center justify-center min-h-[70px] w-full">
                    <Image
                      src="/logos/bill-lockup-logo.png"
                      alt="UG Bill Lockup Logo"
                      width={260}
                      height={50}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <span className="text-[11px] text-slate-500 mt-2.5 font-mono">
                    /logos/bill-lockup-logo.png
                  </span>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Official Monogram Symbol (U)
                  </div>
                  <div className="p-3 bg-white rounded-xl shadow-xs border border-slate-100 flex items-center justify-center min-h-[70px] w-full">
                    <Image
                      src="/logos/symbol-logo.png"
                      alt="UG Symbol Logo"
                      width={70}
                      height={40}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <span className="text-[11px] text-slate-500 mt-2.5 font-mono">
                    /logos/symbol-logo.png
                  </span>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Official Typography Banner
                  </div>
                  <div className="p-3 bg-white rounded-xl shadow-xs border border-slate-100 flex items-center justify-center min-h-[70px] w-full">
                    <Image
                      src="/logos/bill-logo.png"
                      alt="UG Banner Logo"
                      width={200}
                      height={40}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <span className="text-[11px] text-slate-500 mt-2.5 font-mono">
                    /logos/bill-logo.png
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SECTION 2: COMPANY PROFILE & GST */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="py-4 px-6 border-b border-slate-100">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Building2 className="w-4 h-4 text-cyan-600" />
                <span>Company Registration & GST Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Trading Name *
                  </label>
                  <Input
                    value={companyForm.name}
                    onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Legal / Registered Entity Name *
                  </label>
                  <Input
                    value={companyForm.legalName}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, legalName: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Business Tagline
                  </label>
                  <Input
                    value={companyForm.tagline}
                    onChange={(e) => setCompanyForm({ ...companyForm, tagline: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    GSTIN (15 Digits) *
                  </label>
                  <Input
                    value={companyForm.gstin}
                    onChange={(e) =>
                      setCompanyForm({
                        ...companyForm,
                        gstin: e.target.value.toUpperCase(),
                      })
                    }
                    className="font-mono uppercase font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    State Name *
                  </label>
                  <Input
                    value={companyForm.state}
                    onChange={(e) => setCompanyForm({ ...companyForm, state: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    State Code (GST Jurisdiction Code) *
                  </label>
                  <Input
                    value={companyForm.stateCode}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, stateCode: e.target.value })
                    }
                    className="font-mono font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Registered Workshop & Office Address *
                  </label>
                  <Textarea
                    rows={2}
                    value={companyForm.address}
                    onChange={(e) =>
                      setCompanyForm({ ...companyForm, address: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    City *
                  </label>
                  <Input
                    value={companyForm.city}
                    onChange={(e) => setCompanyForm({ ...companyForm, city: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Pincode *
                  </label>
                  <Input
                    value={companyForm.pincode}
                    onChange={(e) => setCompanyForm({ ...companyForm, pincode: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Billing Phone *
                  </label>
                  <Input
                    value={companyForm.phone}
                    onChange={(e) => setCompanyForm({ ...companyForm, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Billing Email *
                  </label>
                  <Input
                    type="email"
                    value={companyForm.email}
                    onChange={(e) => setCompanyForm({ ...companyForm, email: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SECTION 3: BANKING & UPI */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="py-4 px-6 border-b border-slate-100">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-600" />
                <span>Banking Settlements & UPI Payment QR</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Account Holder Name *
                  </label>
                  <Input
                    value={bankForm.accountHolder}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, accountHolder: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Bank Name *
                  </label>
                  <Input
                    value={bankForm.bankName}
                    onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Account Number *
                  </label>
                  <Input
                    value={bankForm.accountNumber}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, accountNumber: e.target.value })
                    }
                    className="font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    IFSC Code *
                  </label>
                  <Input
                    value={bankForm.ifsc}
                    onChange={(e) =>
                      setBankForm({ ...bankForm, ifsc: e.target.value.toUpperCase() })
                    }
                    className="font-mono uppercase font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Branch Name & Location
                  </label>
                  <Input
                    value={bankForm.branch}
                    onChange={(e) => setBankForm({ ...bankForm, branch: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Official Business UPI ID *
                  </label>
                  <Input
                    value={upiForm.upiId}
                    onChange={(e) => setUpiForm({ ...upiForm, upiId: e.target.value })}
                    className="font-mono font-bold text-cyan-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    UPI Payee Name
                  </label>
                  <Input
                    value={upiForm.payeeName}
                    onChange={(e) => setUpiForm({ ...upiForm, payeeName: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* SECTION 4: DOCUMENT PREFIXES & NUMBERING */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="py-4 px-6 border-b border-slate-100">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-cyan-600" />
                <span>Document Numbering Sequences & Default Terms</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Quotation Prefix
                  </label>
                  <Input
                    value={settingsForm.quotationPrefix}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        quotationPrefix: e.target.value.toUpperCase(),
                      })
                    }
                    className="font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Proforma Prefix
                  </label>
                  <Input
                    value={settingsForm.proformaPrefix}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        proformaPrefix: e.target.value.toUpperCase(),
                      })
                    }
                    className="font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Tax Invoice Prefix
                  </label>
                  <Input
                    value={settingsForm.invoicePrefix}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        invoicePrefix: e.target.value.toUpperCase(),
                      })
                    }
                    className="font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Financial Year
                  </label>
                  <Input
                    value={settingsForm.financialYear}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        financialYear: e.target.value,
                      })
                    }
                    className="font-mono font-bold"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Default Payment Terms
                  </label>
                  <Input
                    value={settingsForm.defaultPaymentTerms}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        defaultPaymentTerms: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Default Terms & Commercial Conditions
                  </label>
                  <Textarea
                    rows={4}
                    value={settingsForm.defaultTerms}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        defaultTerms: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </AppShell>
  );
}

