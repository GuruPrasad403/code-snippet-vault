import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getUserSnippets, deleteSnippet } from '../services/snippetService';
import { Snippet, SnippetResponse } from '../types/Snippet';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalSnippets: 0,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSnippets, setFilteredSnippets] = useState<Snippet[]>([]);

  useEffect(() => {
    fetchSnippets();
  }, [pagination.currentPage]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredSnippets(snippets);
    } else {
      const filtered = snippets.filter(
        (snippet) =>
          snippet.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (snippet.description &&
            snippet.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
          snippet.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
          snippet.codeCategory.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSnippets(filtered);
    }
  }, [searchTerm, snippets]);

  const fetchSnippets = async () => {
    try {
      setLoading(true);
      const response: SnippetResponse = await getUserSnippets(pagination.currentPage);
      setSnippets(response.snippets);
      setFilteredSnippets(response.snippets);
      setPagination({
        currentPage: response.currentPage,
        totalPages: response.totalPages,
        totalSnippets: response.totalSnippets,
      });
    } catch (error) {
      console.error('Error fetching snippets:', error);
      toast.error('Failed to fetch snippets');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSnippet = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this snippet?')) {
      try {
        await deleteSnippet(id);
        setSnippets(snippets.filter((snippet) => snippet._id !== id));
        setFilteredSnippets(filteredSnippets.filter((snippet) => snippet._id !== id));
        toast.success('Snippet deleted successfully');
      } catch (error) {
        console.error('Error deleting snippet:', error);
        toast.error('Failed to delete snippet');
      }
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage > 0 && newPage <= pagination.totalPages) {
      setPagination({ ...pagination, currentPage: newPage });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            My Snippets
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your code snippets collection
          </p>
        </div>
        <Link to="/snippets/create" className="mt-4 md:mt-0">
          <Button className="flex items-center">
            <Plus className="h-5 w-5 mr-2" />
            New Snippet
          </Button>
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6 mb-8">
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-primary-500 focus:border-primary-500"
            placeholder="Search your snippets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : filteredSnippets.length > 0 ? (
          <div className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Title
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Visibility
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Created
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredSnippets.map((snippet) => (
                    <tr key={snippet._id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link to={`/snippets/${snippet._id}`} className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                          {snippet.title}
                        </Link>
                        {snippet.tags.length > 0 && (
                          <div className="flex flex-wrap mt-1">
                            {snippet.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="mr-1 mb-1 px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                                {tag}
                              </span>
                            ))}
                            {snippet.tags.length > 3 && (
                              <span className="mr-1 mb-1 px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                                +{snippet.tags.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200">
                          {snippet.codeCategory}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {snippet.isPublic ? (
                          <span className="inline-flex items-center text-xs text-success-600 dark:text-success-400">
                            <Eye className="h-4 w-4 mr-1" />
                            Public
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-xs text-gray-500 dark:text-gray-400">
                            <EyeOff className="h-4 w-4 mr-1" />
                            Private
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(snippet.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <Link to={`/snippets/${snippet._id}/edit`} className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300">
                            <Edit className="h-5 w-5" />
                            <span className="sr-only">Edit</span>
                          </Link>
                          <button
                            onClick={() => handleDeleteSnippet(snippet._id)}
                            className="text-error-600 dark:text-error-400 hover:text-error-800 dark:hover:text-error-300"
                          >
                            <Trash2 className="h-5 w-5" />
                            <span className="sr-only">Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-between items-center px-4 py-3 border-t border-gray-200 dark:border-gray-700 sm:px-6">
                <div className="hidden sm:block">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Showing page <span className="font-medium">{pagination.currentPage}</span> of{' '}
                    <span className="font-medium">{pagination.totalPages}</span> pages (
                    <span className="font-medium">{pagination.totalSnippets}</span> snippets)
                  </p>
                </div>
                <div className="flex-1 flex justify-center sm:justify-end">
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={pagination.currentPage === 1}
                      className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-500 dark:text-gray-300 ${
                        pagination.currentPage === 1
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="sr-only">Previous</span>
                      <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={pagination.currentPage === pagination.totalPages}
                      className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm font-medium text-gray-500 dark:text-gray-300 ${
                        pagination.currentPage === pagination.totalPages
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="sr-only">Next</span>
                      <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </nav>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {searchTerm
                ? 'No snippets found matching your search.'
                : 'You have no snippets yet.'}
            </p>
            <Link to="/snippets/create">
              <Button>
                <Plus className="h-5 w-5 mr-2" />
                Create Your First Snippet
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;