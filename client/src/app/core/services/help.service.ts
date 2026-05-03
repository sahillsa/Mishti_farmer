import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { HelpQuery } from '../models';
import { MOCK_HELP_QUERIES } from '../mock-data';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class HelpService {
  private readonly storageKey = 'mishti_mock_help_queries';

  constructor(private readonly auth: AuthService) {}

  create(payload: { subject: string; message: string; mobile?: string }): Observable<HelpQuery> {
    const user = this.auth.currentUser;
    const query: HelpQuery = {
      _id: `query_${Date.now()}`,
      user: user || undefined,
      name: user?.fullName || 'Design User',
      email: user?.email || 'design@mishtifarmer.com',
      mobile: payload.mobile || user?.mobile,
      subject: payload.subject,
      message: payload.message,
      status: 'open',
      createdAt: new Date().toISOString()
    };

    this.save([query, ...this.read()]);
    return of(query).pipe(delay(250));
  }

  myQueries(): Observable<HelpQuery[]> {
    const userId = this.auth.currentUser?.id;
    const queries = this.read().filter((query) => {
      if (!userId || !query.user) {
        return true;
      }

      return typeof query.user === 'string' ? query.user === userId : query.user.id === userId;
    });

    return of(queries).pipe(delay(250));
  }

  allQueries(): Observable<HelpQuery[]> {
    return of(this.read()).pipe(delay(250));
  }

  updateStatus(id: string, status: HelpQuery['status'], adminReply?: string): Observable<HelpQuery> {
    const queries = this.read();
    const query = queries.find((item) => item._id === id);

    if (query) {
      query.status = status;
      query.adminReply = adminReply;
      this.save(queries);
    }

    return of(query as HelpQuery).pipe(delay(200));
  }

  private read(): HelpQuery[] {
    const value = localStorage.getItem(this.storageKey);
    return value ? JSON.parse(value) as HelpQuery[] : MOCK_HELP_QUERIES;
  }

  private save(queries: HelpQuery[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(queries));
  }
}
