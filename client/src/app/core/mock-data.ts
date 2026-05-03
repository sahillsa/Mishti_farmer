import { HelpQuery, Order, Product, User } from './models';

const image = (id: string): string => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const MOCK_USERS: User[] = [
  {
    id: 'user_001',
    fullName: 'Anchal Customer',
    email: 'user@mishtifarmer.com',
    mobile: '9876543210',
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
    id: 'admin_001',
    fullName: 'Mishti Admin',
    email: 'admin@mishtifarmer.com',
    mobile: '9000000001',
    role: 'admin',
    addresses: []
  }
];

export const MOCK_PASSWORDS: Record<string, string> = {
  'user@mishtifarmer.com': 'User@12345',
  'admin@mishtifarmer.com': 'Admin@12345'
};

export const MOCK_PRODUCTS: Product[] = [
  {
    _id: 'prod_001',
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
    _id: 'prod_002',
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
    _id: 'prod_003',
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
    _id: 'prod_004',
    name: 'Classic Plain Curd',
    slug: 'classic-plain-curd',
    description: 'Thick set curd with a clean, mild taste.',
    category: 'curd',
    unit: '500 g',
    price: 65,
    mrp: 72,
    imageUrl: image('photo-1628088062854-d1870b4553da'),
    stock: 95,
    tags: ['curd', 'probiotic'],
    featured: false
  },
  {
    _id: 'prod_005',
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
    _id: 'prod_006',
    name: 'Malai Paneer Cubes',
    slug: 'malai-paneer-cubes',
    description: 'Ready-to-cook paneer cubes with a rich malai texture.',
    category: 'paneer',
    unit: '200 g',
    price: 126,
    mrp: 140,
    imageUrl: image('photo-1601050690597-df0568f70950'),
    stock: 58,
    tags: ['paneer', 'malai'],
    featured: false
  },
  {
    _id: 'prod_007',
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
    _id: 'prod_008',
    name: 'White Butter',
    slug: 'white-butter',
    description: 'Unsalted fresh white butter for parathas and cooking.',
    category: 'butter',
    unit: '200 g',
    price: 160,
    mrp: 180,
    imageUrl: image('photo-1585238342028-4bbcfc4454a7'),
    stock: 42,
    tags: ['butter', 'unsalted'],
    featured: false
  },
  {
    _id: 'prod_009',
    name: 'Masala Chaas',
    slug: 'masala-chaas',
    description: 'Cooling spiced buttermilk with roasted cumin and mint.',
    category: 'drink',
    unit: '300 ml',
    price: 38,
    mrp: 45,
    imageUrl: image('photo-1626201850121-4c0649d2163f'),
    stock: 140,
    tags: ['chaas', 'drink'],
    featured: false
  },
  {
    _id: 'prod_010',
    name: 'Sweet Lassi',
    slug: 'sweet-lassi',
    description: 'Smooth yogurt drink with a light cardamom finish.',
    category: 'drink',
    unit: '300 ml',
    price: 55,
    mrp: 65,
    imageUrl: image('photo-1544145945-f90425340c7e'),
    stock: 90,
    tags: ['lassi', 'drink'],
    featured: false
  },
  {
    _id: 'prod_011',
    name: 'Kesar Peda',
    slug: 'kesar-peda',
    description: 'Milk sweet with saffron notes and a soft grainy bite.',
    category: 'sweet',
    unit: '250 g',
    price: 190,
    mrp: 220,
    imageUrl: image('photo-1589302168068-964664d93dc0'),
    stock: 50,
    tags: ['sweet', 'peda'],
    featured: false
  },
  {
    _id: 'prod_012',
    name: 'Rasgulla Tin',
    slug: 'rasgulla-tin',
    description: 'Soft chhena dumplings packed in light syrup.',
    category: 'sweet',
    unit: '1 kg',
    price: 245,
    mrp: 275,
    imageUrl: image('photo-1605197183305-6b9d62e30552'),
    stock: 36,
    tags: ['sweet', 'rasgulla'],
    featured: false
  },
  {
    _id: 'prod_013',
    name: 'Creamy Khoya',
    slug: 'creamy-khoya',
    description: 'Slow-reduced milk solids for homemade sweets.',
    category: 'sweet',
    unit: '250 g',
    price: 175,
    mrp: 195,
    imageUrl: image('photo-1602597190463-437f15481bb5'),
    stock: 31,
    tags: ['khoya', 'sweet'],
    featured: false
  },
  {
    _id: 'prod_014',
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
    _id: 'prod_015',
    name: 'Family Sweet Box',
    slug: 'family-sweet-box',
    description: 'Assorted dairy sweets packed for gifting and celebrations.',
    category: 'combo',
    unit: '750 g',
    price: 520,
    mrp: 590,
    imageUrl: image('photo-1605197220878-5d8c1ff4e7a1'),
    stock: 28,
    tags: ['combo', 'sweet', 'gift'],
    featured: false
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    _id: 'order_001',
    orderNumber: 'MF-DESIGN-1001',
    user: MOCK_USERS[0],
    customer: {
      fullName: MOCK_USERS[0].fullName,
      email: MOCK_USERS[0].email,
      mobile: MOCK_USERS[0].mobile || '',
      address: MOCK_USERS[0].addresses[0]
    },
    items: [
      {
        product: MOCK_PRODUCTS[0]._id,
        name: MOCK_PRODUCTS[0].name,
        unit: MOCK_PRODUCTS[0].unit,
        imageUrl: MOCK_PRODUCTS[0].imageUrl,
        price: MOCK_PRODUCTS[0].price,
        quantity: 2,
        lineTotal: 144
      },
      {
        product: MOCK_PRODUCTS[2]._id,
        name: MOCK_PRODUCTS[2].name,
        unit: MOCK_PRODUCTS[2].unit,
        imageUrl: MOCK_PRODUCTS[2].imageUrl,
        price: MOCK_PRODUCTS[2].price,
        quantity: 1,
        lineTotal: 95
      },
      {
        product: MOCK_PRODUCTS[4]._id,
        name: MOCK_PRODUCTS[4].name,
        unit: MOCK_PRODUCTS[4].unit,
        imageUrl: MOCK_PRODUCTS[4].imageUrl,
        price: MOCK_PRODUCTS[4].price,
        quantity: 1,
        lineTotal: 135
      }
    ],
    subtotal: 374,
    deliveryFee: 40,
    tax: 18.7,
    total: 432.7,
    status: 'placed',
    payment: {
      provider: 'razorpay',
      method: 'razorpay',
      status: 'paid',
      providerOrderId: 'order_design_001',
      providerPaymentId: 'pay_design_001',
      mock: true
    },
    createdAt: new Date().toISOString()
  }
];

export const MOCK_HELP_QUERIES: HelpQuery[] = [
  {
    _id: 'query_001',
    user: MOCK_USERS[0],
    name: MOCK_USERS[0].fullName,
    email: MOCK_USERS[0].email,
    mobile: MOCK_USERS[0].mobile,
    subject: 'Delivery time for morning milk',
    message: 'Can I get my daily milk delivered before 8 AM?',
    status: 'open',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'query_002',
    user: MOCK_USERS[0],
    name: MOCK_USERS[0].fullName,
    email: MOCK_USERS[0].email,
    mobile: MOCK_USERS[0].mobile,
    subject: 'Bulk sweets for a small event',
    message: 'Please share pricing for 5 kg of Kesar Peda next week.',
    status: 'in_progress',
    adminReply: 'Our team will call you with the event pricing today.',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];
