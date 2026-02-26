import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { techStack } from '../db/schema';
import { eq, asc } from 'drizzle-orm';
import { memoryCache } from '../utils/cache';

export const techStackRoutes = new Elysia({ prefix: '/techstack' })
    .get('/', async () => {
        const cacheKey = 'techstack-all';
        const cached = memoryCache.get(cacheKey);
        if (cached) return cached;

        const stacks = await db
            .select()
            .from(techStack)
            .orderBy(asc(techStack.order));

        memoryCache.set(cacheKey, stacks);
        return stacks;
    })
    .get('/:id', async ({ params: { id } }) => {
        const cacheKey = `techstack-${id}`;
        const cached = memoryCache.get(cacheKey);
        if (cached) return cached;

        const result = await db
            .select()
            .from(techStack)
            .where(eq(techStack.id, parseInt(id)))
            .limit(1);

        const data = result[0] || null;
        memoryCache.set(cacheKey, data);
        return data;
    })
    .post('/', async ({ body }) => {
        const created = await db.insert(techStack).values(body as any).returning();
        memoryCache.clear();
        return created[0];
    })
    .put('/:id', async ({ params: { id }, body }) => {
        const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...updateData } = body as any;
        const updated = await db
            .update(techStack)
            .set({ ...updateData, updatedAt: new Date() })
            .where(eq(techStack.id, parseInt(id)))
            .returning();
        memoryCache.clear();
        return updated[0];
    })
    .delete('/:id', async ({ params: { id } }) => {
        await db.delete(techStack).where(eq(techStack.id, parseInt(id)));
        memoryCache.clear();
        return { success: true };
    });
