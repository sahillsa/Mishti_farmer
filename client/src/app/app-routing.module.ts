import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from './core/guards/admin.guard';
import { AuthGuard } from './core/guards/auth.guard';
import { GuestGuard } from './core/guards/guest.guard';
import { MainShellComponent } from './layout/main-shell.component';
import { AccountPage } from './pages/account/account.page';
import { AdminDashboardPage } from './pages/admin/admin-dashboard.page';
import { AdminHelpPage } from './pages/admin/admin-help.page';
import { AdminOrdersPage } from './pages/admin/admin-orders.page';
import { ForgotPasswordPage } from './pages/auth/forgot-password.page';
import { LoginPage } from './pages/auth/login.page';
import { RegisterPage } from './pages/auth/register.page';
import { CartPage } from './pages/cart/cart.page';
import { HelpPage } from './pages/help/help.page';
import { HomePage } from './pages/home/home.page';
import { OrdersPage } from './pages/orders/orders.page';
import { ProductsPage } from './pages/products/products.page';

const routes: Routes = [
  { path: 'login', component: LoginPage, canActivate: [GuestGuard] },
  { path: 'register', component: RegisterPage, canActivate: [GuestGuard] },
  { path: 'forgot-password', component: ForgotPasswordPage, canActivate: [GuestGuard] },
  {
    path: '',
    component: MainShellComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: HomePage },
      { path: 'products', component: ProductsPage },
      { path: 'cart', component: CartPage },
      { path: 'orders', component: OrdersPage },
      { path: 'account', component: AccountPage },
      { path: 'help', component: HelpPage },
      {
        path: 'admin',
        canActivate: [AdminGuard],
        children: [
          { path: 'dashboard', component: AdminDashboardPage },
          { path: 'orders', component: AdminOrdersPage },
          { path: 'help', component: AdminHelpPage },
          { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
      },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
