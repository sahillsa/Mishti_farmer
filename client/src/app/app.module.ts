import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  bagHandleOutline,
  cardOutline,
  chatbubbleEllipsesOutline,
  chevronForwardOutline,
  cubeOutline,
  homeOutline,
  listOutline,
  logOutOutline,
  menuOutline,
  personCircleOutline,
  receiptOutline,
  searchOutline,
  shieldCheckmarkOutline,
  storefrontOutline,
  trashOutline
} from 'ionicons/icons';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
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

addIcons({
  bagHandleOutline,
  cardOutline,
  chatbubbleEllipsesOutline,
  chevronForwardOutline,
  cubeOutline,
  homeOutline,
  listOutline,
  logOutOutline,
  menuOutline,
  personCircleOutline,
  receiptOutline,
  searchOutline,
  shieldCheckmarkOutline,
  storefrontOutline,
  trashOutline
});

@NgModule({
  declarations: [
    AppComponent,
    MainShellComponent,
    HomePage,
    ProductsPage,
    CartPage,
    OrdersPage,
    AccountPage,
    HelpPage,
    LoginPage,
    RegisterPage,
    ForgotPasswordPage,
    AdminDashboardPage,
    AdminOrdersPage,
    AdminHelpPage
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule.forRoot(),
    AppRoutingModule
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
