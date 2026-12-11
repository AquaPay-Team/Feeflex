import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const ACCENT_MAP = {
  blue: {
    cardSurface:
      "bg-gradient-to-br from-blue-50/95 via-white to-sky-50/80 border-blue-200/90",
    subtitle: "text-blue-700",
    icon: "text-blue-600",
    button: "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/25",
    metricBox: "bg-white/90 border-blue-200/80",
  },
  indigo: {
    cardSurface:
      "bg-gradient-to-br from-indigo-50/95 via-white to-purple-50/80 border-indigo-200/90",
    subtitle: "text-indigo-700",
    icon: "text-indigo-600",
    button: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/25",
    metricBox: "bg-white/90 border-indigo-200/80",
  },
  amber: {
    cardSurface:
      "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/75 border-amber-200/90",
    subtitle: "text-amber-700",
    icon: "text-amber-600",
    button: "bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/25",
    metricBox: "bg-white/90 border-amber-200/80",
  },
  emerald: {
    cardSurface:
      "bg-gradient-to-br from-emerald-50/95 via-white to-teal-50/85 border-emerald-200/90",
    subtitle: "text-emerald-700",
    icon: "text-emerald-600",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25",
    metricBox: "bg-white/90 border-emerald-200/80",
  },
};

export default function ServiceCard({ service }) {
  const theme = ACCENT_MAP[service.accentColor] || ACCENT_MAP.blue;

  return (
    <article
      id={service.id}
      className={`group relative flex flex-col justify-between rounded-2xl border transition-all duration-300 ease-out overflow-hidden scroll-mt-28 shadow-md hover:shadow-2xl hover:-translate-y-1.5 ${theme.cardSurface}`}
    >
      <div>
        {/* Clean Visual Header with Hover Zoom */}
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-200/70">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
        </div>

        {/* Card Content Body */}
        <div className="p-6 sm:p-7">
          <p
            className={`text-xs font-bold uppercase tracking-wider ${theme.subtitle}`}
          >
            {service.subtitle}
          </p>
          <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-700">
            {service.description}
          </p>

          {/* Key Highlights */}
          <ul className="mt-5 space-y-2.5">
            {service.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-800"
              >
                <CheckCircle2
                  className={`h-4 w-4 mt-0.5 shrink-0 ${theme.icon}`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Structured Metrics Strip (Cards 01, 02, 03) */}
          {service.liveMetrics && (
            <div className="mt-5 pt-4 border-t border-slate-200/60 grid grid-cols-2 gap-3">
              {service.liveMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border px-3.5 py-2.5 transition-transform duration-300 group-hover:translate-y-0 ${theme.metricBox}`}
                >
                  <p className="text-[11px] font-medium text-slate-500">
                    {metric.label}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Green Escrow Flow (Card 04 - Smart Payment Gateway) */}
          {service.escrowSteps && (
            <div className="mt-5 pt-4 border-t border-emerald-200/70">
              <p className="text-xs font-semibold text-emerald-800 mb-2.5 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                How FeeFlex Escrow Protects You:
              </p>
              <div className="grid grid-cols-3 gap-2">
                {service.escrowSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl bg-white/90 border border-emerald-200 p-2.5 text-center transition-transform duration-300 group-hover:-translate-y-0.5"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                      {s.step}
                    </span>
                    <p className="mt-1 text-[11px] font-semibold text-emerald-950 leading-tight">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="px-6 sm:px-7 pb-6 pt-2">
        <Link
          to={service.ctaLink}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-lg transition-all duration-300 ${theme.button}`}
        >
          <span>{service.ctaText}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}