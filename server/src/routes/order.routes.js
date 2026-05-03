import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { protect, requireRole } from '../middleware/auth.js';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';

export const orderRouter = express.Router();

const DELIVERY_FEE = 40;
const TAX_RATE = 0.05;

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

orderRouter.use(protect);

orderRouter.post('/', asyncHandler(async (req, res) => {
  const { items = [], customer, payment = {} } = req.body;

  if (!items.length) {
    return res.status(400).json({ message: 'Add at least one product to place an order.' });
  }

  if (!customer?.mobile || !customer?.address?.line1 || !customer?.address?.city || !customer?.address?.state || !customer?.address?.pincode) {
    return res.status(400).json({ message: 'Customer mobile and complete delivery address are required.' });
  }

  const productIds = items.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds }, active: true });
  const productMap = new Map(products.map((product) => [product._id.toString(), product]));

  const orderItems = items.map((item) => {
    const product = productMap.get(item.productId);
    if (!product) {
      const error = new Error('One or more products are no longer available.');
      error.statusCode = 400;
      throw error;
    }

    const quantity = Number(item.quantity || 1);
    const lineTotal = roundMoney(product.price * quantity);

    return {
      product: product._id,
      name: product.name,
      unit: product.unit,
      imageUrl: product.imageUrl,
      price: product.price,
      quantity,
      lineTotal
    };
  });

  const subtotal = roundMoney(orderItems.reduce((sum, item) => sum + item.lineTotal, 0));
  const deliveryFee = subtotal >= 699 ? 0 : DELIVERY_FEE;
  const tax = roundMoney(subtotal * TAX_RATE);
  const total = roundMoney(subtotal + deliveryFee + tax);

  const order = await Order.create({
    user: req.user._id,
    customer: {
      fullName: customer.fullName || req.user.fullName,
      email: customer.email || req.user.email,
      mobile: customer.mobile,
      address: customer.address
    },
    items: orderItems,
    subtotal,
    deliveryFee,
    tax,
    total,
    status: 'placed',
    payment: {
      provider: 'razorpay',
      method: 'razorpay',
      status: payment.status || 'pending',
      providerOrderId: payment.providerOrderId,
      providerPaymentId: payment.providerPaymentId,
      mock: Boolean(payment.mock)
    }
  });

  res.status(201).json({ order });
}));

orderRouter.get('/my', asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
}));

orderRouter.get('/', requireRole('admin'), asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'fullName email mobile role')
    .sort({ createdAt: -1 });

  res.json({ orders });
}));

orderRouter.get('/:id', asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'fullName email mobile role');

  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  const isOwner = order.user._id.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You are not allowed to view this order.' });
  }

  res.json({ order });
}));

orderRouter.patch('/:id/status', requireRole('admin'), asyncHandler(async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, {
    new: true,
    runValidators: true
  }).populate('user', 'fullName email mobile role');

  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }

  res.json({ order });
}));
