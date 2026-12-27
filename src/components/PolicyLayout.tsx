import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, Mail, Phone, MapPin, LucideIcon } from 'lucide-react';

export interface PolicySection {
  id: string;
  title: string;
  icon: LucideIcon;
  content: string[];
}

interface PolicyLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated?: string;
  sections: PolicySection[];
  extraContent?: React.ReactNode;
}

const POLICY_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'GLBA Privacy Notice', to: '/glba' },
  { label: 'Do Not Sell My Info', to: '/do-not-sell' },
  { label: 'Security Policy', to: '/security' },
];

export default function PolicyLayout({
  badge,
  title,
  subtitle,
  lastUpdated = 'December 2026',
  sections,
  extraContent,
}: PolicyLayoutProps) {
  const { pathname } = useLocation();

  return (
    <div className="bg-bg-light min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-br from-[#0D2344] via-[#123262] to-[#1D4A88] text-white pt-28 sm:pt-32 pb-14 sm:pb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>

          {/* <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-medium mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div> */}

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-tight text-white font-heading max-w-3xl">
            {title}
          </h1>
          <p className="text-slate-100 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <p className="text-sm text-slate-200 mt-4">
            Last Updated: <span className="font-semibold text-white">{lastUpdated}</span>
          </p>
        </div>
      </section>

      {/* Body Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Sidebar Navigation */}
          <aside className="lg:col-span-3 space-y-5 lg:sticky lg:top-28">
            {/* On This Page */}
            <div className="bg-white rounded-sm border border-amber-200/80 p-5 shadow-xs">
              <h2 className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary mb-3.5">
                On This Page
              </h2>
              <ul className="space-y-2.5 text-sm">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-slate-700 hover:text-brand-accent font-medium transition-colors leading-snug block"
                    >
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* All Policies Switcher */}
            <div className="bg-white rounded-sm border border-amber-200/80 p-5 shadow-xs">
              <h2 className="text-[13px] font-semibold uppercase tracking-wider text-brand-primary mb-3.5">
                Legal &amp; Compliance
              </h2>
              <ul className="space-y-1.5 text-sm">
                {POLICY_LINKS.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={`block px-3 py-2 rounded-sm transition-colors ${active
                          ? 'bg-brand-accent/10 text-brand-accent font-semibold border border-brand-accent/25'
                          : 'text-slate-700 font-medium hover:bg-bg-light hover:text-brand-primary'
                          }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Main Policy Content */}
          <div className="lg:col-span-9 space-y-6">
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="bg-white rounded-sm border border-amber-200/80 p-6 sm:p-7 shadow-xs scroll-mt-28"
                >
                  <div className="flex items-center gap-3 pb-4 mb-5 border-b border-amber-100">
                    <div className="w-10 h-10 rounded-sm bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl sm:text-[22px] font-semibold text-brand-primary font-heading">
                      {sec.title}
                    </h2>
                  </div>
                  <div className="space-y-4 text-[15px] sm:text-base text-slate-800 leading-7 font-normal">
                    {sec.content.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </article>
              );
            })}

            {extraContent}

            {/* Contact Card */}
            <div className="bg-white rounded-sm border border-amber-200/80 p-6 sm:p-7 shadow-xs">
              <h3 className="text-lg font-semibold text-brand-primary font-heading mb-2">
                Questions About This Policy?
              </h3>
              <p className="text-[15px] text-slate-700 leading-relaxed mb-5">
                If you have questions, requests, or compliance inquiries, please reach out to the Ananya Tax Co privacy and compliance team.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <a
                  href="mailto:info@ananyataxco.com"
                  className="flex items-center gap-2.5 p-3.5 rounded-sm bg-bg-light border border-amber-200/70 hover:border-brand-accent/40 transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                  <span className="font-semibold text-brand-primary truncate">info@ananyataxco.com</span>
                </a>
                <a
                  href="tel:+13348404241"
                  className="flex items-center gap-2.5 p-3.5 rounded-sm bg-bg-light border border-amber-200/70 hover:border-brand-accent/40 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                  <span className="font-semibold text-brand-primary">+1 (334) 840-4241</span>
                </a>
                <div className="flex items-center gap-2.5 p-3.5 rounded-sm bg-bg-light border border-amber-200/70">
                  <MapPin className="w-4 h-4 text-brand-accent shrink-0" />
                  <span className="font-medium text-slate-800 truncate">Montgomery, AL 36116</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
