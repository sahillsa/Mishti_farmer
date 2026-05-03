import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, delay, map, of, tap, throwError } from 'rxjs';
import { AuthResponse, Role, User } from '../models';
import { MOCK_PASSWORDS, MOCK_USERS } from '../mock-data';

const TOKEN_KEY = 'mishti_token';
const USER_KEY = 'mishti_user';
const MOCK_USERS_KEY = 'mishti_mock_users';
const MOCK_PASSWORDS_KEY = 'mishti_mock_passwords';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSubject = new BehaviorSubject<User | null>(this.readStoredUser());
  readonly user$ = this.userSubject.asObservable();
  readonly isLoggedIn$ = this.user$.pipe(map(Boolean));

  constructor(
    private readonly router: Router
  ) {}

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  login(email: string, password: string): Observable<AuthResponse> {
    const normalizedEmail = email.toLowerCase().trim();
    const user = this.readUsers().find((item) => item.email === normalizedEmail);
    const passwords = this.readPasswords();

    if (!user || passwords[normalizedEmail] !== password) {
      return throwError(() => ({ error: { message: 'Invalid email or password.' } })).pipe(delay(250));
    }

    return of({
      token: `design-token-${user.role}-${Date.now()}`,
      user
    }).pipe(
      delay(250),
      tap((response) => this.saveSession(response))
    );
  }

  register(payload: { fullName: string; email: string; mobile?: string; password: string }): Observable<AuthResponse> {
    const normalizedEmail = payload.email.toLowerCase().trim();
    const users = this.readUsers();

    if (users.some((user) => user.email === normalizedEmail)) {
      return throwError(() => ({ error: { message: 'An account already exists with this email.' } })).pipe(delay(250));
    }

    const user: User = {
      id: `user_${Date.now()}`,
      fullName: payload.fullName,
      email: normalizedEmail,
      mobile: payload.mobile,
      role: 'user',
      addresses: []
    };

    this.saveUsers([...users, user]);
    this.savePasswords({ ...this.readPasswords(), [normalizedEmail]: payload.password });

    return of({
      token: `design-token-user-${Date.now()}`,
      user
    }).pipe(
      delay(250),
      tap((response) => this.saveSession(response))
    );
  }

  forgotPassword(email: string): Observable<{ message: string; resetCode?: string }> {
    return of({
      message: 'Password reset is mocked for design preview.',
      resetCode: 'MISHTI-DESIGN'
    }).pipe(delay(250));
  }

  hasRole(role: Role): boolean {
    return this.currentUser?.role === role;
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.userSubject.next(null);
    void this.router.navigateByUrl('/login');
  }

  private saveSession(response: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(response.user));
    this.userSubject.next(response.user);
  }

  private readStoredUser(): User | null {
    const value = localStorage.getItem(USER_KEY);
    return value ? JSON.parse(value) as User : null;
  }

  private readUsers(): User[] {
    const value = localStorage.getItem(MOCK_USERS_KEY);
    return value ? JSON.parse(value) as User[] : MOCK_USERS;
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
  }

  private readPasswords(): Record<string, string> {
    const value = localStorage.getItem(MOCK_PASSWORDS_KEY);
    return value ? JSON.parse(value) as Record<string, string> : MOCK_PASSWORDS;
  }

  private savePasswords(passwords: Record<string, string>): void {
    localStorage.setItem(MOCK_PASSWORDS_KEY, JSON.stringify(passwords));
  }
}
