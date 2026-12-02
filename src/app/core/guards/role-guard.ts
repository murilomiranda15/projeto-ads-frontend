import { inject } from '@angular/core';

import {
    CanActivateFn,
    Router
} from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {

    const auth = inject(AuthService);
    const router = inject(Router);

    if (!auth.tokenValido()) {
        return router.createUrlTree(['/login']);
    }

    const perfis = route.data['perfis'] as string[];

    const perfil = auth.perfil();

    if (perfil && perfis?.includes(perfil)) {
        return true;
    }

    return router.createUrlTree(['/dashboard']);

};
