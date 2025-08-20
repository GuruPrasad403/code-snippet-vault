import Snippet from '../models/Snippet.js';

// Get all snippets for the authenticated user
export const getUserSnippets = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const userId = req.user._id;

    const [snippets, total] = await Promise.all([
      Snippet.find({ owner: userId })
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('owner', 'username')
        .lean(),
      Snippet.countDocuments({ owner: userId })
    ]);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      snippets,
      currentPage: page,
      totalPages,
      totalSnippets: total
    });
  } catch (err) {
    console.error('Get user snippets error:', err);
    res.status(500).json({ message: 'Server error fetching snippets' });
  }
};

// Get public snippets
export const getPublicSnippets = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [snippets, total] = await Promise.all([
      Snippet.find({ isPublic: true })
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('owner', 'username')
        .lean(),
      Snippet.countDocuments({ isPublic: true })
    ]);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      snippets,
      currentPage: page,
      totalPages,
      totalSnippets: total
    });
  } catch (err) {
    console.error('Get public snippets error:', err);
    res.status(500).json({ message: 'Server error fetching public snippets' });
  }
};

// Get a single snippet
export const getSnippetById = async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id)
      .populate('owner', 'username')
      .lean();

    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    // Check access permissions
    const userId = req.user ? req.user._id.toString() : null;
    const isOwner = userId && snippet.owner._id.toString() === userId;

    if (!snippet.isPublic && !isOwner) {
      return res.status(403).json({ message: 'Access denied. This snippet is private' });
    }

    res.status(200).json(snippet);
  } catch (err) {
    console.error('Get snippet by ID error:', err);
    res.status(500).json({ message: 'Server error fetching snippet' });
  }
};

// Create a new snippet
export const createSnippet = async (req, res) => {
  try {
    const { title, description, codeCategory, codeContent, tags, isPublic } = req.body;

    const newSnippet = new Snippet({
      title,
      description,
      codeCategory,
      codeContent,
      tags: tags || [],
      isPublic: isPublic || false,
      owner: req.user._id
    });

    await newSnippet.save();

    res.status(201).json(newSnippet);
  } catch (err) {
    console.error('Create snippet error:', err);
    res.status(500).json({ message: 'Server error creating snippet' });
  }
};

// Update a snippet
export const updateSnippet = async (req, res) => {
  try {
    const { title, description, codeCategory, codeContent, tags, isPublic } = req.body;
    const snippetId = req.params.id;

    // Find snippet and check ownership
    const snippet = await Snippet.findById(snippetId);
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }
    
    if (snippet.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied. You are not the owner of this snippet' });
    }

    // Update snippet
    const updatedSnippet = await Snippet.findByIdAndUpdate(
      snippetId,
      {
        title,
        description,
        codeCategory,
        codeContent,
        tags,
        isPublic
      },
      { new: true, runValidators: true }
    ).populate('owner', 'username');

    res.status(200).json(updatedSnippet);
  } catch (err) {
    console.error('Update snippet error:', err);
    res.status(500).json({ message: 'Server error updating snippet' });
  }
};

// Delete a snippet
export const deleteSnippet = async (req, res) => {
  try {
    const snippetId = req.params.id;

    // Find snippet and check ownership
    const snippet = await Snippet.findById(snippetId);
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }
    
    if (snippet.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied. You are not the owner of this snippet' });
    }

    // Delete snippet
    await Snippet.findByIdAndDelete(snippetId);

    res.status(200).json({ message: 'Snippet deleted successfully' });
  } catch (err) {
    console.error('Delete snippet error:', err);
    res.status(500).json({ message: 'Server error deleting snippet' });
  }
};

// Search snippets
export const searchSnippets = async (req, res) => {
  try {
    const { q, tags } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const userId = req.user ? req.user._id : null;

    // Build query
    let query = {};
    
    // Text search
    if (q) {
      query.$text = { $search: q };
    }
    
    // Filter by tags if provided
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      query.tags = { $in: tagArray };
    }
    
    // Filter by access permission (public or owned by user)
    if (userId) {
      query.$or = [{ isPublic: true }, { owner: userId }];
    } else {
      query.isPublic = true;
    }

    // Execute query with pagination
    const [snippets, total] = await Promise.all([
      Snippet.find(query)
        .sort({ score: { $meta: 'textScore' }, updatedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('owner', 'username')
        .lean(),
      Snippet.countDocuments(query)
    ]);

    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      snippets,
      currentPage: page,
      totalPages,
      totalSnippets: total
    });
  } catch (err) {
    console.error('Search snippets error:', err);
    res.status(500).json({ message: 'Server error searching snippets' });
  }
};