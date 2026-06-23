import React from 'react';
import { FiAlertCircle, FiRefreshCw, FiHome } from 'react-icons/fi';
import { Link } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <div className="glass rounded-2xl p-8 max-w-md w-full border border-white/10 text-center">
            {/* Error Icon */}
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6">
              <FiAlertCircle className="text-5xl text-red-400" />
            </div>

            {/* Error Message */}
            <h2 className="text-2xl font-bold text-white mb-2">
              Oops! Something went wrong
            </h2>
            <p className="text-gray-400 text-sm mb-6">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>

            {/* Error Details (only in development) */}
            {import.meta.env.DEV && this.state.errorInfo && (
              <div className="mb-6 p-4 rounded-lg bg-red-500/5 border border-red-500/20 text-left overflow-auto max-h-32">
                <p className="text-xs text-red-400 font-mono">
                  {this.state.errorInfo.componentStack}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={this.handleReset}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FiRefreshCw className="text-lg" />
                Try Again
              </button>
              <Link
                to="/"
                className="px-6 py-3 rounded-xl glass border border-white/10 text-white font-medium hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <FiHome className="text-lg" />
                Go Home
              </Link>
            </div>

            {/* Support Note */}
            <p className="text-xs text-gray-500 mt-6">
              If the problem persists, please contact support
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;