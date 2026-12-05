import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Users,
} from 'lucide-react';
import { INTERACTIVE_FLOW_GUIDES } from '@/data/howItWorksData';

const FLOW_ICONS = {
  student: Users,
  educator: GraduationCap,
};

/**
 * Interactive step-by-step FeeFlex workflow card allowing users to click through
 * Stage 1 -> Stage 4 for both Student and Tutor & Institute workflows.
 */
export default function HowItWorksInteractiveGuide() {
  const [flowId, setFlowId] = useState(INTERACTIVE_FLOW_GUIDES[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeFlow =
    INTERACTIVE_FLOW_GUIDES.find((f) => f.id === flowId) ||
    INTERACTIVE_FLOW_GUIDES[0];

  const totalStages = activeFlow.stages.length;
  const progressPercent = ((activeStageIdx + 1) / totalStages) * 100;

  const handleSwitchFlow = (nextId) => {
    setFlowId(nextId);
    setActiveStageIdx(0);
  };

  return (
    <section
      aria-label="Interactive FeeFlex workflow preview"
      className="rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 lg:flex-row lg:items-center">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
            Interactive Walkthrough
          </p>
          <h2 className="mt-1 font-display text-[20px] font-bold text-slate-900 sm:text-[22px]">
            Preview Your Step-by-Step Experience
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Workflow perspective"
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/80 p-1"
        >
          {INTERACTIVE_FLOW_GUIDES.map((flow) => {
            const Icon = FLOW_ICONS[flow.id] || Users;
            const isSelected = flow.id === flowId;
            return (
              <button
                key={flow.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSwitchFlow(flow.id)}
                className={`inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-all ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>{flow.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth Progress Indicator Bar */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-[12px] font-medium text-slate-500 tabular-nums">
          <span>Click any stage below to inspect the milestone</span>
          <span className="text-slate-700">
            Stage {activeStageIdx + 1} of {totalStages}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 4 Stage Cards with light transition on click */}
      <div
        key={activeFlow.id}
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {activeFlow.stages.map((item, idx) => {
          const isCompleted = idx < activeStageIdx;
          const isCurrent = idx === activeStageIdx;

          return (
            <button
              key={item.stage}
              type="button"
              onClick={() => setActiveStageIdx(idx)}
              className={`relative flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-300 ease-out motion-reduce:transition-none ${
                isCurrent
                  ? '-translate-y-1 border-blue-500 bg-blue-50/85 shadow-[0_12px_26px_-10px_rgba(37,99,235,0.24)] ring-1 ring-blue-500/20'
                  : isCompleted
                    ? 'border-emerald-200/90 bg-white/95'
                    : 'border-slate-200/80 bg-slate-50/70 opacity-90 hover:bg-white hover:opacity-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-semibold tracking-wider uppercase tabular-nums ${
                      isCurrent
                        ? 'text-blue-700'
                        : isCompleted
                          ? 'text-emerald-700'
                          : 'text-slate-500'
                    }`}
                  >
                    {item.stage}
                  </span>

                  {(isCurrent || isCompleted) && (
                    <CheckCircle2
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isCurrent ? 'scale-110 text-blue-600' : 'text-emerald-600'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3 className="mt-2.5 font-display text-[15px] font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-5">
        <p className="text-[13px] font-medium text-slate-700">
          <span className="text-blue-600">{activeFlow.stages[activeStageIdx].stage}:</span>{' '}
          {activeFlow.stages[activeStageIdx].summary}
        </p>

        <Link
          to={activeFlow.ctaTo}
          className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
        >
          <span>{activeFlow.ctaLabel}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
