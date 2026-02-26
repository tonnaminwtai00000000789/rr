import { Elysia, t } from 'elysia';
import { jwt } from '@elysiajs/jwt';

export const authRoutes = new Elysia({ prefix: '/auth' })
    .use(
        jwt({
            name: 'jwt',
            secret: process.env.JWT_SECRET || 'super-secret'
        })
    )
    .post('/login', async ({ body, jwt, set, cookie: { auth } }) => {
        const { username, password } = body;

        if (
            username === (process.env.ADMIN_USERNAME || 'admin') &&
            password === (process.env.ADMIN_PASSWORD || 'password123')
        ) {
            const token = await jwt.sign({
                username,
                role: 'admin'
            });

            auth.set({
                value: token,
                httpOnly: true,
                maxAge: 7 * 86400,
                path: '/',
                sameSite: 'lax',
                secure: process.env.NODE_ENV === 'production'
            });

            return { success: true, message: 'Logged in successfully' };
        }

        set.status = 401;
        return { success: false, message: 'Invalid credentials' };
    }, {
        body: t.Object({
            username: t.String(),
            password: t.String()
        })
    })
    .get('/me', async ({ jwt, cookie: { auth }, set }) => {
        if (!auth.value) {
            set.status = 401;
            return { authenticated: false };
        }

        const payload = await jwt.verify(auth.value as string);
        if (!payload) {
            set.status = 401;
            return { authenticated: false };
        }

        return { authenticated: true, user: payload };
    })
    .post('/logout', ({ cookie: { auth } }) => {
        auth.remove();
        return { success: true };
    });
