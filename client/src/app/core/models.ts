export type Role = 'user' | 'admin';

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile?: string;
  role: Role;
  addresses: Address[];
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: 'milk' | 'curd' | 'paneer' | 'ghee' | 'sweet' | 'butter' | 'drink' | 'combo';
  unit: string;
  price: number;
  mrp: number;
  imageUrl: string;
  stock: number;
  tags: string[];
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product: string;
  name: string;
  unit: string;
  imageUrl: string;
  price: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string | User;
  customer: {
    fullName: string;
    email: string;
    mobile: string;
    address: Address;
  };
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: 'placed' | 'confirmed' | 'packed' | 'out_for_delivery' | 'delivered' | 'cancelled';
  payment: {
    provider: string;
    method: string;
    status: 'pending' | 'paid' | 'failed' | 'refunded';
    providerOrderId?: string;
    providerPaymentId?: string;
    mock?: boolean;
  };
  createdAt: string;
}

export interface HelpQuery {
  _id: string;
  user?: string | User;
  name: string;
  email: string;
  mobile?: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved';
  adminReply?: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
