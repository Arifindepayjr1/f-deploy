import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from 'app/core/auth/service';
import { UserPayload } from 'helper/interfaces/payload.interface';
import jwt_decode from 'jwt-decode';
import { UserService } from 'app/core/user/service';

export const AuthGuard: CanActivateFn | CanActivateChildFn = () => {

    const router: Router = inject(Router);
    const authService = inject(AuthService);
    const userService = inject(UserService);
    const token = authService?.accessToken;
    if (token) {
        const tokenPayload: UserPayload = jwt_decode(token);
        if (tokenPayload) {
            userService.user = tokenPayload.user;
            return of(true);
        }
    }
    // Not Allow the access
    return of(router.parseUrl('/auth/sign-in'));
};
