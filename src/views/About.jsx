"use client";

import AboutSection from "../components/About";
import Testimonials from "../components/Testimonials";
import SEO from "../components/SEO";

export default function About() {
  return (
    <div className="min-h-screen bg-white pt-20 sm:pt-24 md:pt-28">
      <SEO
        title="About Us | Ananya Tax Co - Trusted CPA Tax, Bookkeeping & Payroll Services"
        description="Learn about Ananya Tax Co, our mission, certified CPA team, and 15+ years of financial expertise simplifying taxes, bookkeeping, and payroll across North America."
        keywords="About Ananya Tax Co, CPA firm story, certified public accountants, US tax experts, bookkeeping specialists, payroll team, company background, business values"
      />
      <AboutSection />
      <Testimonials />
    </div>
  );
}
