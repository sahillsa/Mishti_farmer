import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { protect, requireRole } from '../middleware/auth.js';
import { HelpQuery } from '../models/HelpQuery.js';

export const helpRouter = express.Router();

helpRouter.use(protect);

helpRouter.post('/', asyncHandler(async (req, res) => {
  const { subject, message, mobile } = req.body;

  if (!subject || !message) {
    return res.status(400).json({ message: 'Subject and message are required.' });
  }

  const query = await HelpQuery.create({
    user: req.user._id,
    name: req.user.fullName,
    email: req.user.email,
    mobile: mobile || req.user.mobile,
    subject,
    message
  });

  res.status(201).json({ query });
}));

helpRouter.get('/my', asyncHandler(async (req, res) => {
  const queries = await HelpQuery.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ queries });
}));

helpRouter.get('/', requireRole('admin'), asyncHandler(async (req, res) => {
  const queries = await HelpQuery.find()
    .populate('user', 'fullName email mobile role')
    .sort({ createdAt: -1 });

  res.json({ queries });
}));

helpRouter.patch('/:id/status', requireRole('admin'), asyncHandler(async (req, res) => {
  const { status, adminReply } = req.body;

  const query = await HelpQuery.findByIdAndUpdate(req.params.id, { status, adminReply }, {
    new: true,
    runValidators: true
  }).populate('user', 'fullName email mobile role');

  if (!query) {
    return res.status(404).json({ message: 'Help query not found.' });
  }

  res.json({ query });
}));
