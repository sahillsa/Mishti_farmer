import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDb } from './config/db.js';
import { HelpQuery } from './models/HelpQuery.js';
import { Order } from './models/Order.js';
import { Product } from './models/Product.js';
import { User } from './models/User.js';

const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const products = [
  {
    name: 'Farm Fresh Cow Milk',
    slug: 'farm-fresh-cow-milk',
    description: 'Pasteurized cow milk sourced daily from local farms.',
    category: 'milk',
    unit: '1 L',
    price: 72,
    mrp: 78,
    imageUrl: image('photo-1550583724-b2692b85b150'),
    stock: 120,
    tags: ['milk', 'fresh', 'daily'],
    featured: true
  },
  {
    name: 'A2 Buffalo Milk',
    slug: 'a2-buffalo-milk',
    description: 'Creamy high-fat buffalo milk for tea, sweets, and curd.',
    category: 'milk',
    unit: '1 L',
    price: 92,
    mrp: 99,
    imageUrl: image('photo-1563636619-e9143da7973b'),
    stock: 80,
    tags: ['buffalo milk', 'a2'],
    featured: true
  },
  {
    name: 'Mishti Dahi',
    slug: 'mishti-dahi',
    description: 'Bengal-style sweet curd made in small batches.',
    category: 'curd',
    unit: '400 g',
    price: 95,
    mrp: 110,
    imageUrl: image('photo-1488477181946-6428a0291777'),
    stock: 70,
    tags: ['curd', 'sweet', 'dessert'],
    featured: true
  },
  {
    name: 'Classic Plain Curd',
    slug: 'classic-plain-curd',
    description: 'Thick set curd with a clean, mild taste.',
    category: 'curd',
    unit: '500 g',
    price: 65,
    mrp: 72,
    imageUrl: image('photo-1628088062854-d1870b4553da'),
    stock: 95,
    tags: ['curd', 'probiotic']
  },
  {
    name: 'Fresh Paneer Block',
    slug: 'fresh-paneer-block',
    description: 'Soft paneer for curries, snacks, and grilling.',
    category: 'paneer',
    unit: '250 g',
    price: 135,
    mrp: 150,
    imageUrl: image('photo-1631452180519-c014fe946bc7'),
    stock: 65,
    tags: ['paneer', 'protein'],
    featured: true
  },
  {
    name: 'Malai Paneer Cubes',
    slug: 'malai-paneer-cubes',
    description: 'Ready-to-cook paneer cubes with a rich malai texture.',
    category: 'paneer',
    unit: '200 g',
    price: 126,
    mrp: 140,
    imageUrl: image('photo-1601050690597-df0568f70950'),
    stock: 58,
    tags: ['paneer', 'malai']
  },
  {
    name: 'Bilona Cow Ghee',
    slug: 'bilona-cow-ghee',
    description: 'Aromatic ghee prepared using the traditional bilona method.',
    category: 'ghee',
    unit: '500 ml',
    price: 610,
    mrp: 680,
    imageUrl: image('photo-1589985270826-4b7bb135bc9d'),
    stock: 35,
    tags: ['ghee', 'bilona'],
    featured: true
  },
  {
    name: 'White Butter',
    slug: 'white-butter',
    description: 'Unsalted fresh white butter for parathas and cooking.',
    category: 'butter',
    unit: '200 g',
    price: 160,
    mrp: 180,
    imageUrl: image('photo-1585238342028-4bbcfc4454a7'),
    stock: 42,
    tags: ['butter', 'unsalted']
  },
  {
    name: 'Masala Chaas',
    slug: 'masala-chaas',
    description: 'Cooling spiced buttermilk with roasted cumin and mint.',
    category: 'drink',
    unit: '300 ml',
    price: 38,
    mrp: 45,
    imageUrl: image('photo-1626201850121-4c0649d2163f'),
    stock: 140,
    tags: ['chaas', 'drink']
  },
  {
    name: 'Sweet Lassi',
    slug: 'sweet-lassi',
    description: 'Smooth yogurt drink with a light cardamom finish.',
    category: 'drink',
    unit: '300 ml',
    price: 55,
    mrp: 65,
    imageUrl: image('photo-1544145945-f90425340c7e'),
    stock: 90,
    tags: ['lassi', 'drink']
  },
  {
    name: 'Kesar Peda',
    slug: 'kesar-peda',
    description: 'Milk sweet with saffron notes and a soft grainy bite.',
    category: 'sweet',
    unit: '250 g',
    price: 190,
    mrp: 220,
    imageUrl: image('photo-1589302168068-964664d93dc0'),
    stock: 50,
    tags: ['sweet', 'peda']
  },
  {
    name: 'Rasgulla Tin',
    slug: 'rasgulla-tin',
    description: 'Soft chhena dumplings packed in light syrup.',
    category: 'sweet',
    unit: '1 kg',
    price: 245,
    mrp: 275,
    imageUrl: image('photo-1605197183305-6b9d62e30552'),
    stock: 36,
    tags: ['sweet', 'rasgulla']
  },
  {
    name: 'Creamy Khoya',
    slug: 'creamy-khoya',
    description: 'Slow-reduced milk solids for homemade sweets.',
    category: 'sweet',
    unit: '250 g',
    price: 175,
    mrp: 195,
    imageUrl: image('photo-1602597190463-437f15481bb5'),
    stock: 31,
    tags: ['khoya', 'sweet']
  },
  {
    name: 'Breakfast Dairy Combo',
    slug: 'breakfast-dairy-combo',
    description: 'Milk, paneer, curd, and butter bundled for busy mornings.',
    category: 'combo',
    unit: 'Pack of 4',
    price: 410,
    mrp: 460,
    imageUrl: image('photo-1542838132-92c53300491e'),
    stock: 45,
    tags: ['combo', 'family'],
    featured: true
  },
  {
    name: 'Family Sweet Box',
    slug: 'family-sweet-box',
    description: 'Assorted dairy sweets packed for gifting and celebrations.',
    category: 'combo',
    unit: '750 g',
    price: 520,
    mrp: 590,
    imageUrl: image('photo-1605197220878-5d8c1ff4e7a1'),
    stock: 28,
    tags: ['combo', 'sweet', 'gift']
  }
];

