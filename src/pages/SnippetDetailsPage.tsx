import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { ArrowLeft, Clock, Edit, Trash2, User, Eye, EyeOff, Copy } from 'lucide-react';
import { getSnippetById, deleteSnippet } from '../services/snippetService';
import { Snippet } from '../types/Snippet';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import CodeEditor from '../components/common/CodeEditor';

const SnippetDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [snippet, setSnippet] = useState<Snippet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSnippet = async () => {
      try {
        setLoading(true);
        if (id) {
          const data = await getSnippetById(id);
          setSnippet(data);
        }
      } catch (error: any) {
        console.error('Error fetching snippet:', error);
        setError(error?.response?.data?.message || 'Failed to load snippet');
      } finally {
        setLoading(false);
      }
    };

    fetchSnippet();
  }, [id]);

  const handleDelete = async () => {
    if (!snippet) return;
    
    if (window.confirm('Are you sure you want to delete this snippet?')) {
      try {
        await deleteSnippet(snippet._id);
        toast.success('Snippet deleted successfully');
        navigate('/dashboard');
      } catch (error) {
        console.error('Error deleting snippet:', error);
        toast.error('Failed to delete snippet');
      }
    }
  };

  const handleCopyCode = () => {
    if (!snippet) return;
    
    navigator.clipboard.writeText(snippet.codeContent)
      .then(() => toast.success('Code copied to clipboard'))
      .catch(() => toast.error('Failed to copy code'));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-12rem)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </button>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {error}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The snippet you're looking for might be private or doesn't exist.
          </p>
          <Link to="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!snippet) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </button>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Snippet Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The snippet you're looking for might be private or doesn't exist.
          </p>
          <Link to="/dashboard">
            <Button>Go to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = user && user._id === snippet.owner._id;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {snippet.title}
              </h1>
              
              <div className="flex flex-wrap items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
                <div className="flex items-center mr-4">
                  <User className="h-4 w-4 mr-1" />
                  <span>{snippet.owner.username}</span>
                </div>
                <div className="flex items-center mr-4">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{new Date(snippet.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  {snippet.isPublic ? (
                    <span className="flex items-center text-success-600 dark:text-success-400">
                      <Eye className="h-4 w-4 mr-1" />
                      Public
                    </span>
                  ) : (
                    <span className="flex items-center text-gray-500 dark:text-gray-400">
                      <EyeOff className="h-4 w-4 mr-1" />
                      Private
                    </span>
                  )}
                </div>
              </div>
            </div>

            {isOwner && (
              <div className="flex space-x-2">
                <Link to={`/snippets/${snippet._id}/edit`}>
                  <Button variant="outline" size="sm" className="flex items-center">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </Link>
                <Button 
                  variant="danger" 
                  size="sm" 
                  onClick={handleDelete}
                  className="flex items-center"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </Button>
              </div>
            )}
          </div>

          {snippet.description && (
            <div className="mb-6">
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {snippet.description}
              </p>
            </div>
          )}

          <div className="mb-6">
            <div className="flex flex-wrap items-center mb-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 mr-2">
                {snippet.codeCategory}
              </span>
              
              {snippet.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 mr-2 mb-2"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="relative">
              <button
                onClick={handleCopyCode}
                className="absolute top-2 right-2 p-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                title="Copy code"
              >
                <Copy className="h-4 w-4" />
              </button>
              <CodeEditor
                value={snippet.codeContent}
                onChange={() => {}}
                language={snippet.codeCategory}
                readOnly={true}
                height="auto"
                theme="dark"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnippetDetailsPage;