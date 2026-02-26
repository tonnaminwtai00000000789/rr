import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { blog } from '../db/schema';
import { eq, desc } from 'drizzle-orm';
import { memoryCache } from '../utils/cache';

export const blogRoutes = new Elysia({ prefix: '/blogs' })
    .get('/', async ({ set }) => {
        const cacheKey = 'blogs-all';
        const cached = memoryCache.get(cacheKey);
        if (cached) {
            set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
            return cached;
        }

        const blogs = await db
            .select()
            .from(blog)
            .where(eq(blog.published, true))
            .orderBy(desc(blog.createdAt));

        memoryCache.set(cacheKey, blogs);
        set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
        return blogs;
    })
    .get('/:id', async ({ params: { id } }) => {
        const cacheKey = `blog-${id}`;
        const cached = memoryCache.get(cacheKey);
        if (cached) return cached;

        const result = await db
            .select()
            .from(blog)
            .where(eq(blog.id, parseInt(id)))
            .limit(1);

        const data = result[0] || null;
        memoryCache.set(cacheKey, data);
        return data;
    })
    .get('/slug/:slug', async ({ params: { slug }, set }) => {
        const cacheKey = `blog-slug-${slug}`;
        const cached = memoryCache.get(cacheKey);
        if (cached) {
            set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
            return cached;
        }

        const result = await db
            .select()
            .from(blog)
            .where(eq(blog.slug, slug))
            .limit(1);

        const data = result[0] || null;
        memoryCache.set(cacheKey, data);
        set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
        return data;
    })
    .post('/', async ({ body }) => {
        const created = await db.insert(blog).values(body as any).returning();
        memoryCache.clear();
        return created[0];
    })
    .put('/:id', async ({ params: { id }, body }) => {
        const { id: _id, createdAt: _createdAt, updatedAt: _updatedAt, ...updateData } = body as any;
        const updated = await db
            .update(blog)
            .set({ ...updateData, updatedAt: new Date() })
            .where(eq(blog.id, parseInt(id)))
            .returning();
        memoryCache.clear();
        return updated[0];
    })
    .delete('/:id', async ({ params: { id } }) => {
        await db.delete(blog).where(eq(blog.id, parseInt(id)));
        memoryCache.clear();
        return { success: true };
    });
