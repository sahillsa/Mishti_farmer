import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {
  products: Product[] = [];
  loading = true;

  constructor(
    private readonly productService: ProductService,
    private readonly cart: CartService
  ) {}

  ngOnInit(): void {
    this.productService.list({ featured: true }).subscribe({
      next: (products) => {
        this.products = products.slice(0, 6);
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  add(product: Product): void {
    this.cart.add(product);
  }
}
