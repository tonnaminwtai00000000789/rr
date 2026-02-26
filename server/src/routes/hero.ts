import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { hero } from '../db/schema';
import { eq } from 'drizzle-orm';
import { memoryCache } from '../utils/cache';
import { authMiddleware } from '../utils/auth-middleware';

export const heroRoutes = new Elysia({ prefix: '/hero' })
    .use(authMiddleware)
    .get('/', async () => {
        const result = await db.select().from(hero).limit(1);
        return result[0] || null;
    })
    .post('/', async ({ body, set, checkAuth }) => {
        await checkAuth();
        try {
            const b = body as typeof hero.$inferSelect;
            const existing = await db.select().from(hero).limit(1);

            const payload = {
                firstName: b.firstName,
                lastName: b.lastName,
                displayName: b.displayName,
                nickname: b.nickname,
                birthDate: b.birthDate,
                startDate: b.startDate,
                location: b.location,
                profileImage: b.profileImage,
                emoji: b.emoji,
                webringUrl: b.webringUrl,
                positions: b.positions,
                updatedAt: new Date()
            };

            if (existing.length > 0) {
                const updated = await db
                    .update(hero)
                    .set(payload)
                    .where(eq(hero.id, existing[0].id))
                    .returning();
                memoryCache.clear();
                return updated[0];
            }

            const created = await db.insert(hero).values(payload).returning();
            memoryCache.clear();
            return created[0];
        } catch (e) {
            console.error("Error saving hero:", e);
            set.status = 500;
            return "Failed to save hero data";
        }
    })
    .put('/:id', async ({ params: { id }, body, set, checkAuth }) => {
        await checkAuth();
        try {
            const b = body as typeof hero.$inferSelect;
            const payload = {
                firstName: b.firstName,
                lastName: b.lastName,
                displayName: b.displayName,
                nickname: b.nickname,
                birthDate: b.birthDate,
                startDate: b.startDate,
                location: b.location,
                profileImage: b.profileImage,
                emoji: b.emoji,
                webringUrl: b.webringUrl,
                positions: b.positions,
                updatedAt: new Date()
            };

            const updated = await db
                .update(hero)
                .set(payload)
                .where(eq(hero.id, parseInt(id)))
                .returning();

            memoryCache.clear();
            return updated[0];
        } catch (e) {
            console.error("Error updating hero:", e);
            set.status = 500;
            return "Failed to update hero data";
        }
    });
