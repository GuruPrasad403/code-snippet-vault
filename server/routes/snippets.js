import express from 'express';
import {
  getUserSnippets,
  getPublicSnippets,
  getSnippetById,
  createSnippet,
  updateSnippet,
  deleteSnippet,
  searchSnippets
} from '../controllers/snippetController.js';
import { authenticate } from '../middleware/auth.js';
import {
  validateSnippet,
  validateSnippetId,
  validateSearch,
  validatePagination
} from '../middleware/validators.js';

const router = express.Router();

// @route   GET /api/snippets
// @desc    Get all snippets for the authenticated user
// @access  Private
router.get('/', authenticate, validatePagination, getUserSnippets);

// @route   GET /api/snippets/public
// @desc    Get all public snippets
// @access  Public
router.get('/public', validatePagination, getPublicSnippets);

// @route   GET /api/snippets/search
// @desc    Search snippets
// @access  Public (will show only public snippets) or Private (will show public + own)
router.get('/search', validateSearch, searchSnippets);

// @route   GET /api/snippets/:id
// @desc    Get snippet by ID
// @access  Public (if snippet is public) or Private (if user owns the snippet)
router.get('/:id', validateSnippetId, getSnippetById);

// @route   POST /api/snippets
// @desc    Create a new snippet
// @access  Private
router.post('/', authenticate, validateSnippet, createSnippet);

// @route   PUT /api/snippets/:id
// @desc    Update a snippet
// @access  Private (only owner)
router.put('/:id', authenticate, validateSnippetId, validateSnippet, updateSnippet);

// @route   DELETE /api/snippets/:id
// @desc    Delete a snippet
// @access  Private (only owner)
router.delete('/:id', authenticate, validateSnippetId, deleteSnippet);

export default router;