import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }

  if (!process.env.JWT_SECRET) {
    res.status(500);
    throw new Error('JWT_SECRET is not configured');
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      res.status(401);
      throw new Error('Not authorized, user not found');
    }

    req.user = user;
    console.log(`[auth] ${req.method} ${req.originalUrl} user=${user._id}`);
    return next();
  } catch (error) {
    console.error('[auth] token validation failed:', error.message);
    res.status(401);
    throw new Error('Not authorized, token failed');
  }
});

export { protect };
