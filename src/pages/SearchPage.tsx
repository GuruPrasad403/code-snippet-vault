import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Tag, X } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { searchSnippets } from '../services/snippetService';
import { Snippet } from '../types/Snippet';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalSnippets: 0,
  });

  useEffect(() => {
    // Extract unique tags from results
    if (results.length > 0) {
      const tags = new Set<string>();
      results.forEach(snippet => {
        snippet.tags.forEach(tag => tags.add(tag));
      });
      setAllTags(Array.from(tags));
    }
  }, [results]);

  const handleSearch = async (page = 1) => {
    if (!query.trim() && selectedTags.length === 0) {
      return;
    }

    try {
      setLoading(true);
      const data = await searchSnippets(query, selectedTags, page);
      setResults(data.snippets);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
        totalSnippets: data.totalSnippets,
      });
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= pagination.totalPages) {
      handleSearch(newPage);
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Search Code Snippets
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Find code snippets by keyword or tag
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8">
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-grow">
              <Input
                placeholder="Search by title, description, tags, or code content..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="mb-0"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="whitespace-nowrap"
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4\" xmlns="http://www.w3.org/2000/svg\" fill="none\" viewBox="0 0 24 24">
                    <circle className="opacity-25\" cx="12\" cy="12\" r="10\" stroke="currentColor\" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching...
                </span>
              ) : (
                <span className="flex items-center">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </span>
              )}
            </Button>
          </div>

          {selectedTags.length > 0 && (
            <div className="mt-4">
              <div className="flex items-center flex-wrap gap-2">
                <span className="text-sm text-gray-700 dark:text-gray-300 flex items-center">
                  <Tag className="h-4 w-4 mr-1" />
                  Filtered by:
                </span>
                {selectedTags.map(tag => (
                  <span 
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className="ml-1 text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedTags([])}
                  className="text-xs text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </form>

        {results.length > 0 && (
          <div>
            {allTags.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Filter by tag:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {allTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors
                        ${
                          selectedTags.includes(tag)
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              {results.map((snippet) => (
                <Link 
                  key={snippet._id} 
                  to={`/snippets/${snippet._id}`}
                  className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow p-4"
                >
                  <div className="flex justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {snippet.title}
                    </h3>
                    <span className="bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-2 py-1 rounded text-xs">
                      {snippet.codeCategory}
                    </span>
                  </div>
                  
                  {snippet.description && (
                    <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                      {snippet.description}
                    </p>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-1">
                      {snippet.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="inline-block px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-gray-500 dark:text-gray-400 text-xs">
                      by {snippet.owner.username}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-between items-center mt-8">
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  Showing page <span className="font-medium">{pagination.currentPage}</span> of{' '}
                  <span className="font-medium">{pagination.totalPages}</span> pages (
                  <span className="font-medium">{pagination.totalSnippets}</span> snippets)
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handlePageChange(pagination.currentPage - 1)}
                    disabled={pagination.currentPage === 1}
                    variant="outline"
                    size="sm"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={() => handlePageChange(pagination.currentPage + 1)}
                    disabled={pagination.currentPage === pagination.totalPages}
                    variant="outline"
                    size="sm"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {query && !loading && results.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              No snippets found matching your search criteria.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm">
              Try different keywords or tags.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;