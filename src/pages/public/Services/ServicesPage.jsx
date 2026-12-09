import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  MonitorPlay,
  Building2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { SERVICE_CONTAINERS, ALL_SERVICES } from "../../../data/servicesData";
import ServiceCard from "../../../features/services/ServiceCard";

const DOCK_ICONS = {
  "home-tutoring": Home,
  "online-education": MonitorPlay,
  "coaching-directories": Building2,
  "smart-payment-gateway": ShieldCheck,
};

export default function ServicesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dockEntered, setDockEntered] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setDockEntered(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleSelectService = (serviceId, idx) => {
    setActiveIndex(idx);
    const el = document.getElementById(serviceId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleCycleDock = (direction) => {
    const nextIndex =
      (activeIndex + direction + ALL_SERVICES.length) % ALL_SERVICES.length;
    handleSelectService(ALL_SERVICES[nextIndex].id, nextIndex);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 overflow-x-hidden">
      {/* 1. BRIGHT VISUAL HERO BANNER */}
      <section className="relative w-full min-h-[540px] sm:min-h-[600px] flex items-center overflow-hidden bg-slate-900">
        <img
          src="/images/services/hero-banner.png"
          alt="FeeFlex Learning & Fee Protection Ecosystem"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/55 to-slate-900/15" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-16 pb-36 sm:pb-44">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              FeeFlex Ecosystem & Services
            </p>

            <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12] drop-shadow-sm">
              Choose the right way to learn & pay smart
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-100 leading-relaxed drop-shadow-sm">
              From 1-on-1 home tutors and interactive live classrooms to verified coaching directories and milestone-protected tuition escrow—everything works together seamlessly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectService("home-tutoring", 0)}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 hover:bg-amber-300 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                Explore Services
              </button>
              <Link
                to="/tutors"
                className="inline-flex items-center gap-2 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIGHT OVERLAPPING SERVICE DOCK (Slides in from right on page open) */}
      <section className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-28">
        <div
          className={`rounded-2xl bg-white/95 backdrop-blur-xl text-slate-900 shadow-2xl shadow-slate-900/15 border border-slate-200/80 p-6 sm:p-8 lg:px-10 transform transition-all duration-700 ease-out ${
            dockEntered
              ? "translate-x-0 opacity-100"
              : "translate-x-28 opacity-0"
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left Dock Title */}
            <div className="lg:max-w-[230px] shrink-0">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                4 Core Pillars
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold leading-snug text-slate-900">
                Best platform to learn & trust
              </h2>
            </div>

            {/* Right Interactive Colored Tiles (Clean, No Border Ring or Pillar Number) */}
            <div className="flex items-center gap-2.5 sm:gap-3.5 flex-1 justify-between lg:justify-end">
              <button
                type="button"
                onClick={() => handleCycleDock(-1)}
                aria-label="Previous service"
                className="hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full">
                {ALL_SERVICES.map((service, idx) => {
                  const Icon = DOCK_ICONS[service.id] || Sparkles;

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleSelectService(service.id, idx)}
                      className={`group relative flex flex-col items-center justify-center rounded-xl px-3 py-5 sm:py-6 text-center border-0 outline-none focus:outline-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer ${service.dockBg} ${service.dockHover}`}
                    >
                      <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-white transition-transform duration-300 group-hover:scale-110" />
                      <span className="mt-2.5 text-xs sm:text-sm font-bold text-white leading-tight">
                        {service.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleCycleDock(1)}
                aria-label="Next service"
                className="hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO FULL-WIDTH MASTER CONTAINERS (Each holding 2 Side-by-Side Cards) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20 space-y-14 sm:space-y-20">
        {SERVICE_CONTAINERS.map((group) => (
          <section
            key={group.containerId}
            id={group.containerId}
            className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-5 sm:p-8 lg:p-10"
          >
            {/* Full-Width Master Container Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7 mb-7 border-b border-slate-200/80">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  {group.badge}
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {group.heading}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
                  {group.subheading}
                </p>
              </div>
              <div className="text-xs font-semibold text-slate-500 shrink-0">
                Showing {group.services.length} Core Solutions
              </div>
            </div>

            {/* Inner 2 Side-by-Side Visual Cards (Only Clean Hover Animation) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {group.services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}