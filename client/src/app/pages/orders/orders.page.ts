import { Component, OnInit } from '@angular/core';
import { Order } from '../../core/models';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-orders-page',
  standalone: false,
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss']
})
export class OrdersPage implements OnInit {
  orders: Order[] = [];
  loading = true;
  error = '';

  constructor(private readonly orderService: OrderService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.orderService.myOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.error?.message || 'Orders could not be loaded.';
        this.loading = false;
      }
    });
  }

  address(order: Order): string {
    const address = order.customer.address;
    return [address.line1, address.line2, address.city, address.state, address.pincode]
      .filter(Boolean)
      .join(', ');
  }
}
