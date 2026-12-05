import { useEffect } from 'react';

/**
 * Glassmorphic Tuition Zone Article Reader Modal.
 *
 * @param {object} props
 * @param {object | null} props.article
 * @param {() => void} props.onClose
 * @param {() => void} props.onBookMentor
 */
export default function ArticleModal({ article, onClose, onBookMentor }) {
  useEffect(() => {
    if (!article) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-heading"
      onClick={onClose}
    >
      <div
        className="glass-card-elevated rounded-3xl max-w-lg w-full p-6 sm:p-8 relative"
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
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#012954] text-white text-xs font-semibold mb-3">
          {article.date}
        </span>
        <h3 id="article-modal-heading" className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
          {article.modalTitle}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">{article.body}</p>
        <div className="mt-6 pt-4 border-t border-slate-200/70 flex justify-between items-center">
          <span className="text-xs font-semibold text-slate-500">FeeFlex Tuition Zone Editorial</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookMentor();
            }}
            className="text-xs font-bold text-[#012954] hover:text-[#023870] cursor-pointer"
          >
            Book a Mentor →
          </button>
        </div>
      </div>
    </div>
  );
}
