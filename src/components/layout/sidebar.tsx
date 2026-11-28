"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FileCheck2,
  Receipt,
  FileSpreadsheet,
  Users,
  Package,
  CreditCard,
  BarChart3,
  Settings,
  ChevronDown,
  Smartphone,
  Download,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface NavSubItem {
  name: string;
  href: string;
  icon?: React.ElementType;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  subItems?: NavSubItem[];
}

const navigation: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    name: "Documents",
    href: "/documents",
    icon: FileText,
    subItems: [
      { name: "All Documents", href: "/documents" },
      { name: "Quotations", href: "/documents?type=QUOTATION", icon: FileCheck2 },
      { name: "Proforma Invoices", href: "/documents?type=PROFORMA_INVOICE", icon: FileSpreadsheet },
      { name: "GST Tax Invoices", href: "/documents?type=TAX_INVOICE", icon: Receipt },
    ],
  },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Products & Services", href: "/products-services", icon: Package },
  { name: "Payments", href: "/payments", icon: CreditCard },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export function Sidebar({ mobileOpen = false, setMobileOpen }: SidebarProps) {
  const pathname = usePathname();
  const [documentsOpen, setDocumentsOpen] = useState(true);

  const closeMobile = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  const navContent = (
    <div className="flex flex-col h-full select-none text-slate-300">
      {/* Brand Header */}
      <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
        <Link href="/dashboard" onClick={closeMobile} className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-sm ring-1 ring-white/10 group-hover:scale-105 transition-transform p-1">
            <Image
              src="/logos/main-logo.png"
              alt="UG Logo"
              width={36}
              height={36}
              className="object-contain"
              priority
            />
          </div>
          <div>
            <div className="font-bold text-white text-sm tracking-wide leading-tight flex items-center gap-1.5">
              <span>ULTIMATE</span>
              <span className="text-[10px] bg-gradient-to-r from-cyan-400 via-rose-400 to-orange-400 text-transparent bg-clip-text font-black">
                GRAPHICS
              </span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
              Billing Management
            </div>
          </div>
        </Link>

        {/* Mobile Close Button */}
        {setMobileOpen && (
          <button
            type="button"
            onClick={closeMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Close Menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-4 px-3 overflow-y-auto space-y-1">
        <div className="px-3 pb-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
          Menu
        </div>

        {navigation.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const hasChildren = Boolean(item.subItems && item.subItems.length > 0);

          if (hasChildren) {
            return (
              <div key={item.name} className="space-y-1">
                <button
                  type="button"
                  onClick={() => setDocumentsOpen(!documentsOpen)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 text-xs font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.name}</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 text-slate-400 transition-transform",
                      documentsOpen && "rotate-180"
                    )}
                  />
                </button>

                {documentsOpen && (
                  <div className="pl-6 pr-1 space-y-1 pt-0.5">
                    {item.subItems?.map((sub) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={closeMobile}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 text-xs rounded-md transition-colors",
                            isSubActive
                              ? "bg-gradient-to-r from-cyan-500/10 via-rose-500/10 to-orange-500/10 text-cyan-300 font-medium border-l-2 border-cyan-400 pl-2.5"
                              : "text-slate-400 hover:text-white hover:bg-slate-800/40"
                          )}
                        >
                          <span>{sub.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={closeMobile}
              className={cn(
                "flex items-center justify-between px-3 py-2.5 text-xs font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              )}
            >
              <div className="flex items-center gap-2.5">
                <item.icon
                  className={cn(
                    "w-4 h-4",
                    isActive ? "text-cyan-400" : "text-slate-400"
                  )}
                />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 text-[10px] bg-cyan-950 text-cyan-400 rounded border border-cyan-800 font-mono">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Mobile App Download Card */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/40">
        <a
          href="/downloads/UG-ERP.apk"
          download="Ultimate-Graphics-ERP.apk"
          className="group block p-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 hover:border-cyan-500/50 transition-all text-xs"
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5 text-white font-semibold">
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>Android App</span>
            </div>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold">
              APK
            </span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight mb-2">
            Create bills on-the-go with native print & WhatsApp.
          </p>
          <div className="flex items-center gap-1 text-[10px] text-cyan-400 font-bold group-hover:translate-x-0.5 transition-transform">
            <Download className="w-3 h-3" />
            <span>Download APK (4.8MB)</span>
          </div>
        </a>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Fixed Sidebar (HIDDEN ON SCREENS < LG) */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden lg:flex flex-col h-screen sticky top-0 text-slate-300 select-none z-30 app-sidebar print:hidden">
        {navContent}
      </aside>

      {/* 2. Mobile Drawer & Backdrop (VISIBLE ONLY ON MOBILE/TABLET WHEN OPENED) */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex print:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
            onClick={closeMobile}
          />
          {/* Slide-out Drawer Panel */}
          <div className="relative w-72 max-w-[85vw] bg-slate-900 h-full shadow-2xl border-r border-slate-800 flex flex-col z-10 animate-in slide-in-from-left duration-200">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
