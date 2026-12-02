import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse } from '../../models/auth.model';
import { jwtDecode } from 'jwt-decode';
import { JwtPayload } from '../../models/jwt-payload.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private chave = 'financeiro.sessao';
  private sessao = signal<LoginResponse | null>(this.restaurar());
  readonly token = computed(() => this.sessao()?.token ?? null);
  readonly autenticado = computed(() => !!this.token());
  readonly usuario = computed<JwtPayload | null>(() => {
      const token = this.token();
      if (!token) {
          return null;
      }
      try {
          return jwtDecode<JwtPayload>(token);
      } catch {
          return null;
      }
  });
  readonly perfil = computed(() => this.usuario()?.perfil ?? null);
  readonly nomeUsuario = computed(() => this.usuario()?.nome ?? '' );
  readonly isAdmin = computed(() => this.perfil() === 'ADMIN' );

  login(dados: LoginRequest) {
    return this.http.post<LoginResponse>(
      `${environment.apiUrl}/auth/login`, dados
    ).pipe(tap(res => {
      sessionStorage.setItem(this.chave, JSON.stringify(res));
      this.sessao.set(res);
    }));
  }
  logout() {
    sessionStorage.removeItem(this.chave);
    this.sessao.set(null);
  }
  
  private restaurar(): LoginResponse | null {
    try {
      return JSON.parse(sessionStorage.getItem(this.chave) ?? 'null');
    } catch { return null; }
  }
  
  tokenValido(): boolean {
    const usuario = this.usuario();
    return usuario !== null && usuario.exp * 1000 > Date.now();
  }
}

