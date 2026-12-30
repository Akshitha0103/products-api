
import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export const users = createParamDecorator(
    (data: unknown, context: ExecutionContext) => {
        const request = context.switchToHttp().getRequest();

        return {
            id: request.session?.userId,
            role: request.session?.role,
        };
    }
);
