import { inject } from '@angular/core';

import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { Router } from '@angular/router';

import {
  catchError,
  throwError
} from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

export const errorInterceptor: HttpInterceptorFn =
  (req, next) => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return next(req).pipe(
      catchError((erro: HttpErrorResponse) => {
        const requisicaoApi =
          req.url.startsWith(
            `${environment.apiUrl}/`
          );

        const login =
          req.url ===
          `${environment.apiUrl}/auth/login`;

        if (erro.status === 401 &&
          requisicaoApi &&
          !login) {
          auth.logout();
          router.navigate(['/login']);
        }
        return throwError(() => erro);
      })
    );
  };
