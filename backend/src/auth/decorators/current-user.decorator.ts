import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Role } from '../../generated/prisma/client.js';

export interface JwtPayload {
    sub: string;
    email: string;
    role: Role;
    clinicId: string;
}

export const CurrentUser = createParamDecorator(
    (
        data: keyof JwtPayload | undefined,
        ctx: ExecutionContext,
    ): JwtPayload | string => {
        const request = ctx.switchToHttp().getRequest();
        const user = request.user as JwtPayload;
        return data ? user[data] : user;
    },
);
