import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-products-page',
  standalone: false,
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss']
})
export class ProductsPage implements OnInit {
  readonly categories = ['all', 'milk', 'curd', 'paneer', 'ghee', 'sweet', 'butter', 'drink', 'combo'];
  products: Product[] = [];
  category = 'all';
  search = '';
  loading = true;
  error = '';

  constructor(
    private readonly productService: ProductService,
    private readonly cart: CartService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.productService.list({ category: this.category, search: this.search }).subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.error?.message || 'Products could not be loaded.';
        this.loading = false;
      }
    });
  }

  add(product: Product): void {
    this.cart.add(product);
  }
}
