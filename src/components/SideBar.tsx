import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function SideBar() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <div className={`fixed ${isScrolled ? 'right-0 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-0 group' : 'hidden'} `}>
      {/* Main panel */}
      <div className="bg-white flex flex-col items-center py-4 px-2.5 gap-5 rounded-l-2xl shadow-xl border border-black/5 border-r-0">

        {/* Home */}
        <a
          href="/"
          className="text-brand-purple hover:text-brand-orange transition-all hover:scale-110 flex items-center gap-1"
          title="Home"
        >
          <svg className="w-5 h-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </a>

        {/* Divider */}
        <div className="w-full h-px bg-black/5" />

        {/* Contact info tools */}
        <a
          href="tel:+13348404241"
          className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange hover:bg-brand-orange hover:text-white transition-all hover:scale-105"
          title="Call Us"
        >
          <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>

        <a
          href="mailto:info@ananyataxco.com"
          className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white transition-all hover:scale-105"
          title="Email Us"
        >
          <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </a>

      </div>

      {/* Floating CTA Text */}
      <div className="absolute right-full top-1/2 -translate-y-1/2 pr-4 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none translate-x-4 group-hover:translate-x-0">
        <div className="bg-brand-purple text-white text-sm font-semibold py-2 px-4 rounded-xl shadow-lg whitespace-nowrap font-sans">
          Need Help?
        </div>
      </div>
    </div>
  );
}
