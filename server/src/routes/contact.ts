import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { contact } from '../db/schema';
import { eq } from 'drizzle-orm';
import { memoryCache } from '../utils/cache';

export const contactRoutes = new Elysia({ prefix: '/contact' })
    .get('/', async () => {
        const result = await db.select().from(contact).limit(1);
        return result[0] || null;
    })
    .post('/', async ({ body, set }) => {
        try {
            const b = body as typeof contact.$inferSelect;
            const existing = await db.select().from(contact).limit(1);

            const payload = {
                email: b.email,
                socials: b.socials,
                updatedAt: new Date()
            };

            if (existing.length > 0) {
                const updated = await db
                    .update(contact)
                    .set(payload)
                    .where(eq(contact.id, existing[0].id))
                    .returning();
                memoryCache.clear();
                return updated[0];
            }

            const created = await db.insert(contact).values(payload).returning();
            memoryCache.clear();
            return created[0];
        } catch (e) {
            console.error("Error saving contact:", e);
            set.status = 500;
            return "Failed to save contact data";
        }
    });
