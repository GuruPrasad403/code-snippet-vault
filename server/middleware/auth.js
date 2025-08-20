import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Middleware to verify JWT token
export const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required. No token provided.' });
    }
    
    const token = authHeader.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'Authentication required. No token provided.' });
    }
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user by id
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    
    // Attach user to request object
    req.user = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' });
    } else if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' });
    }
    
    console.error('Authentication error:', err);
    res.status(500).json({ message: 'Server error during authentication' });
  }
};

// Middleware to check if user owns a snippet
export const checkSnippetOwnership = async (req, res, next) => {
  try {
    const snippet = await req.snippet;
    
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }
    
    // Check if the authenticated user is the owner
    if (snippet.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied. You are not the owner of this snippet' });
    }
    
    next();
  } catch (err) {
    console.error('Ownership check error:', err);
    res.status(500).json({ message: 'Server error during ownership verification' });
  }
};