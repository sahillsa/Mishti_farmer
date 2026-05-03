import { Component, OnInit } from '@angular/core';
import { HelpQuery } from '../../core/models';
import { HelpService } from '../../core/services/help.service';

@Component({
  selector: 'app-admin-help-page',
  standalone: false,
  templateUrl: './admin-help.page.html',
  styleUrls: ['./admin.scss']
})
export class AdminHelpPage implements OnInit {
  readonly statuses: HelpQuery['status'][] = ['open', 'in_progress', 'resolved'];
  queries: HelpQuery[] = [];
  loading = true;
  error = '';

  constructor(private readonly helpService: HelpService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.helpService.allQueries().subscribe({
      next: (queries) => {
        this.queries = queries;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.error?.message || 'Help queries could not be loaded.';
        this.loading = false;
      }
    });
  }

  changeStatus(query: HelpQuery, status: HelpQuery['status']): void {
    this.helpService.updateStatus(query._id, status, query.adminReply).subscribe({
      next: (updated) => {
        query.status = updated.status;
        query.adminReply = updated.adminReply;
      },
      error: (error) => this.error = error.error?.message || 'Help query could not be updated.'
    });
  }

  saveReply(query: HelpQuery): void {
    this.changeStatus(query, query.status);
  }
}
