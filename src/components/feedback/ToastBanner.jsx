/**
 * Dark glassmorphic toast notification pill.
 *
 * @param {object} props
 * @param {string | null} props.message
 */
export default function ToastBanner({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-slate-900/90 backdrop-blur-xl text-white text-xs sm:text-sm font-medium shadow-2xl border border-white/15 animate-fadeIn">
      <span className="w-2 h-2 rounded-full bg-emerald-400" />
      <span>{message}</span>
    </div>
  );
}
