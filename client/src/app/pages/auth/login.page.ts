import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: false,
  templateUrl: './login.page.html',
  styleUrls: ['./auth.scss']
})
export class LoginPage {
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });
  loading = false;
  error = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  useDemo(role: 'user' | 'admin'): void {
    this.form.setValue(role === 'admin'
      ? { email: 'admin@mishtifarmer.com', password: 'Admin@12345' }
      : { email: 'user@mishtifarmer.com', password: 'User@12345' });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';
    const { email, password } = this.form.getRawValue();

    this.auth.login(email, password)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: ({ user }) => {
          void this.router.navigateByUrl(user.role === 'admin' ? '/admin/dashboard' : '/home');
        },
        error: (error) => this.error = error.error?.message || 'Login failed.'
      });
  }
}
