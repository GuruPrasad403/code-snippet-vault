import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Search, Lock, Tag, Users, List } from 'lucide-react';
import { getPublicSnippets } from '../services/snippetService';
import { Snippet } from '../types/Snippet';
import Button from '../components/common/Button';

const HomePage: React.FC = () => {
  const [recentSnippets, setRecentSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentSnippets = async () => {
      try {
        const data = await getPublicSnippets(1, 3);
        setRecentSnippets(data.snippets);
      } catch (error) {
        console.error('Error fetching recent snippets:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentSnippets();
  }, []);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <section className="text-center py-12 px-4">
        <div className="mb-6 inline-block p-2 bg-primary-100 dark:bg-primary-900 rounded-full">
          <Code className="h-10 w-10 text-primary-600 dark:text-primary-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Code Snippet Vault
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Securely store, organize, and share your code snippets in one place.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/register">
            <Button size="lg" fullWidth>
              Get Started
            </Button>
          </Link>
          <Link to="/search">
            <Button variant="outline" size="lg" fullWidth>
              <Search className="h-5 w-5 mr-2" />
              Explore Snippets
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
          Why use CodeSnippetVault?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-soft">
            <div className="mb-4 p-2 bg-primary-100 dark:bg-primary-900 rounded-full w-12 h-12 flex items-center justify-center">
              <Lock className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Secure Storage
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Keep your code snippets secure with private storage and authentication.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-soft">
            <div className="mb-4 p-2 bg-primary-100 dark:bg-primary-900 rounded-full w-12 h-12 flex items-center justify-center">
              <Tag className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Organize with Tags
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Tag and categorize your snippets for easy searching and organization.
            </p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-soft">
            <div className="mb-4 p-2 bg-primary-100 dark:bg-primary-900 rounded-full w-12 h-12 flex items-center justify-center">
              <Users className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Share with Others
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Choose which snippets to make public and share with the community.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Snippets Section */}
      <section className="py-12 px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Recent Public Snippets
          </h2>
          <Link to="/search" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center">
            <span>View all</span>
            <List className="h-4 w-4 ml-1" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : recentSnippets.length > 0 ? (
          <div className="grid gap-6">
            {recentSnippets.map((snippet) => (
              <Link 
                key={snippet._id} 
                to={`/snippets/${snippet._id}`}
                className="block bg-white dark:bg-gray-800 p-6 rounded-lg shadow-soft hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {snippet.title}
                </h3>
                {snippet.description && (
                  <p className="text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                    {snippet.description}
                  </p>
                )}
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-2 py-1 rounded text-xs">
                      {snippet.codeCategory}
                    </span>
                    {snippet.tags.length > 0 && (
                      <span className="ml-2 text-gray-500 dark:text-gray-400 text-xs">
                        {snippet.tags.slice(0, 3).join(', ')}
                        {snippet.tags.length > 3 && '...'}
                      </span>
                    )}
                  </div>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">
                    by {snippet.owner.username}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow-soft">
            <p className="text-gray-600 dark:text-gray-300">
              No public snippets available yet. Be the first to share!
            </p>
            <Link to="/register" className="mt-4 inline-block">
              <Button>Get Started</Button>
            </Link>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white rounded-lg py-12 px-6 mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to organize your code snippets?
        </h2>
        <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
          Join CodeSnippetVault today and take your coding to the next level.
        </p>
        <Link to="/register">
          <Button variant="secondary" size="lg">
            Create Your Free Account
          </Button>
        </Link>
      </section>
    </div>
  );
};

export default HomePage;