import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { formatINR } from '@/utils/formatCurrency';

/**
 * Payment Verification Modal triggered when clicking "Pay Now" on a tutor card.
 * Supports 10-digit mobile number entry -> Send OTP -> OTP verification -> confirmation.
 */
export default function PaymentVerificationModal({ payment, onClose, onSuccess }) {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('mobile'); // 'mobile' | 'otp' | 'success'
  const [error, setError] = useState('');

  useEffect(() => {
    if (!payment) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [payment, onClose]);

  if (!payment) return null;

  const { tutor, subject, amount } = payment;

  const handleSendOtp = (event) => {
    event.preventDefault();
    const digits = mobile.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    const digits = otp.replace(/\D/g, '');
    if (digits.length < 4) {
      setError('Please enter the 6-digit OTP sent to your mobile.');
      return;
    }
    setError('');
    setStep('success');
    onSuccess?.({ tutor, subject, amount, mobile });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-verification-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl overflow-hidden rounded-lg bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#012954] px-6 py-4 text-white">
          <h2
            id="payment-verification-title"
            className="font-display text-base font-bold sm:text-lg"
          >
            Complete Payment Verification
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment verification modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-[15px] text-slate-700">
            Paying <strong className="font-semibold text-slate-900">{tutor.name}</strong>:{' '}
            <strong className="font-semibold text-slate-900 tabular-nums">
              {formatINR(amount)}
            </strong>
            {subject ? (
              <span className="ml-2 text-xs font-medium text-slate-500">({subject})</span>
            ) : null}
          </p>

          {step === 'mobile' && (
            <form onSubmit={handleSendOtp} className="mt-4 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="payment-mobile-input"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Mobile Number
                </label>
                <input
                  id="payment-mobile-input"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
                    if (error) setError('');
                  }}
                  placeholder="Enter 10-digit mobile number"
                  className="mt-1.5 h-11 w-full rounded-md border border-slate-300 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#012954] focus:outline-none"
                />
                {error && <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-[#2E74B5] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#235d93]"
              >
                Send OTP
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="mt-4 space-y-4" noValidate>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  OTP sent to <strong className="text-slate-900">+91 {mobile}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep('mobile');
                    setOtp('');
                    setError('');
                  }}
                  className="font-semibold text-[#2E74B5] hover:underline"
                >
                  Change Number
                </button>
              </div>

              <div>
                <label
                  htmlFor="payment-otp-input"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Enter OTP
                </label>
                <input
                  id="payment-otp-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                    if (error) setError('');
                  }}
                  placeholder="Enter 6-digit OTP"
                  className="mt-1.5 h-11 w-full rounded-md border border-slate-300 px-3.5 text-sm tracking-widest text-slate-900 placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#012954] focus:outline-none"
                />
                {error && <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-md bg-emerald-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                Verify &amp; Pay {formatINR(amount)}
              </button>
            </form>
          )}

          {step === 'success' && (
            <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-center">
              <CheckCircle2
                className="mx-auto h-9 w-9 text-emerald-600"
                aria-hidden="true"
              />
              <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                Payment Verification Complete
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Your payment of <strong className="text-slate-900">{formatINR(amount)}</strong> to{' '}
                <strong className="text-slate-900">{tutor.name}</strong> has been initiated.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 inline-flex h-10 items-center justify-center rounded-md bg-[#012954] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#023870]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
