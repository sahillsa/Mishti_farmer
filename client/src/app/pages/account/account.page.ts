import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-account-page',
  standalone: false,
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss']
})
export class AccountPage {
  readonly user$ = this.auth.user$;

  constructor(private readonly auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
