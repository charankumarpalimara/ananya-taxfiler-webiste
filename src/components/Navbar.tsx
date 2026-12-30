"use client";

import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, Mail, Phone, ChevronDown, ChevronRight, ChevronLeft, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRegisterModal } from "../context/RegisterModalContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { openRegisterModal } = useRegisterModal();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  const handleNavClick = (e, path) => {
    if (!path) return;
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (path.startsWith("#")) {
      if (pathname !== "/") {
        navigate("/" + path);
      } else {
        document.querySelector(path)?.scrollIntoView({ behavior: "smooth" });
      }
    } else if (path.includes("#")) {
      const [basePath, hash] = path.split("#");
      const targetPath = basePath || "/";
      if (pathname !== targetPath) {
        navigate(path);
      } else {
        const elem = document.getElementById(hash);
        if (elem) {
          elem.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          window.scrollTo(0, 0);
        }
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  const navLinks: { name: string; path: string; dropdown?: { name: string; path: string; desc?: string }[] }[] = [
    // { name: "Home", path: "#home" },
    { name: "About", path: "/about" },
    {
      name: "Services",
      path: "/services",
    },

    { name: "Bookkeeping", path: "/bookkeeping" },
    { name: "Payroll", path: "/payroll" },
    { name: "Taxes", path: "/taxes" },
    { name: "Forms", path: "/forms" },
    { name: "Industries", path: "/industries" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50">

      {/* ── Top Info Bar ──────────────────────────────────── */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-brand-purple border-b border-white/10 overflow-hidden hidden md:block"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-2 text-[12px] font-medium text-white/80">
              <div className="flex items-center gap-6">
                <a href="mailto:info@ananyataxco.com" className="flex items-center gap-1.5 hover:text-brand-orange transition-colors">
                  <Mail className="w-3 h-3 text-brand-orange" />
                  info@ananyataxco.com
                </a>
                <a href="tel:+13348404241" className="flex items-center gap-1.5 hover:text-brand-orange transition-colors">
                  <Phone className="w-3 h-3 text-brand-orange" />
                  +1 (334) 840-4241
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main Nav Bar ──────────────────────────────────── */}
      <div className={`transition-all duration-300 ${isScrolled
        ? "bg-white backdrop-blur-xl border-b border-black/5 shadow-sm"
        : "bg-white backdrop-blur-md border-b border-black/5"
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-300 ${isScrolled ? "py-3" : "py-4"}`}>

            {/* Logo */}
            <a href="/" onClick={(e) => handleNavClick(e, "#home")} className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              <img
                src="/logo.webp"
                alt="Ananya Tax Co Logo"
                className="h-11 sm:h-13 w-auto object-contain rounded-xl shadow-xs group-hover:scale-105 transition-transform duration-300"
              />
              {/* <div className="flex flex-col">
                <span className="font-semibold text-base sm:text-lg font-heading tracking-tight text-brand-primary leading-tight">
                  ANANYA <span className="text-brand-orange">TAX CO</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold text-text-light uppercase tracking-wider leading-none">
                  Bookkeeping • Payroll • Taxes
                </span>
              </div> */}
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 font-sans">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.name} className="relative group">
                    <button
                      type="button"
                      onClick={(e) => link.path && handleNavClick(e, link.path)}
                      onMouseEnter={() => setOpenDropdown(link.name)}
                      onMouseLeave={() => setOpenDropdown(null)}
                      className="flex items-center gap-1 px-2.5 xl:px-4 py-2 rounded-xl text-xs xl:text-sm font-semibold text-text-mid hover:text-brand-purple hover:bg-brand-purple/5 transition-all cursor-pointer whitespace-nowrap"
                    >
                      {link.name}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    {/* Dropdown */}
                    <div
                      onMouseEnter={() => setOpenDropdown(link.name)}
                      onMouseLeave={() => setOpenDropdown(null)}
                      className={`absolute top-full left-0 pt-2 z-50 transition-all duration-200 ${openDropdown === link.name
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 translate-y-2 pointer-events-none"
                        }`}
                    >
                      <div className="bg-white border border-black/5 rounded-2xl shadow-2xl w-[520px] max-h-[75vh] overflow-y-auto p-3 grid grid-cols-2 gap-1">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.path}
                            onClick={(e) => handleNavClick(e, item.path)}
                            className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-text-mid hover:text-brand-purple hover:bg-brand-purple/5 transition-all"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                            <span className="truncate">{item.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className="px-2.5 xl:px-4 py-2 rounded-xl text-xs xl:text-sm font-semibold text-text-mid hover:text-brand-purple hover:bg-brand-purple/5 transition-all whitespace-nowrap"
                  >
                    {link.name}
                  </a>
                )
              )}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3 font-sans shrink-0">
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="px-4 py-2 bg-brand-purple text-white font-semibold rounded-xl text-xs sm:text-sm shadow-md hover:bg-brand-purple-light transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-brand-orange" />
                    <span>My Dashboard</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => openRegisterModal(1)}
                  className="btn-orange text-xs xl:text-sm !px-5 xl:!px-6 !py-2.5 cursor-pointer shrink-0 select-none relative z-10 flex items-center gap-1.5 font-heading"
                >
                  <span>Register</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              className="lg:hidden p-2 text-brand-purple cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ───────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-black/5 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.dropdown ? (
                    <div className="space-y-3">
                      <p className="text-[9px] font-semibold text-brand-orange/60 uppercase tracking-[0.2em] font-heading flex items-center gap-2">
                        <span className="w-4 h-[1px] bg-brand-orange/20"></span>
                        {link.name}
                      </p>
                      <div className="flex flex-col gap-2 pl-2">
                        {link.dropdown.map((item) => (
                          <a
                            key={item.name}
                            href={item.path}
                            onClick={(e) => handleNavClick(e, item.path)}
                            className="text-text-dark font-semibold text-md py-1 hover:text-brand-purple transition-all font-heading flex items-center justify-between group"
                          >
                            {item.name}
                            <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-orange" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a
                      href={link.path}
                      onClick={(e) => handleNavClick(e, link.path)}
                      className="block text-brand-purple font-semibold text-lg hover:text-brand-orange transition-all font-heading"
                    >
                      {link.name}
                    </a>
                  )}
                </motion.div>
              ))}

              <div className="pt-6 border-t border-black/10 flex flex-col gap-4">
                {isAuthenticated ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate("/dashboard");
                      }}
                      className="w-full bg-brand-purple text-white font-semibold py-3.5 rounded-2xl shadow-xl flex items-center justify-center gap-2 font-heading text-md cursor-pointer"
                    >
                      <User className="w-4 h-4 text-brand-orange" />
                      <span>My Client Dashboard</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        logout();
                      }}
                      className="w-full bg-slate-100 text-slate-700 font-semibold py-3 rounded-2xl flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      openRegisterModal(1);
                    }}
                    className="w-full btn-orange font-semibold py-3.5 rounded-2xl shadow-xl flex items-center justify-center gap-2 font-heading text-base cursor-pointer"
                  >
                    <span>Register</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
