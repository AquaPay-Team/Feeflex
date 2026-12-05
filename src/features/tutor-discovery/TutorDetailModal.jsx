import {
  BadgeCheck,
  BookOpen,
  Clock,
  GraduationCap,
  Hourglass,
  IndianRupee,
  Layers,
  MapPin,
  Monitor,
  Star,
} from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { formatINR } from '@/utils/formatCurrency';

/**
 * Pure tutor profile modal showing full educator details without booking or payment gateway controls.
 */
export default function TutorDetailModal({ tutor, onClose }) {
  if (!tutor) return null;

  const isVerified = tutor.status === 'verified';

  const details = [
    {
      icon: BookOpen,
      label: 'Subject / Specialization',
      value: tutor.subject,
    },
    {
      icon: Layers,
      label: 'Subject Domain',
      value: tutor.category,
    },
    {
      icon: GraduationCap,
      label: 'Class / Learning Track',
      value: tutor.classLevel,
    },
    {
      icon: Clock,
      label: 'Teaching Experience',
      value: `${tutor.experienceYears} Years`,
    },
    {
      icon: Monitor,
      label: 'Teaching Mode',
      value: tutor.mode,
    },
    {
      icon: MapPin,
      label: 'City & Region',
      value: `${tutor.city} (${tutor.zone})`,
    },
  ];

  return (
    <Modal
      isOpen={Boolean(tutor)}
      onClose={onClose}
      title={tutor.name}
      subtitle={`${tutor.subject} • ${tutor.classLevel}`}
      size="lg"
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          {tutor.image ? (
            <img
              src={tutor.image}
              alt={`${tutor.name} profile photo`}
              className="h-28 w-28 shrink-0 rounded-2xl border border-slate-200 object-cover object-top shadow-xs"
            />
          ) : (
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-[26px] font-bold text-slate-700">
              {tutor.name.slice(0, 2).toUpperCase()}
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              {isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified Educator
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold tracking-wider text-amber-700 uppercase">
                  <Hourglass className="h-3.5 w-3.5" aria-hidden="true" />
                  Profile Pending
                </span>
              )}

              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
                {tutor.profileType}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[12px] font-semibold text-amber-800 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {tutor.rating.toFixed(1)} ({tutor.reviewCount} reviews)
              </span>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold tracking-wider text-slate-500 uppercase">
                About Educator
              </h3>
              <p className="mt-1 text-[14px] leading-relaxed text-slate-700">{tutor.bio}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div className="flex items-center gap-2 text-[12px] font-medium text-slate-500">
                  <Icon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
                <p className="mt-1 text-[14px] font-semibold text-slate-900">{item.value}</p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-center gap-3 tabular-nums">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <IndianRupee className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Indicative Monthly Tuition Fee
              </p>
              <p className="text-[20px] font-bold text-slate-900">
                {formatINR(tutor.monthlyFeeInr)}
                <span className="text-[13px] font-normal text-slate-500"> / month</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-5 text-[14px] font-medium text-white transition-colors hover:bg-slate-800"
          >
            Close Profile
          </button>
        </div>
      </div>
    </Modal>
  );
}
