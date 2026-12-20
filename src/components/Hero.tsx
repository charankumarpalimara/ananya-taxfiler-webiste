"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full pt-[77px] sm:pt-[85px] md:pt-[118px] pb-0 overflow-hidden bg-[#091E39] md:h-screen md:h-[100dvh] md:flex md:flex-col"
    >
      {/* ── Active Hero with Background Image & Foreground Content ── */}
      <div className="w-full h-full md:flex-1 md:min-h-0 relative overflow-hidden flex flex-col justify-center">
        {/* Background Image */}
        <img
          src="/hero-image.jpeg"
          alt="Tax & Business Consulting that Supports Your Vision - That's Our Job! | Ananya Tax Co"
          className="absolute inset-0 w-full h-full object-cover object-right sm:object-center block"
          loading="eager"
        />

        {/* Ambient Left Overlay for enhanced contrast on mobile & all viewports */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#091E39]/95 via-[#091E39]/80 sm:via-[#091E39]/50 to-transparent pointer-events-none" />

        {/* Content Container (Positioned on the Left over the dark wall) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 md:py-0">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl lg:max-w-2xl text-left"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.35] sm:leading-[1.38] lg:leading-[1.4] font-heading mb-4 sm:mb-6">
              Tax &amp; Business Consulting <br className="hidden sm:inline" />
              that Supports Your Vision
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl font-medium text-[#F5B838] font-heading mb-6 sm:mb-8">
              That’s Our Job!
            </p>

            <div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-brand-primary bg-[#F5B838] hover:bg-[#F5A623] active:scale-[0.98] transition-all duration-300 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl hover:scale-[1.02] cursor-pointer group"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 
      ========================================================================
      PREVIOUS HERO CONTENT (COMMENTED OUT AS REQUESTED — DO NOT REMOVE)
      ========================================================================
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="section-tag flex items-center gap-2 w-fit mx-auto lg:mx-0"
            >
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <span>Tax Filed in 24 Hours • Expert Consultation</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-brand-primary tracking-tight mb-8 leading-[1.1] font-heading">
              Expert <span className="text-brand-accent">& Your Trusted Partners</span> for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-green-light to-brand-secondary">
                U.S Tax & Accounting Services
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-text-mid mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Get your taxes filed accurately and on time with our expert Accountant's & CPA's support. 15+ years of experience in US and International tax compliance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                to="/contact"
                className="btn-primary"
              >
                Schedule Appointment
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/taxes"
                className="btn-secondary"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm font-medium text-text-light">
              {["No hidden fees", "Expert support", "100% Secure"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-[2rem] bg-white p-2 ">
              <img
                src="/images/ananya_tax_business_growth.png"
                alt="Ananya Tax & Business Growth"
                className="rounded-[1.5rem] w-full h-[500px] object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-8 bg-white border border-[#DCE6F2] p-5 rounded-2xl shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-accent/15 rounded-xl flex items-center justify-center text-brand-accent-dark">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <div className="text-brand-primary font-semibold text-sm font-heading">Tax Filed!</div>
                  <div className="text-text-light text-xs font-sans">Saved $4,280 this year</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
      */}
    </section>
  );
}

