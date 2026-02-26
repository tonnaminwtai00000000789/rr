import { Elysia, t } from 'elysia';
import { db } from '../db/connection';
import { messages } from '../db/schema';
import { desc, eq } from 'drizzle-orm';

export const messageRoutes = new Elysia({ prefix: '/messages' })
    .post('/', async ({ body, set }) => {
        try {
            const result = await db.insert(messages).values({
                name: body.name,
                email: body.email,
                content: body.content,
                status: 'unread'
            }).returning();
            return { success: true, message: result[0] };
        } catch (e) {
            console.error("Error saving message:", e);
            set.status = 500;
            return { success: false, error: "Failed to send message" };
        }
    }, {
        body: t.Object({
            name: t.String(),
            email: t.String(),
            content: t.String()
        })
    })
    .get('/', async () => {
        return await db.select().from(messages).orderBy(desc(messages.createdAt));
    })
    .put('/:id/status', async ({ params: { id }, body }) => {
        const updated = await db.update(messages)
            .set({ status: body.status })
            .where(eq(messages.id, parseInt(id)))
            .returning();
        return updated[0];
    }, {
        body: t.Object({
            status: t.Union([t.Literal('unread'), t.Literal('read'), t.Literal('archived')])
        })
    })
    .delete('/:id', async ({ params: { id } }) => {
        await db.delete(messages).where(eq(messages.id, parseInt(id)));
        return { success: true };
    });
