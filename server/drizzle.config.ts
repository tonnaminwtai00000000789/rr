import type { Config } from 'drizzle-kit';

export default {
    schema: './src/db/schema.ts',
    out: './drizzle',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL || 'postgresql://postgres:[YOUR-PASSWORD]@db.fnckpuehkkqhxivyyoag.supabase.co:5432/postgres',
    },
} satisfies Config;
