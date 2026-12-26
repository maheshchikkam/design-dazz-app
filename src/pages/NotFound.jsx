import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="min-h-[60vh] bg-secondary flex items-center justify-center px-6 py-16">
      <div className="text-center max-w-md">
        <p className="text-primary font-bold text-6xl mb-4">404</p>
        <h1 className="text-2xl md:text-3xl font-bold text-brown mb-4">Page Not Found</h1>
        <p className="text-brown/80 mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-brown transition-colors duration-300"
          >
            Go Home
          </Link>
          <Link
            to="/portfolio"
            className="bg-white text-primary border border-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors duration-300"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
