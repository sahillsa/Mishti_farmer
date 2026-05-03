import bcrypt from 'bcryptjs';
import express from 'express';
import jwt from 'jsonwebtoken';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { protect } from '../middleware/auth.js';
import { User } from '../models/User.js';

export const authRouter = express.Router();

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_SECRET || 'dev-secret-change-me',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function toSafeUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    role: user.role,
    addresses: user.addresses || []
  };
}

authRouter.post('/register', asyncHandler(async (req, res) => {
  const { fullName, email, mobile, password } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Full name, email, and password are required.' });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: 'An account already exists with this email.' });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ fullName, email, mobile, passwordHash, role: 'user' });

  res.status(201).json({
    token: signToken(user),
    user: toSafeUser(user)
  });
}));

authRouter.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  const isValid = user ? await bcrypt.compare(password, user.passwordHash) : false;

  if (!user || !isValid) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  res.json({
    token: signToken(user),
    user: toSafeUser(user)
  });
}));

authRouter.post('/forgot-password', asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required.' });
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.json({ message: 'If the email exists, reset instructions have been prepared.' });
  }

  res.json({
    message: 'Password reset is mocked for local development.',
    resetCode: 'MISHTI-RESET-2026'
  });
}));

authRouter.get('/me', protect, asyncHandler(async (req, res) => {
  res.json({ user: toSafeUser(req.user) });
}));
