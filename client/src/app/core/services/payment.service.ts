import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

export interface RazorpayOrderResponse {
  mock: boolean;
  keyId: string | null;
  order: {
    id: string;
    amount: number;
    currency: 'INR';
    receipt: string;
  };
}

@Injectable({ providedIn: 'root' })
export class PaymentService {
  createRazorpayOrder(amount: number): Observable<RazorpayOrderResponse> {
    return of({
      mock: true,
      keyId: null,
      order: {
        id: `order_design_${Date.now()}`,
        amount: Math.round(amount * 100),
        currency: 'INR',
        receipt: `mf_design_${Date.now()}`
      }
    } satisfies RazorpayOrderResponse).pipe(delay(250));
  }
}
