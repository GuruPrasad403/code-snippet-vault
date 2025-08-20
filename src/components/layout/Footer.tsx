import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Github, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 shadow-inner py-6 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Code className="h-6 w-6 text-primary-600" />
            <span className="ml-2 text-lg font-bold text-gray-800 dark:text-white">
              CodeSnippetVault
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center">
            <div className="flex space-x-4 mb-4 md:mb-0 md:mr-8">
              <Link 
                to="/" 
                className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-500 text-sm"
              >
                Home
              </Link>
              <Link 
                to="/search" 
                className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-500 text-sm"
              >
                Search
              </Link>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-500 text-sm flex items-center"
              >
                <Github className="h-4 w-4 mr-1" />
                GitHub
              </a>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 text-sm text-center md:text-right">
              Made with <Heart className="h-4 w-4 text-error-500 inline mx-1" /> for developers, &copy; {new Date().getFullYear()} CodeSnippetVault
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;