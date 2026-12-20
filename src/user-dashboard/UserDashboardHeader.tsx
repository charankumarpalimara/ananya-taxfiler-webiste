import { useState, useEffect, useRef } from "react";
import { Menu, Bell, ChevronDown, User, LogOut, X } from "lucide-react";
import { resolveImageUrl } from "../utils/imageUrl";

export interface UserDashboardHeaderProps {
  displayName: string;
  userEmail?: string;
  userImage?: string;
  setIsMobileOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function UserDashboardHeader({
  displayName,
  userEmail,
  userImage,
  setIsMobileOpen,
  setActiveTab,
  onLogout,
}: UserDashboardHeaderProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setImgError(false);
  }, [userImage]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProfileOpen(false);
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const avatarUrl = !imgError ? resolveImageUrl(userImage) : "";

  return (
    <header className="h-16 sticky top-0 z-30 bg-white border-b border-border-subtle px-4 sm:px-6 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 text-text-mid hover:text-text-dark rounded-sm hover:bg-bg-light transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-text-dark leading-tight">
            {formattedDate}
          </span>
          <span className="text-xs text-text-light tabular-nums leading-tight mt-0.5">
            {formattedTime}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications Dropdown */}
        <div className="relative" ref={notificationsRef}>
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            className={`p-2 rounded-sm border transition-all relative cursor-pointer ${
              notificationsOpen
                ? "bg-bg-subtle border-brand-accent/40 text-brand-accent"
                : "bg-bg-light hover:bg-bg-subtle border-border-subtle text-text-mid hover:text-brand-accent"
            }`}
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-sm border border-border-subtle shadow-xl z-40 overflow-hidden">
              <div className="px-4 py-3 bg-bg-light border-b border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-brand-accent" />
                  <span className="text-sm font-medium text-text-dark">Notifications</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(false)}
                  className="p-1 rounded-sm text-text-light hover:text-text-dark hover:bg-bg-subtle transition-colors cursor-pointer"
                  aria-label="Close notifications"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="px-5 py-8 text-center space-y-2">
                <div className="w-10 h-10 rounded-sm bg-bg-light border border-border-subtle text-brand-accent flex items-center justify-center mx-auto">
                  <Bell className="w-4 h-4" />
                </div>
                <p className="text-xs font-medium text-text-dark">No new notifications</p>
                <p className="text-[11px] text-text-light leading-relaxed">
                  Tax return updates, document reviews, and appointment alerts will appear here.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative pl-2 border-l border-border-subtle" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotificationsOpen(false);
            }}
            className="flex items-center gap-2.5 px-2 py-1.5 rounded-sm hover:bg-bg-light transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-sm bg-brand-accent text-white font-medium text-xs flex items-center justify-center shadow-xs overflow-hidden shrink-0">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                displayName[0]?.toUpperCase() || "U"
              )}
            </div>
            <div className="hidden lg:block text-left leading-tight">
              <p className="text-sm font-medium text-text-dark">{displayName}</p>
              <p className="text-xs text-text-light">{userEmail || "Client Portal"}</p>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-text-light transition-transform duration-200 ${
                profileOpen ? "rotate-180 text-brand-accent" : ""
              }`}
            />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-60 bg-white rounded-sm border border-border-subtle shadow-xl z-40 overflow-hidden">
              <div className="px-4 py-3 bg-bg-light border-b border-border-subtle flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-sm bg-brand-accent text-white flex items-center justify-center font-medium text-sm shrink-0 overflow-hidden">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    displayName[0]?.toUpperCase() || "U"
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-dark truncate">{displayName}</p>
                  <p className="text-xs text-text-mid truncate">{userEmail || ""}</p>
                </div>
              </div>
              <div className="p-1.5 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("profile");
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-sm text-xs font-medium text-text-dark hover:bg-bg-light hover:text-brand-accent transition-colors cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 text-brand-accent" />
                  Profile
                </button>
                <div className="border-t border-border-subtle my-1" />
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-sm text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
