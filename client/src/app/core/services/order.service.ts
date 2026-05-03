import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Address, CartItem, Order } from '../models';
import { MOCK_ORDERS, MOCK_PRODUCTS } from '../mock-data';
import { AuthService } from './auth.service';

export interface CreateOrderPayload {
  customer: {
    fullName: string;
    email: string;
    mobile: string;
    address: Address;
  };
  items: { productId: string; quantity: number }[];
  payment: {
    status: 'pending' | 'paid';
    providerOrderId?: string;
    providerPaymentId?: string;
    mock?: boolean;
  };
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly storageKey = 'mishti_mock_orders';

  constructor(private readonly auth: AuthService) {}

  create(payload: CreateOrderPayload): Observable<Order> {
    const subtotal = payload.items.reduce((sum, item) => {
      const product = MOCK_PRODUCTS.find((candidate) => candidate._id === item.productId);
      return product ? sum + product.price * item.quantity : sum;
    }, 0);
    const deliveryFee = subtotal === 0 || subtotal >= 699 ? 0 : 40;
    const tax = Math.round(subtotal * 0.05 * 100) / 100;
    const currentUser = this.auth.currentUser;
    const order: Order = {
      _id: `order_${Date.now()}`,
      orderNumber: `MF-DESIGN-${Math.floor(1000 + Math.random() * 9000)}`,
      user: currentUser || payload.customer.fullName,
      customer: payload.customer,
      items: payload.items.map((item) => {
        const product = MOCK_PRODUCTS.find((candidate) => candidate._id === item.productId);
        const price = product?.price || 0;

        return {
          product: item.productId,
          name: product?.name || 'Product',
          unit: product?.unit || '',
          imageUrl: product?.imageUrl || '',
          price,
          quantity: item.quantity,
          lineTotal: price * item.quantity
        };
      }),
      subtotal,
      deliveryFee,
      tax,
      total: subtotal + deliveryFee + tax,
      status: 'placed',
      payment: {
        provider: 'razorpay',
        method: 'razorpay',
        status: payload.payment.status,
        providerOrderId: payload.payment.providerOrderId,
        providerPaymentId: payload.payment.providerPaymentId,
        mock: payload.payment.mock
      },
      createdAt: new Date().toISOString()
    };

    this.save([order, ...this.read()]);
    return of(order).pipe(delay(250));
  }

  myOrders(): Observable<Order[]> {
    const userId = this.auth.currentUser?.id;
    const orders = this.read().filter((order) => {
      if (!userId) {
        return true;
      }

      return typeof order.user === 'string' ? order.user === userId : order.user.id === userId;
    });

    return of(orders).pipe(delay(250));
  }

  allOrders(): Observable<Order[]> {
    return of(this.read()).pipe(delay(250));
  }

  updateStatus(id: string, status: Order['status']): Observable<Order> {
    const orders = this.read();
    const order = orders.find((item) => item._id === id);

    if (order) {
      order.status = status;
      this.save(orders);
    }

    return of(order as Order).pipe(delay(200));
  }

  toOrderItems(items: CartItem[]): { productId: string; quantity: number }[] {
    return items.map((item) => ({ productId: item.product._id, quantity: item.quantity }));
  }

  private read(): Order[] {
    const value = localStorage.getItem(this.storageKey);
    return value ? JSON.parse(value) as Order[] : MOCK_ORDERS;
  }

  private save(orders: Order[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(orders));
  }
}
