import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { HelpQuery, Order, Product } from '../../core/models';
import { HelpService } from '../../core/services/help.service';
import { OrderService } from '../../core/services/order.service';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: false,
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin.scss']
})
export class AdminDashboardPage implements OnInit {
  products: Product[] = [];
  orders: Order[] = [];
  queries: HelpQuery[] = [];
  loading = true;

  constructor(
    private readonly productService: ProductService,
    private readonly ordersService: OrderService,
    private readonly helpService: HelpService
  ) {}

  ngOnInit(): void {
    forkJoin({
      products: this.productService.list(),
      orders: this.ordersService.allOrders(),
      queries: this.helpService.allQueries()
    }).subscribe({
      next: ({ products, orders, queries }) => {
        this.products = products;
        this.orders = orders;
        this.queries = queries;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  revenue(): number {
    return this.orders.reduce((sum, order) => sum + order.total, 0);
  }

  openQueries(): number {
    return this.queries.filter((query) => query.status !== 'resolved').length;
  }

  activeOrders(): number {
    return this.orders.filter((order) => !['delivered', 'cancelled'].includes(order.status)).length;
  }
}
