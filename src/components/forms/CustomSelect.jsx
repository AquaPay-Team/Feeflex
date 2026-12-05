import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

/**
 * Accessible custom dropdown component replacing native OS select popups.
 *
 * @param {object} props
 * @param {string} props.label
 * @param {Array<{ value: string, label: string }>} props.options
 * @param {string} props.value
 * @param {(value: string) => void} props.onChange
 * @param {import('react').ReactNode} props.icon
 */
export default function CustomSelect({ label, options, value, onChange, icon }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const buttonId = useId();
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative px-3.5 py-2 ${isOpen ? 'z-50' : 'z-10'}`}>
      <button
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 text-left rounded-xl p-1 -m-1 transition-colors hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012954] cursor-pointer"
      >
        <span
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 backdrop-blur-md border transition-colors ${
            isOpen
              ? 'bg-[#012954] border-[#012954] text-white shadow-sm'
              : 'bg-white/70 border-white/90 text-[#012954] shadow-2xs'
          }`}
        >
          {icon}
        </span>

        <div className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {label}
          </span>
          <div className="flex items-center justify-between gap-2 mt-0.5">
            <span className="text-sm font-medium text-slate-800 truncate">
              {selectedOption ? selectedOption.label : ''}
            </span>
            <ChevronDown
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
              className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-[#012954]' : ''
              }`}
            />
          </div>
        </div>
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={buttonId}
          className="animate-fadeIn absolute left-0 right-0 sm:min-w-[240px] top-[calc(100%+10px)] z-50 max-h-64 overflow-y-auto rounded-2xl bg-white/95 backdrop-blur-2xl border border-white/95 p-1.5 shadow-[0_24px_56px_-12px_rgba(15,23,42,0.22),0_0_0_1px_rgba(203,213,225,0.6),inset_0_1px_0_rgba(255,255,255,1)]"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={`${opt.value}-${opt.label}`} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#012954]/10 text-[#012954] font-semibold'
                      : 'text-slate-700 font-medium hover:bg-slate-100/90 hover:text-slate-900'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <Check size={15} strokeWidth={2} className="text-[#012954] shrink-0" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
