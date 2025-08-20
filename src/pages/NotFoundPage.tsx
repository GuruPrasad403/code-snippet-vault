import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import Button from '../components/common/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto text-center py-12">
      <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-6">
        Page Not Found
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
        The page you are looking for does not exist or has been moved to a different location.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link to="/">
          <Button className="flex items-center justify-center w-full sm:w-auto">
            <Home className="h-5 w-5 mr-2" />
            Return Home
          </Button>
        </Link>
        <Link to="/search">
          <Button variant="outline" className="flex items-center justify-center w-full sm:w-auto">
            <Search className="h-5 w-5 mr-2" />
            Search Snippets
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;