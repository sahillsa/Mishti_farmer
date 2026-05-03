import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription, finalize } from 'rxjs';
import { CartItem } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { PaymentService, RazorpayOrderResponse } from '../../core/services/payment.service';

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  handler: (response: RazorpayPaymentResponse) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

@Component({
  selector: 'app-cart-page',
  standalone: false,
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss']
})
export class CartPage implements OnInit, OnDestroy {
  items: CartItem[] = [];
  summary = { subtotal: 0, deliveryFee: 0, tax: 0, total: 0 };
  placing = false;
  error = '';
  success = '';
  private sub?: Subscription;

  readonly form = this.fb.nonNullable.group({
    fullName: [this.auth.currentUser?.fullName || '', [Validators.required]],
    email: [this.auth.currentUser?.email || '', [Validators.required, Validators.email]],
    mobile: [this.auth.currentUser?.mobile || '', [Validators.required]],
    address: this.fb.nonNullable.group({
      line1: [this.auth.currentUser?.addresses?.[0]?.line1 || '', [Validators.required]],
      line2: [this.auth.currentUser?.addresses?.[0]?.line2 || ''],
      city: [this.auth.currentUser?.addresses?.[0]?.city || '', [Validators.required]],
      state: [this.auth.currentUser?.addresses?.[0]?.state || '', [Validators.required]],
      pincode: [this.auth.currentUser?.addresses?.[0]?.pincode || '', [Validators.required]],
      landmark: [this.auth.currentUser?.addresses?.[0]?.landmark || '']
    })
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly cart: CartService,
    private readonly orders: OrderService,
    private readonly payments: PaymentService,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.sub = this.cart.items$.subscribe((items) => {
      this.items = items;
      this.summary = this.cart.totals();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  update(productId: string, quantity: number): void {
    this.cart.update(productId, quantity);
  }

  remove(productId: string): void {
    this.cart.remove(productId);
  }

  quantityFromEvent(event: Event): number {
    const value = Number((event as CustomEvent<{ value: string | number | null }>).detail?.value);
    return Number.isFinite(value) && value > 0 ? value : 1;
  }

  checkout(): void {
    if (!this.items.length) {
      this.error = 'Add products before placing an order.';
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Please complete delivery details.';
      return;
    }

    this.placing = true;
    this.error = '';
    this.success = '';

    this.payments.createRazorpayOrder(this.summary.total).subscribe({
      next: (payment) => this.handlePayment(payment),
      error: (error) => {
        this.error = error.error?.message || 'Payment order could not be created.';
        this.placing = false;
      }
    });
  }

  private handlePayment(payment: RazorpayOrderResponse): void {
    const user = this.auth.currentUser;
    const value = this.form.getRawValue();

    if (!payment.mock && payment.keyId && window.Razorpay && user) {
      const checkout = new window.Razorpay({
        key: payment.keyId,
        amount: payment.order.amount,
        currency: payment.order.currency,
        name: 'Mishti Farmer',
        description: 'Dairy order payment',
        order_id: payment.order.id,
        prefill: {
          name: value.fullName,
          email: value.email,
          contact: value.mobile
        },
        handler: (response) => this.createOrder(payment, response.razorpay_payment_id)
      });
      checkout.open();
      this.placing = false;
      return;
    }

    this.createOrder(payment, payment.mock ? 'pay_mock_local' : undefined);
  }

  private createOrder(payment: RazorpayOrderResponse, providerPaymentId?: string): void {
    const customer = this.form.getRawValue();

    this.orders.create({
      customer,
      items: this.orders.toOrderItems(this.items),
      payment: {
        status: payment.mock || providerPaymentId ? 'paid' : 'pending',
        providerOrderId: payment.order.id,
        providerPaymentId,
        mock: payment.mock
      }
    }).pipe(finalize(() => this.placing = false))
      .subscribe({
        next: () => {
          this.cart.clear();
          this.success = 'Order placed successfully.';
          void this.router.navigateByUrl('/orders');
        },
        error: (error) => this.error = error.error?.message || 'Order could not be placed.'
      });
  }
}
