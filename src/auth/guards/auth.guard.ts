
import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";

@Injectable()
export class Authguard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();

        const userId = request.session?.userId;

        if (!userId) {
            throw new UnauthorizedException('Please login first');
        }

        return true;
    }
}
