import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { HelpQuery } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { HelpService } from '../../core/services/help.service';

@Component({
  selector: 'app-help-page',
  standalone: false,
  templateUrl: './help.page.html',
  styleUrls: ['./help.page.scss']
})
export class HelpPage implements OnInit {
  queries: HelpQuery[] = [];
  loading = true;
  submitting = false;
  error = '';
  success = '';

  readonly form = this.fb.nonNullable.group({
    mobile: [this.auth.currentUser?.mobile || ''],
    subject: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly help: HelpService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.help.myQueries().subscribe({
      next: (queries) => {
        this.queries = queries;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.error = '';
    this.success = '';

    this.help.create(this.form.getRawValue())
      .pipe(finalize(() => this.submitting = false))
      .subscribe({
        next: () => {
          this.success = 'Your query has been sent.';
          this.form.patchValue({ subject: '', message: '' });
          this.load();
        },
        error: (error) => this.error = error.error?.message || 'Query could not be sent.'
      });
  }
}
