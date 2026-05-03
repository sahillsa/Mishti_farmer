import { Component } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { CartService } from '../core/services/cart.service';

interface NavItem {
  label: string;
  icon: string;
  path: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-main-shell',
  standalone: false,
  templateUrl: './main-shell.component.html',
  styleUrls: ['./main-shell.component.scss']
})
export class MainShellComponent {
  readonly user$ = this.auth.user$;
  readonly count$ = this.cart.count$;
  readonly navItems: NavItem[] = [
    { label: 'Home', icon: 'home-outline', path: '/home' },
    { label: 'Products', icon: 'storefront-outline', path: '/products' },
    { label: 'Cart', icon: 'bag-handle-outline', path: '/cart' },
    { label: 'Orders', icon: 'receipt-outline', path: '/orders' },
    { label: 'Help', icon: 'chatbubble-ellipses-outline', path: '/help' },
    { label: 'Account', icon: 'person-circle-outline', path: '/account' },
    { label: 'Admin', icon: 'shield-checkmark-outline', path: '/admin/dashboard', adminOnly: true }
  ];

  constructor(
    readonly auth: AuthService,
    private readonly cart: CartService
  ) {}

  logout(): void {
    this.auth.logout();
  }
}
