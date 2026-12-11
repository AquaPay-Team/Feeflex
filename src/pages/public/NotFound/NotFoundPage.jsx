import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home } from 'lucide-react';

/**
 * User-friendly 404 Not Found page with quick navigation back into FeeFlex.
 */
export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-slate-600 uppercase shadow-2xs">
        <Compass className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
        <span>404 • Page Not Found</span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
        The link may be outdated or the address might have a typo. You can head back home or browse verified tutors.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <Link
          to="/tutors"
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all hover:from-purple-700 hover:to-blue-600"
        >
          <span>Browse Verified Tutors</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
