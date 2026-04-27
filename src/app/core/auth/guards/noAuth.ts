import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { of } from 'rxjs';
import jwt_decode from 'jwt-decode';
import { AuthService } from 'app/core/auth/service';
import { UserPayload } from 'helper/interfaces/payload.interface';
import { UserService } from 'app/core/user/service';

export const NoAuthGuard: CanActivateFn | CanActivateChildFn = (_route, _state) => {

    const router: Router = inject(Router);
    const authService = inject(AuthService);
    const userService = inject(UserService);
    const token = authService?.accessToken;
    if (token) {
        const tokenPayload: UserPayload = jwt_decode(token);
        if (tokenPayload) {
            userService.user = tokenPayload.user;

            return of(router.parseUrl(''));
        }
    }
    // Allow the access
    return of(true);
};
