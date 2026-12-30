"use client";

import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  BookOpen,
  Receipt,
  Calculator,
  Home,
  Building2,
  Send,
  ShieldCheck,
  ChevronRight,
  FileText
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  const handleNavClick = (e, path) => {
    if (path.startsWith("/#") || path.startsWith("#")) {
      e.preventDefault();
      const targetId = path.replace("/", "");
      if (pathname !== "/") {
        navigate("/" + targetId);
        setTimeout(() => {
          document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const links = {
    services: [
      { name: "All Services", path: "/services", icon: BookOpen },
      { name: "Tax Forms & Hub", path: "/forms", icon: FileText },
      { name: "Bookkeeping", path: "/bookkeeping", icon: BookOpen },
      { name: "Payroll", path: "/payroll", icon: Receipt },
      { name: "Tax Services", path: "/taxes", icon: Calculator },
    ],
    company: [
      { name: "Home", path: "/", icon: Home },
      { name: "About Us", path: "/about", icon: Building2 },
      { name: "Contact", path: "/contact", icon: Send },
    ],
  };

  return (
    <div className="w-full">
      {/* ── Pre-Footer Consultation CTA Banner (Attached Directly Above Footer, Full Width) ── */}
      <section className="relative w-full h-[180px] sm:h-[210px] md:h-[250px] lg:h-[280px] xl:h-[300px] overflow-hidden bg-[#071626] flex items-center">
        {/* Background Image */}
        <img
          src="/footer-image-without-text.png"
          alt="Need Real-Time Information? Get a Free Consultation Today! | Ananya Tax Co"
          className="absolute inset-0 w-full h-full object-cover object-[center_80%] block"
          loading="lazy"
        />

        {/* Ambient Overlay for enhanced contrast across all screens */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60 pointer-events-none" />

        {/* Foreground Content (Centered) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-base sm:text-xl md:text-2xl lg:text-[28px] font-medium text-white tracking-tight leading-[1.4] sm:leading-[1.45] lg:leading-[1.5] font-heading mb-3 sm:mb-4 text-center">
              Need Real-Time Information? <br className="hidden sm:inline" />
              Get a Free Consultation Today!
            </h2>

            <div className="flex justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-brand-primary bg-[#F5B838] hover:bg-[#F5A623] active:scale-[0.98] transition-all duration-300 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl hover:scale-[1.02] cursor-pointer group"
                title="Get a Free Consultation Today | Ananya Tax Co"
              >
                <span>Get a Free Consultation Today</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Footer ── */}
      <footer className="bg-gradient-to-b from-[#FDFBF7] via-[#FFFDF9] to-[#F7F4EB] relative overflow-hidden text-slate-800 pt-16 sm:pt-7 pb-8 border-t border-amber-200/80">
        {/* Ambient Glow Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-primary/5 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-8">

            {/* Brand Col (5 cols on lg) */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
                <img
                  src="/logo.webp"
                  alt="Ananya Tax Co Logo"
                  className="h-14 w-auto object-contain rounded-2xl shadow-sm border border-amber-200/80 group-hover:scale-105 transition-all duration-300 bg-white"
                />
                <div className="flex flex-col">
                  <span className="font-semibold text-xl font-heading tracking-tight text-brand-primary leading-tight">
                    ANANYA <span className="text-brand-accent">TAX CO</span>
                  </span>
                  <span className="text-[11px] font-medium text-text-light uppercase tracking-widest leading-none mt-1">
                    Bookkeeping • Payroll • Taxes
                  </span>
                </div>
              </Link>
              <p className="text-text-mid text-sm leading-relaxed mb-6 font-sans max-w-sm">
                Professional accounting, payroll, and tax services designed to simplify your finances and help your business grow with confidence.
              </p>

              {/* Trust badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-brand-primary text-xs font-semibold shadow-xs">
                <ShieldCheck className="w-4 h-4 text-brand-accent" />
                <span>100% Secure & IRS Compliant</span>
              </div>
            </div>

            {/* Services Links (2 cols on lg) */}
            <div className="lg:col-span-2">
              <h3 className="text-base font-medium text-brand-primary mb-6 font-heading flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent" />
                Services
              </h3>
              <ul className="space-y-3">
                {links.services.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="group flex items-center gap-3 p-2 -ml-2 rounded-xl hover:bg-amber-500/10 transition-all text-text-mid hover:text-brand-primary text-sm font-sans"
                      >
                        <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all duration-200 shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="font-medium group-hover:translate-x-0.5 transition-transform">{link.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Company Links (2 cols on lg) */}
            <div className="lg:col-span-2">
              <h3 className="text-base font-medium text-brand-primary mb-6 font-heading flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent" />
                Company
              </h3>
              <ul className="space-y-3">
                {links.company.map((link) => {
                  const Icon = link.icon;
                  const isAnchor = link.path.startsWith("/#") || link.path.startsWith("#");
                  return (
                    <li key={link.name}>
                      {isAnchor ? (
                        <a
                          href={link.path}
                          onClick={(e) => handleNavClick(e, link.path)}
                          className="group flex items-center gap-3 p-2 -ml-2 rounded-xl hover:bg-amber-500/10 transition-all text-text-mid hover:text-brand-primary text-sm font-sans"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all duration-200 shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-medium group-hover:translate-x-0.5 transition-transform">{link.name}</span>
                        </a>
                      ) : (
                        <Link
                          to={link.path}
                          className="group flex items-center gap-3 p-2 -ml-2 rounded-xl hover:bg-amber-500/10 transition-all text-text-mid hover:text-brand-primary text-sm font-sans"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all duration-200 shrink-0">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className="font-medium group-hover:translate-x-0.5 transition-transform">{link.name}</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Contact Col (4 cols on lg) */}
            <div className="lg:col-span-4">
              <h3 className="text-base font-medium text-brand-primary mb-6 font-heading flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent" />
                Get In Touch
              </h3>
              <ul className="space-y-3.5">
                <li>
                  <a
                    href="https://www.google.com/maps/place/6609+Firefly+Ln,+Montgomery,+AL+36116"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 p-2.5 -ml-2.5 rounded-2xl hover:bg-white border border-transparent hover:border-amber-200/80 transition-all text-text-mid hover:text-brand-primary"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all shrink-0 mt-0.5 shadow-xs">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-sans leading-relaxed">
                      <span className="block text-brand-primary font-semibold mb-0.5">Montgomery Office</span>
                      <span className="text-text-mid group-hover:text-text-dark">
                        6609 Firefly Lane<br />
                        Taylor Lakes Community<br />
                        Montgomery, AL 36116
                      </span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="tel:+13348404241"
                    className="group flex items-center gap-3 p-2.5 -ml-2.5 rounded-2xl hover:bg-white border border-transparent hover:border-amber-200/80 transition-all text-text-mid hover:text-brand-primary"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all shrink-0 shadow-xs">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-sans">
                      <span className="block text-[11px] uppercase tracking-wider font-semibold text-brand-accent">Call Us Directly</span>
                      <span className="text-brand-primary font-semibold">+1 (334) 840-4241</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="mailto:info@ananyataxco.com"
                    className="group flex items-center gap-3 p-2.5 -ml-2.5 rounded-2xl hover:bg-white border border-transparent hover:border-amber-200/80 transition-all text-text-mid hover:text-brand-primary"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-all shrink-0 shadow-xs">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-sans">
                      <span className="block text-[11px] uppercase tracking-wider font-semibold text-brand-accent">Email Us</span>
                      <span className="text-brand-primary font-semibold">info@ananyataxco.com</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-amber-200/80 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-light text-xs font-sans text-center md:text-left">
              © {currentYear} <span className="text-brand-primary font-semibold">Ananya Tax Co</span>. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-text-light font-sans">
              <Link to="/privacy" className="hover:text-brand-accent transition-colors">Privacy Policy</Link>
              <span className="w-1 h-1 rounded-full bg-amber-300" />
              <Link to="/terms" className="hover:text-brand-accent transition-colors">Terms &amp; Conditions</Link>
              <span className="w-1 h-1 rounded-full bg-amber-300" />
              <Link to="/glba" className="hover:text-brand-accent transition-colors">GLBA Notice</Link>
              <span className="w-1 h-1 rounded-full bg-amber-300" />
              <Link to="/do-not-sell" className="hover:text-brand-accent transition-colors">Do Not Sell</Link>
              <span className="w-1 h-1 rounded-full bg-amber-300" />
              <Link to="/security" className="hover:text-brand-accent transition-colors">Security</Link>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

