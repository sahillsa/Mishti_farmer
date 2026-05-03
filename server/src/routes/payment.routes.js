import crypto from 'node:crypto';
import express from 'express';
import Razorpay from 'razorpay';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { protect } from '../middleware/auth.js';

export const paymentRouter = express.Router();

paymentRouter.use(protect);

paymentRouter.post('/razorpay-order', asyncHandler(async (req, res) => {
  const amount = Number(req.body.amount || 0);

  if (!amount || amount < 1) {
    return res.status(400).json({ message: 'Valid amount is required.' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const receipt = `mf_${Date.now()}`;

  if (!keyId || !keySecret) {
    return res.json({
      mock: true,
      keyId: null,
      order: {
        id: `order_mock_${crypto.randomBytes(8).toString('hex')}`,
        amount: Math.round(amount * 100),
        currency: 'INR',
        receipt
      }
    });
  }

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency: 'INR',
    receipt
  });

  res.json({ mock: false, keyId, order });
}));
