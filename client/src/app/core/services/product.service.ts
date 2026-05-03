import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Product } from '../models';
import { MOCK_PRODUCTS } from '../mock-data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  list(params?: { category?: string; search?: string; featured?: boolean }): Observable<Product[]> {
    const search = params?.search?.toLowerCase().trim();
    const products = MOCK_PRODUCTS
      .filter((product) => !params?.featured || product.featured)
      .filter((product) => !params?.category || params.category === 'all' || product.category === params.category)
      .filter((product) => !search
        || product.name.toLowerCase().includes(search)
        || product.description.toLowerCase().includes(search)
        || product.tags.some((tag) => tag.toLowerCase().includes(search)))
      .sort((a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name));

    return of(products).pipe(delay(250));
  }
}
