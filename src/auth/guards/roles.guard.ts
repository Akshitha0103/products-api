import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { ROLES_KEY } from "../decorators/roles.decorator.js";


@Injectable()
export class Rolesguard implements CanActivate {
    constructor(private reflector: Reflector) { }
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const requiredroles = this.reflector.getAllAndOverride<string[]>(
            ROLES_KEY,
            [
                context.getHandler(),
                context.getClass()
            ]
        );

        if (!requiredroles) {
            return true;
        }

        const request = context.switchToHttp().getRequest();
        const role = request.session?.role;

        if (!role || !requiredroles.includes(role)) {
            throw new ForbiddenException('You do not have permission');
        }
        return true;
    }
}