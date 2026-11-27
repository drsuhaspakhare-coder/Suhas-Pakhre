import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-navy-900 text-ink-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full glass-navy rounded-xl p-8 text-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
              Portfolio Notice
            </p>
            <h1 className="font-serif text-2xl font-semibold text-white">
              Unable to Display Section
            </h1>
            <p className="text-sm text-ink-100 leading-relaxed">
              An unexpected display issue occurred. Reload the page to restore the academic
              portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-300 transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
