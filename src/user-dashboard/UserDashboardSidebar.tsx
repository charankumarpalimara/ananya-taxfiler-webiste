"use client";

import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, User, ShieldCheck, FileText, UploadCloud, Calendar,
  Share2, Clock, DollarSign, FileCheck, Bell, Headset, LogOut, X, ChevronRight, Briefcase
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function UserDashboardSidebar({
  activeTab,
  setActiveTab,
  isMobileOpen,
  setIsMobileOpen
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  const navGroups = [
    {
      title: "Core Portal",
      items: [
        { id: "dashboard-home", label: "Dashboard Home", icon: LayoutDashboard },
        { id: "account-info", label: "Account Info Wizard", icon: Briefcase },
      ]
    },
    {
      title: "Tax Management",
      items: [
        { id: "upload", label: "Upload Documents", icon: UploadCloud },
        { id: "status", label: "Filing Status Tracker", icon: Clock },
        { id: "tax-summary", label: "Tax Summary & History", icon: FileText },
        { id: "tax-refund", label: "Tax Refund Tracker", icon: DollarSign },
        { id: "reports", label: "Final Reports", icon: FileCheck },
      ]
    },
    {
      title: "Services & Rewards",
      items: [
        { id: "scheduling", label: "Schedule Consultation", icon: Calendar },
        { id: "referrals", label: "Referral Program", icon: Share2 },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "support", label: "Support & Tickets", icon: Headset },
      ]
    }
  ];

  const displayName = user?.fullName || user?.firstName ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : user?.email || "Taxpayer Portal";

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-white text-text-dark border-r border-border-subtle flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 overflow-y-auto select-none ${isMobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {/* Top Header & Branding */}
        <div>
          <div className="h-20 px-5 border-b border-border-subtle flex items-center justify-between sticky top-0 bg-white z-10">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/latest-logo.jpeg"
                alt="Ananya Tax Co Logo"
                className="h-9 w-auto object-contain rounded-xl shadow-xs border border-amber-200/80 group-hover:scale-105 transition-transform duration-200"
              />
              <div>
                <span className="font-semibold text-base tracking-wide text-brand-primary block font-heading">
                  ANANYA TAX CO
                </span>
                <span className="text-[11px] tracking-widest uppercase font-medium text-brand-accent block -mt-0.5">
                  Client Portal
                </span>
              </div>
            </Link>

            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-1.5 text-text-light hover:text-brand-primary rounded-sm hover:bg-bg-light transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="py-6 px-3 space-y-1.5 font-sans">
            {navGroups.map((group, idx) => (
              <div key={idx} className={idx > 0 ? "pt-4 space-y-1.5" : "space-y-1.5"}>
                <div className="px-3 pb-1 text-[11px] font-semibold text-text-light uppercase tracking-widest">
                  {group.title}
                </div>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-md text-[13.5px] font-semibold transition-all duration-200 cursor-pointer ${isActive
                        ? "bg-brand-accent text-white shadow-md shadow-brand-accent/25"
                        : "text-text-mid hover:text-brand-accent hover:bg-brand-accent/10"
                        }`}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Icon className={`w-[18px] h-[18px] shrink-0 ${isActive ? "text-white" : "text-brand-accent"}`} />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-80 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom User Info & Logout */}
        <div className="p-4 border-t border-border-subtle space-y-2.5 bg-white sticky bottom-0">
          {/* <div className="flex items-center gap-2.5 p-2.5 rounded-sm bg-bg-light border border-border-subtle">
            <div className="w-8 h-8 rounded-sm bg-brand-accent text-white font-medium text-xs flex items-center justify-center font-heading shrink-0 shadow-xs">
              {displayName[0]?.toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-medium text-text-dark truncate">{displayName}</div>
              <div className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified Taxpayer</span>
              </div>
            </div>
          </div> */}

          <button
            onClick={handleSignOut}
            className="w-full py-2 px-3 rounded-sm bg-bg-light hover:bg-rose-50 text-text-mid hover:text-rose-600 text-xs font-medium transition-all flex items-center justify-center gap-2 cursor-pointer border border-border-subtle"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
