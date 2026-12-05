import { useState } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { CLASS_OPTIONS, MODE_OPTIONS } from '@/data/tutorsData';

const INITIAL_FORM = {
  studentName: '',
  phone: '',
  email: '',
  classLevel: 'Class 9–10',
  subject: '',
  city: '',
  mode: 'Online',
  notes: '',
};

/**
 * Tuition enquiry dialog triggered by the floating right-edge button or tutor CTA.
 */
export default function EnquiryModal({
  isOpen,
  onClose,
  preselectedTutor = null,
  onSubmitted,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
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

    if (!form.studentName.trim()) {
      nextErrors.studentName = 'Please enter student or parent name.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!preselectedTutor && !form.subject.trim()) {
      nextErrors.subject = 'Please enter the subject or course needed.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const targetLabel = preselectedTutor
      ? `with ${preselectedTutor.name}`
      : `for ${form.subject || form.classLevel}`;

    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
    onSubmitted?.(`Tuition enquiry ${targetLabel} submitted! Our academic team will call you shortly.`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={preselectedTutor ? `Enquire with ${preselectedTutor.name}` : 'Enquiry for Tuition'}
      subtitle="Get matched with verified tutors and flexible monthly fee plans."
      size="md"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {preselectedTutor && (
          <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
            <img
              src={preselectedTutor.image}
              alt={preselectedTutor.name}
              className="h-11 w-11 rounded-full border border-white object-cover shadow-xs"
            />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold text-slate-900">
                {preselectedTutor.name}
              </p>
              <p className="truncate text-[12px] text-slate-600">
                {preselectedTutor.subject} • {preselectedTutor.city}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-name"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Student / Parent Name *
            </label>
            <input
              id="enquiry-name"
              type="text"
              value={form.studentName}
              onChange={(e) => handleChange('studentName', e.target.value)}
              placeholder="e.g., Aarav Sharma"
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={errors.studentName ? 'enquiry-name-error' : undefined}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {errors.studentName && (
              <p id="enquiry-name-error" className="mt-1 text-[12px] text-rose-600">
                {errors.studentName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Mobile Number *
            </label>
            <input
              id="enquiry-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {errors.phone && (
              <p id="enquiry-phone-error" className="mt-1 text-[12px] text-rose-600">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-email"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Email Address
            </label>
            <input
              id="enquiry-email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-class"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Class / Learning Track
            </label>
            <select
              id="enquiry-class"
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
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-subject"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Subject / Course {!preselectedTutor && '*'}
            </label>
            <input
              id="enquiry-subject"
              type="text"
              value={preselectedTutor ? preselectedTutor.subject : form.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              disabled={Boolean(preselectedTutor)}
              placeholder="e.g., Mathematics, Data Analytics"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'enquiry-subject-error' : undefined}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none disabled:bg-slate-50"
            />
            {errors.subject && (
              <p id="enquiry-subject-error" className="mt-1 text-[12px] text-rose-600">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-mode"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Preferred Mode & City
            </label>
            <div className="flex gap-2">
              <select
                id="enquiry-mode"
                value={form.mode}
                onChange={(e) => handleChange('mode', e.target.value)}
                className="h-11 w-1/2 rounded-lg border border-slate-300 bg-white px-2.5 text-[14px] text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {MODE_OPTIONS.filter((m) => m !== 'All Modes').map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <input
                type="text"
                aria-label="City"
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder="City"
                className="h-11 w-1/2 rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-notes"
            className="mb-1.5 block text-[13px] font-medium text-slate-700"
          >
            Learning Goals / Preferred Timings
          </label>
          <textarea
            id="enquiry-notes"
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Share your board, exam target, or preferred evening timings..."
            className="min-h-[100px] w-full rounded-lg border border-slate-300 bg-white p-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[12px] text-slate-600">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>No spam. Free demo scheduling and transparent FeeFlex installment options.</span>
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
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-[14px] font-medium text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Enquiry</span>
          </button>
        </div>
      </form>
    </Modal>
  );
}
