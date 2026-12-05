import { useEffect, useState } from 'react';
import { ENQUIRY_CITIES } from '@/data/landingData.js';

/**
 * Glassmorphic Tuition Enquiry / Free Demo Class Modal.
 *
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {string} props.prefillSubject
 * @param {() => void} props.onClose
 * @param {(message: string) => void} props.onShowToast
 */
export default function EnquiryModal({ isOpen, prefillSubject, onClose, onShowToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Delhi');
  const [subject, setSubject] = useState('');

  useEffect(() => {
    setSubject(prefillSubject || '');
  }, [prefillSubject]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    setName('');
    setPhone('');
    setCity('Delhi');
    setSubject('');
    onClose();
    onShowToast('Enquiry received! Our academic counselor will call you shortly.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-heading"
      onClick={onClose}
    >
      <div
        className="glass-card-elevated rounded-3xl max-w-md w-full p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold cursor-pointer"
        >
          ✕
        </button>
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 text-xs font-bold mb-2">
          Free Demo Class
        </span>
        <h3 id="enquiry-modal-heading" className="font-display text-2xl font-extrabold text-slate-900 mb-1">
          Enquiry for Tuition
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mb-5">
          Tell us your learning requirement and get matched with a verified tutor within 2 hours.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Student / Parent Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav Sharma"
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="glass-input w-full rounded-xl px-3 py-2.5 text-sm"
              >
                {ENQUIRY_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Subject / Class / Exam *
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Class XII Physics & Maths / IIT-JEE"
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="btn-primary-gradient w-full py-3 rounded-xl text-white font-semibold text-sm mt-2 cursor-pointer"
          >
            Request Free Demo Session
          </button>
        </form>
      </div>
    </div>
  );
}