await connectDb();

await Promise.all([
  User.deleteMany({}),
  Product.deleteMany({}),
  Order.deleteMany({}),
  HelpQuery.deleteMany({})
]);

const passwordHash = await bcrypt.hash('User@12345', 12);
const adminPasswordHash = await bcrypt.hash('Admin@12345', 12);

const [user, admin] = await User.create([
  {
    fullName: 'Anchal Customer',
    email: 'user@mishtifarmer.com',
    mobile: '9876543210',
    passwordHash,
    role: 'user',
    addresses: [
      {
        line1: 'Flat 204, Green Residency',
        line2: 'Near City Park',
        city: 'Kolkata',
        state: 'West Bengal',
        pincode: '700001',
        landmark: 'Opposite milk booth'
      }
    ]
  },
  {
    fullName: 'Mishti Admin',
    email: 'admin@mishtifarmer.com',
    mobile: '9000000001',
    passwordHash: adminPasswordHash,
    role: 'admin'
  }
]);

const createdProducts = await Product.insertMany(products);

const sampleItems = createdProducts.slice(0, 3).map((product, index) => {
  const quantity = index + 1;
  return {
    product: product._id,
    name: product.name,
    unit: product.unit,
    imageUrl: product.imageUrl,
    price: product.price,
    quantity,
    lineTotal: product.price * quantity
  };
});

const subtotal = sampleItems.reduce((sum, item) => sum + item.lineTotal, 0);
const deliveryFee = subtotal >= 699 ? 0 : 40;
const tax = Math.round(subtotal * 0.05 * 100) / 100;

await Order.create({
  user: user._id,
  customer: {
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    address: user.addresses[0]
  },
  items: sampleItems,
  subtotal,
  deliveryFee,
  tax,
  total: subtotal + deliveryFee + tax,
  status: 'placed',
  payment: {
    provider: 'razorpay',
    method: 'razorpay',
    status: 'paid',
    providerOrderId: 'order_seed_mishti_001',
    providerPaymentId: 'pay_seed_mishti_001',
    mock: true
  }
});

await HelpQuery.create([
  {
    user: user._id,
    name: user.fullName,
    email: user.email,
    mobile: user.mobile,
    subject: 'Delivery time for morning milk',
    message: 'Can I get my daily milk delivered before 8 AM?',
    status: 'open'
  },
  {
    user: user._id,
    name: user.fullName,
    email: user.email,
    mobile: user.mobile,
    subject: 'Bulk sweets for a small event',
    message: 'Please share pricing for 5 kg of Kesar Peda next week.',
    status: 'in_progress',
    adminReply: 'Our team will call you with the event pricing today.'
  }
]);

console.log('Seed completed.');
console.table([
  { role: 'user', email: user.email, password: 'User@12345' },
  { role: 'admin', email: admin.email, password: 'Admin@12345' }
]);
console.log(`${createdProducts.length} products inserted.`);

await mongoose.connection.close();
