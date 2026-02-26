import { pgTable, text, timestamp, boolean, integer, jsonb, serial, index, uniqueIndex } from 'drizzle-orm/pg-core';

export const hero = pgTable('hero', {
    id: serial('id').primaryKey(),
    firstName: text('first_name').notNull(),
    lastName: text('last_name').notNull(),
    displayName: text('display_name').notNull(),
    nickname: text('nickname').notNull(),
    birthDate: text('birth_date').notNull(),
    startDate: text('start_date').notNull(),
    location: text('location').notNull(),
    profileImage: text('profile_image').notNull(),
    emoji: text('emoji').default('😁✨'),
    webringUrl: text('webring_url'),
    positions: jsonb('positions').$type<Array<{
        logo: string;
        title: string;
        organization: string;
        organizationUrl: string;
        since: string;
    }>>().notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const aboutMe = pgTable('about_me', {
    id: serial('id').primaryKey(),
    nickname: text('nickname').notNull(),
    status: text('status').notNull(),
    statusLink: text('status_link'),
    fullName: text('full_name').notNull(),
    birthday: text('birthday').notNull(),
    location: text('location').notNull(),
    facts: jsonb('facts').$type<Array<{
        title: string;
        subtitle: string;
        image: string;
        type: 'image' | 'icon';
    }>>().notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const blog = pgTable('blog', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    slug: text('slug').notNull().unique(),
    image: text('image').notNull(),
    date: text('date').notNull(),
    content: text('content'),
    published: boolean('published').default(true),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
    slugIdx: uniqueIndex('blog_slug_idx').on(table.slug),
    dateIdx: index('blog_date_idx').on(table.date),
    publishedIdx: index('blog_published_idx').on(table.published),
}));

export const techStack = pgTable('tech_stack', {
    id: serial('id').primaryKey(),
    category: text('category').notNull(),
    order: integer('order').default(0),
    technologies: jsonb('technologies').$type<Array<{
        name: string;
        icon: string;
    }>>().notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
    orderIdx: index('tech_stack_order_idx').on(table.order),
}));

export const work = pgTable('work', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    description: text('description').notNull(),
    image: text('image').notNull(),
    year: text('year').notNull(),
    size: text('size').notNull().$type<'large' | 'small'>(),
    watermark: text('watermark'),
    tags: jsonb('tags').$type<Array<{
        label: string;
        url: string;
    }>>().notNull(),
    links: jsonb('links').$type<Array<{
        url: string;
        type: 'website' | 'external';
    }>>().notNull(),
    order: integer('order').default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
    orderIdx: index('work_order_idx').on(table.order),
    createdAtIdx: index('work_created_at_idx').on(table.createdAt),
}));

export const contact = pgTable('contact', {
    id: serial('id').primaryKey(),
    email: text('email').notNull(),
    socials: jsonb('socials').$type<Array<{
        platform: string;
        username: string;
        url: string;
        icon: string;
    }>>().notNull(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const messages = pgTable('messages', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull(),
    content: text('content').notNull(),
    status: text('status').default('unread').$type<'unread' | 'read' | 'archived'>(),
    createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
    statusIdx: index('messages_status_idx').on(table.status),
    createdAtIdx: index('messages_created_at_idx').on(table.createdAt),
}));
