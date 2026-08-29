import React from 'react';
import { Coffee, AlertCircle } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn('[AERÉ UI] Caught rendering notice:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="p-6 rounded-2xl bg-aere-card border border-aere-border text-center space-y-3 my-4">
          <div className="w-10 h-10 rounded-full bg-aere-surface text-aere-caramel mx-auto flex items-center justify-center">
            <Coffee className="w-5 h-5" />
          </div>
          <h4 className="font-serif-title text-lg font-bold text-aere-cream">
            The coffee scene is refreshing...
          </h4>
          <p className="text-xs text-aere-muted">
            The experience is loading smoothly.
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-4 py-1.5 rounded-full bg-aere-caramel text-aere-bg text-xs font-bold uppercase tracking-wider"
          >
            Retry Scene
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

