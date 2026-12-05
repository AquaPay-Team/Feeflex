import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import {
  CLASS_OPTIONS,
  MODE_OPTIONS,
  SUBJECT_OPTIONS,
  ZONE_OPTIONS,
} from '@/data/tutorsData';

const INITIAL_TUTOR_FORM = {
  name: '',
  email: '',
  subject: '',
  category: 'Mathematics',
  classLevel: 'Class 9–10',
  city: '',
  zone: 'North Zone',
  mode: 'Online',
  experienceYears: '3',
  monthlyFeeInr: '3000',
  bio: '',
};

/**
 * Modal form allowing educators to register a new tutor profile (added locally in pending state).
 */
export default function AddTutorModal({
  isOpen,
  onClose,
  onAddTutor,
  initialPrefill = null,
}) {
  const [form, setForm] = useState(() => ({
    ...INITIAL_TUTOR_FORM,
    name: initialPrefill?.name || '',
    email: initialPrefill?.email || '',
  }));
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Primary subject is required.';
    if (!form.city.trim()) nextErrors.city = 'City is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const feeValue = Math.max(500, Number(form.monthlyFeeInr) || 3000);
    const expValue = Math.max(0, Number(form.experienceYears) || 1);

    const newTutor = {
      id: `tut-custom-${Date.now()}`,
      name: form.name.trim(),
      image: '',
      profileType: 'Tutor',
      status: 'pending',
      rating: 5.0,
      reviewCount: 1,
      experienceYears: expValue,
      classLevel: form.classLevel,
      category: form.category,
      subject: form.subject.trim(),
      mode: form.mode,
      city: form.city.trim(),
      zone: form.zone,
      monthlyFeeInr: feeValue,
      installmentMonths: feeValue >= 4000 ? 3 : 2,
      bio:
        form.bio.trim() ||
        'Profile verification in progress. Focused mentorship, structured revision notes, and flexible fee support.',
    };

    onAddTutor(newTutor);
    setForm(INITIAL_TUTOR_FORM);
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Tutor"
      subtitle="Join FeeFlex as an educator. New profiles appear as Pending until verification completes."
      size="md"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="add-tutor-name"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Full Name *
            </label>
            <input
              id="add-tutor-name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g., Ritu Deshmukh"
              aria-invalid={Boolean(errors.name)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-[12px] text-rose-600">{errors.name}</p>}
          </div>

          <div>
            <label
              htmlFor="add-tutor-email"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Tutor Email Address *
            </label>
            <input
              id="add-tutor-email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="tutor@example.com"
              aria-invalid={Boolean(errors.email)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-[12px] text-rose-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="add-tutor-category"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Subject Category
            </label>
            <select
              id="add-tutor-category"
              value={form.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {SUBJECT_OPTIONS.filter((s) => s !== 'All Subjects').map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="add-tutor-subject"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Specialization / Course *
            </label>
            <input
              id="add-tutor-subject"
              type="text"
              value={form.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="e.g., CBSE Physics, Power BI"
              aria-invalid={Boolean(errors.subject)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {errors.subject && (
              <p className="mt-1 text-[12px] text-rose-600">{errors.subject}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="add-tutor-class"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Class Level
            </label>
            <select
              id="add-tutor-class"
              value={form.classLevel}
              onChange={(e) => handleChange('classLevel', e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {CLASS_OPTIONS.filter((c) => c !== 'All Classes').map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="add-tutor-exp"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Experience (Yrs)
            </label>
            <input
              id="add-tutor-exp"
              type="number"
              min="0"
              max="50"
              value={form.experienceYears}
              onChange={(e) => handleChange('experienceYears', e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="add-tutor-fee"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Monthly Fee (₹)
            </label>
            <input
              id="add-tutor-fee"
              type="number"
              min="500"
              step="100"
              value={form.monthlyFeeInr}
              onChange={(e) => handleChange('monthlyFeeInr', e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="add-tutor-city"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              City *
            </label>
            <input
              id="add-tutor-city"
              type="text"
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="e.g., Noida"
              aria-invalid={Boolean(errors.city)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {errors.city && <p className="mt-1 text-[12px] text-rose-600">{errors.city}</p>}
          </div>

          <div>
            <label
              htmlFor="add-tutor-zone"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Zone / Region
            </label>
            <select
              id="add-tutor-zone"
              value={form.zone}
              onChange={(e) => handleChange('zone', e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {ZONE_OPTIONS.filter((z) => z !== 'All Zones').map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="add-tutor-mode"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Teaching Mode
            </label>
            <select
              id="add-tutor-mode"
              value={form.mode}
              onChange={(e) => handleChange('mode', e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {MODE_OPTIONS.filter((m) => m !== 'All Modes').map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="add-tutor-bio"
            className="mb-1.5 block text-[13px] font-medium text-slate-700"
          >
            Short Teaching Bio
          </label>
          <textarea
            id="add-tutor-bio"
            value={form.bio}
            onChange={(e) => handleChange('bio', e.target.value)}
            placeholder="Describe your teaching approach, results, and practical focus..."
            className="min-h-[100px] w-full rounded-lg border border-slate-300 bg-white p-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 text-[14px] font-medium text-white transition-colors hover:bg-slate-800"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Submit Tutor Profile</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
