import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { aboutMe } from '../db/schema';
import { eq } from 'drizzle-orm';
import { memoryCache } from '../utils/cache';

export const aboutMeRoutes = new Elysia({ prefix: '/aboutme' })
    .get('/', async () => {
        const result = await db.select().from(aboutMe).limit(1);
        return result[0] || null;
    })
    .post('/', async ({ body }) => {
        const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...data } = body as any;
        const existing = await db.select().from(aboutMe).limit(1);

        if (existing.length > 0) {
            const updated = await db
                .update(aboutMe)
                .set({ ...data, updatedAt: new Date() })
                .where(eq(aboutMe.id, existing[0].id))
                .returning();
            memoryCache.clear();
            return updated[0];
        }

        const created = await db.insert(aboutMe).values(data as any).returning();
        memoryCache.clear();
        return created[0];
    })
    .put('/:id', async ({ params: { id }, body }) => {
        const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...data } = body as any;
        const updated = await db
            .update(aboutMe)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(aboutMe.id, parseInt(id)))
            .returning();
        memoryCache.clear();
        return updated[0];
    });
