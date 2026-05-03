import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { CartItem, Product } from '../models';

const CART_KEY = 'mishti_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.readCart());
  readonly items$ = this.itemsSubject.asObservable();
  readonly count$ = this.items$.pipe(map((items) => items.reduce((sum, item) => sum + item.quantity, 0)));

  get items(): CartItem[] {
    return this.itemsSubject.value;
  }

  add(product: Product, quantity = 1): void {
    const items = [...this.items];
    const existing = items.find((item) => item.product._id === product._id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ product, quantity });
    }

    this.save(items);
  }

  update(productId: string, quantity: number): void {
    const items = this.items
      .map((item) => item.product._id === productId ? { ...item, quantity } : item)
      .filter((item) => item.quantity > 0);

    this.save(items);
  }

  remove(productId: string): void {
    this.save(this.items.filter((item) => item.product._id !== productId));
  }

  clear(): void {
    this.save([]);
  }

  totals(): { subtotal: number; deliveryFee: number; tax: number; total: number } {
    const subtotal = this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const deliveryFee = subtotal === 0 || subtotal >= 699 ? 0 : 40;
    const tax = Math.round(subtotal * 0.05 * 100) / 100;

    return {
      subtotal,
      deliveryFee,
      tax,
      total: subtotal + deliveryFee + tax
    };
  }

  private save(items: CartItem[]): void {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    this.itemsSubject.next(items);
  }

  private readCart(): CartItem[] {
    const value = localStorage.getItem(CART_KEY);
    return value ? JSON.parse(value) as CartItem[] : [];
  }
}
