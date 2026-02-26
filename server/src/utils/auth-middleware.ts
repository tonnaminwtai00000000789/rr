import { Elysia } from 'elysia';
import { jwt } from '@elysiajs/jwt';

export const authMiddleware = new Elysia()
    .use(jwt({
        name: 'jwt',
        secret: process.env.JWT_SECRET || 'super-secret'
    }))
    .derive(async ({ jwt, cookie: { auth }, set }) => {
        return {
            checkAuth: async () => {
                if (!auth.value) {
                    set.status = 401;
                    throw new Error('Unauthorized');
                }

                const payload = await jwt.verify(auth.value as string);
                if (!payload) {
                    set.status = 401;
                    throw new Error('Unauthorized');
                }

                return payload;
            }
        };
    });
