import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:[YOUR-PASSWORD]@db.fnckpuehkkqhxivyyoag.supabase.co:5432/postgres';

// Create postgres connection
const client = postgres(DATABASE_URL);

// Create drizzle instance
export const db = drizzle(client, { schema });

export const connectDB = async () => {
    try {
        // Test connection
        await client`SELECT 1`;
        console.log('✅ PostgreSQL connected successfully');
    } catch (error) {
        console.error('❌ PostgreSQL connection error:', error);
        process.exit(1);
    }
};
