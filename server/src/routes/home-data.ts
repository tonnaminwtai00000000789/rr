import { Elysia } from 'elysia';
import { db } from '../db/connection';
import { hero, aboutMe, blog, techStack, work, contact } from '../db/schema';
import { memoryCache } from '../utils/cache';
import { desc } from 'drizzle-orm';

export const homeDataRoutes = new Elysia({ prefix: '/home-data' })
    .get('/', async ({ set }) => {
        const cacheKey = 'home-data';
        const cached = memoryCache.get(cacheKey);

        if (cached) {
            console.log('⚡ Using cached home data');
            set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
            return cached;
        }

        console.log('🔍 Fetching fresh home data from DB');

        const [heroData, aboutMeData, blogsData, techStackData, worksData, contactData] = await Promise.all([
            db.select().from(hero).limit(1).then(res => res[0] || null),
            db.select().from(aboutMe).limit(1).then(res => res[0] || null),
            db.select().from(blog).orderBy(desc(blog.date)).limit(3),
            db.select().from(techStack).orderBy(techStack.order),
            db.select().from(work).orderBy(work.order),
            db.select().from(contact).limit(1).then(res => res[0] || null)
        ]);

        const allData = {
            hero: heroData,
            aboutme: aboutMeData,
            blogs: blogsData,
            techstack: techStackData,
            works: worksData,
            contact: contactData
        };

        memoryCache.set(cacheKey, allData);
        set.headers['Cache-Control'] = 'public, max-age=300, stale-while-revalidate=3600';
        return allData;
    });
