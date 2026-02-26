import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { work } from '../db/schema';
import { eq, asc, desc } from 'drizzle-orm';
import { memoryCache } from '../utils/cache';

export const workRoutes = new Elysia({ prefix: '/works' })
    .get('/', async ({ set }) => {
        const cacheKey = 'works-all';
        const cached = memoryCache.get(cacheKey);
        if (cached) {
            set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
            return cached;
        }

        const works = await db
            .select()
            .from(work)
            .orderBy(asc(work.order), desc(work.createdAt));

        memoryCache.set(cacheKey, works);
        set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
        return works;
    })
    .get('/:id', async ({ params: { id } }) => {
        const cacheKey = `work-${id}`;
        const cached = memoryCache.get(cacheKey);
        if (cached) return cached;

        const result = await db
            .select()
            .from(work)
            .where(eq(work.id, parseInt(id)))
            .limit(1);

        const data = result[0] || null;
        memoryCache.set(cacheKey, data);
        return data;
    })
    .post('/', async ({ body }) => {
        const created = await db.insert(work).values(body as any).returning();
        memoryCache.clear();
        return created[0];
    })
    .put('/:id', async ({ params: { id }, body }) => {
        const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...updateData } = body as any;
        const updated = await db
            .update(work)
            .set({ ...updateData, updatedAt: new Date() })
            .where(eq(work.id, parseInt(id)))
            .returning();
        memoryCache.clear();
        return updated[0];
    })
    .delete('/:id', async ({ params: { id } }) => {
        await db.delete(work).where(eq(work.id, parseInt(id)));
        memoryCache.clear();
        return { success: true };
    });
