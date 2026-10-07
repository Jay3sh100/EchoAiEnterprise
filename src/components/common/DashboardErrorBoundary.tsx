import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, LayoutDashboard } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class DashboardErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[DashboardErrorBoundary] Caught unhandled UI error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/projects';
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-[400px] w-full flex items-center justify-center p-6 rounded-2xl border my-4"
          style={{
            background: 'var(--color-bg-secondary, #0a101d)',
            borderColor: 'var(--color-border, rgba(255,255,255,0.1))',
            color: 'var(--color-text-primary, #ffffff)',
          }}
        >
          <div className="max-w-md text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold">
                {this.props.fallbackTitle || 'Dashboard View Encountered an Issue'}
              </h2>
              <p className="text-xs text-[var(--color-text-muted,#94a3b8)] mt-1">
                {this.state.error?.message || 'An unexpected rendering error occurred while loading this view.'}
              </p>
            </div>

            <div className="flex items-center gap-3 mt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[var(--color-accent-teal,#00E5FF)]/15 border border-[var(--color-accent-teal,#00E5FF)]/30 text-[var(--color-accent-teal,#00E5FF)] hover:bg-[var(--color-accent-teal,#00E5FF)]/30 transition-all flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw size={14} /> Refresh Page
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all flex items-center gap-2 cursor-pointer"
              >
                <LayoutDashboard size={14} /> Workspaces
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default DashboardErrorBoundary;
