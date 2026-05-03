import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { protect, requireRole } from '../middleware/auth.js';
import { Product } from '../models/Product.js';

export const productRouter = express.Router();

productRouter.get('/', asyncHandler(async (req, res) => {
  const { category, search, featured } = req.query;
  const filter = { active: true };

  if (category && category !== 'all') {
    filter.category = category;
  }

  if (featured === 'true') {
    filter.featured = true;
  }

  if (search) {
    filter.$or = [
      { name: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
      { tags: new RegExp(search, 'i') }
    ];
  }

  const products = await Product.find(filter).sort({ featured: -1, name: 1 });
  res.json({ products });
}));

productRouter.get('/:id', asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, active: true });

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  res.json({ product });
}));

productRouter.post('/', protect, requireRole('admin'), asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ product });
}));

productRouter.put('/:id', protect, requireRole('admin'), asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  res.json({ product });
}));

productRouter.delete('/:id', protect, requireRole('admin'), asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { active: false }, { new: true });

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  res.json({ product });
}));
