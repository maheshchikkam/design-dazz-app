import { Component } from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application error boundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] bg-secondary flex items-center justify-center px-6 py-16">
          <div className="text-center max-w-md bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-2xl font-bold text-primary mb-3">Something went wrong</h1>
            <p className="text-brown/80 mb-6">
              An unexpected error occurred while loading this page. Please try refreshing or head
              back home.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-brown transition-colors duration-300 cursor-pointer"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="bg-secondary text-primary border border-primary/20 px-5 py-2.5 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors duration-300"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
