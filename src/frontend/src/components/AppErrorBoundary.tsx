import { Component, ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class AppErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error boundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-wine-accent to-wine-light flex items-center justify-center shadow-wine-glow">
              <AlertCircle className="w-10 h-10 text-black" />
            </div>
            <div className="space-y-3">
              <h1 className="font-display text-3xl font-bold text-wine-light">
                Oops! Something went wrong
              </h1>
              <p className="text-wine-light/80 leading-relaxed">
                We encountered an unexpected error. Please refresh the page to continue celebrating.
              </p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="inline-block px-6 py-3 bg-gradient-to-r from-wine-accent to-wine-light text-black font-display rounded-full hover:scale-105 transition-transform"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
