"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Receipt,
  Plus,
  Users,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      isActive: pathname === "/dashboard",
    },
    {
      name: "Bills",
      href: "/documents",
      icon: Receipt,
      isActive: pathname.startsWith("/documents") && !pathname.includes("/new"),
    },
    {
      name: "New Bill",
      href: "/documents/new?type=TAX_INVOICE",
      icon: Plus,
      isCenter: true,
      isActive: pathname.includes("/documents/new"),
    },
    {
      name: "Customers",
      href: "/customers",
      icon: Users,
      isActive: pathname.startsWith("/customers"),
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
      isActive: pathname.startsWith("/settings"),
    },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/80 px-2 py-1.5 safe-area-pb shadow-2xl print:hidden">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          if (item.isCenter) {
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex flex-col items-center -mt-5 group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 via-rose-500 to-orange-400 p-0.5 shadow-lg shadow-cyan-950/60 group-hover:scale-105 active:scale-90 transition-all duration-150">
                  <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-white">
                    <Plus className="w-6 h-6 text-cyan-400 group-hover:rotate-90 transition-transform duration-300" />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-cyan-400 mt-1">
                  New Bill
                </span>
              </Link>
            );
          }

          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center py-1 px-2.5 rounded-lg transition-all active:scale-90 duration-150",
                item.isActive
                  ? "text-cyan-400 font-semibold"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              <div className="relative">
                <Icon
                  className={cn(
                    "w-5 h-5 transition-transform duration-200",
                    item.isActive && "text-cyan-400 scale-110"
                  )}
                />
                {item.isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse" />
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
