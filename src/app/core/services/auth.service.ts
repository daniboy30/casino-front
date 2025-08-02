import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {
  AuthLoginRequest,
  AuthRegisterRequest,
  AuthLoginResponse,
  AuthRegisterResponse,
  FetchMeResponse,
  User,
} from '../../shared/models/user.model';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { tap, map, switchMap, mapTo } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  #http = inject(HttpClient);
  #router = inject(Router);

  // Estado local reactivo con datos del usuario (User)
  private _user$ = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public userChanges$ = this._user$.asObservable();

  // Carga desde localStorage
  private getUserFromStorage(): User | null {
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
  }

  // Getter directo del usuario
  get user(): User | null {
    return this._user$.value;
  }

  get userId(): string | null {
    return this.user?.id ?? null;
  }

  /** Carga el usuario (memoria > storage > fetch /me) */
  loadUser(): Observable<User | null> {
    if (this.user) return of(this.user);
    const user = this.getUserFromStorage();
    if (user) {
      this._user$.next(user);
      return of(user);
    }
    return this.fetchMe().pipe(tap(user => this._user$.next(user)));
  }

  /** Hace fetch a /me y actualiza memoria + localStorage */
  fetchMe(): Observable<User> {
    return this.#http.get<FetchMeResponse>(`${environment.apiBaseUrl}/me`).pipe(
      map(res => {
        if (!res.data?.user) throw new Error('No user data received');
        localStorage.setItem('user', JSON.stringify(res.data.user));
        this._user$.next(res.data.user);
        return res.data.user;
      })
    );
  }

  /** Login con credenciales, guarda token, luego hace fetch del usuario */
  login(data: AuthLoginRequest): Observable<void> {
    return this.#http.post<AuthLoginResponse>(`${environment.apiBaseUrl}/login`, data).pipe(
      tap(res => localStorage.setItem('access_token', res.data.token)),
      switchMap(() => this.fetchMe()),
      mapTo(void 0)
    );
  }

  /** Registro, luego hace fetch del usuario */
  register(data: AuthRegisterRequest): Observable<void> {
    return this.#http.post<AuthRegisterResponse>(`${environment.apiBaseUrl}/register`, data).pipe(
      mapTo(void 0)
    );
  }

  /** Cierra sesión desde backend y limpia memoria */
  logout(): Observable<void> {
    return this.#http.post(`${environment.apiBaseUrl}/logout`, {}).pipe(
      tap(() => {
        this.clearSession();
        this.#router.navigate(['/login'], { replaceUrl: true });
      }),
      mapTo(void 0)
    );
  }

  /** Cierra sesión forzadamente (sin llamar al backend) */
  forceLogout() {
    this.clearSession();
    this.#router.navigate(['/login'], { replaceUrl: true });
  }

  /** Limpia almacenamiento y estado */
  private clearSession() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    this._user$.next(null);
  }
}
