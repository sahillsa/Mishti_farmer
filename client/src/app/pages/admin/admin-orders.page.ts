import { Component, OnInit } from '@angular/core';
import { Order } from '../../core/models';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-admin-orders-page',
  standalone: false,
  templateUrl: './admin-orders.page.html',
  styleUrls: ['./admin.scss']
})
export class AdminOrdersPage implements OnInit {
  readonly statuses: Order['status'][] = ['placed', 'confirmed', 'packed', 'out_for_delivery', 'delivered', 'cancelled'];
  orders: Order[] = [];
  loading = true;
  error = '';

  constructor(private readonly orderService: OrderService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.orderService.allOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.error?.message || 'Admin orders could not be loaded.';
        this.loading = false;
      }
    });
  }

  changeStatus(order: Order, status: Order['status']): void {
    this.orderService.updateStatus(order._id, status).subscribe({
      next: (updated) => order.status = updated.status,
      error: (error) => this.error = error.error?.message || 'Order status could not be updated.'
    });
  }

  userName(order: Order): string {
    return typeof order.user === 'string' ? order.customer.fullName : order.user.fullName;
  }
}
