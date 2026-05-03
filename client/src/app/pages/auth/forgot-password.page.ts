import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password-page',
  standalone: false,
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./auth.scss']
})
export class ForgotPasswordPage {
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]]
  });
  loading = false;
  message = '';
  error = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService
  ) {}

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.message = '';
    this.error = '';

    this.auth.forgotPassword(this.form.getRawValue().email)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (response) => this.message = response.resetCode
          ? `${response.message} Code: ${response.resetCode}`
          : response.message,
        error: (error) => this.error = error.error?.message || 'Could not prepare password reset.'
      });
  }
}
