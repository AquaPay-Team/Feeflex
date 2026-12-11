import { Component } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

/**
 * Catches unexpected rendering or lazy-chunk errors and displays a user-friendly recovery UI.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-md">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            We hit a temporary snag
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Something unexpected happened while loading this page. Please refresh to try again or return to the home page.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleRetry}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all hover:from-purple-700 hover:to-blue-600"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>

            <a
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Go to Home</span>
            </a>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
