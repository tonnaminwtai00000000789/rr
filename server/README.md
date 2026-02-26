# Portfolio Server

Backend API server for portfolio website using Elysia, Drizzle ORM, and PostgreSQL (Supabase).

## Setup

1. Install dependencies:
```bash
bun install
```

2. Set up environment variables:

Create a `.env` file in the server directory:
```env
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.fnckpuehkkqhxivyyoag.supabase.co:5432/postgres
```

3. Push database schema to Supabase:
```bash
bun run db:push
```

4. Seed the database with initial data:
```bash
bun run seed
```

5. Start the development server:
```bash
bun run dev
```

The server will run on `http://localhost:3763`

## Database Commands

```bash
# Generate migrations
bun run db:generate

# Apply migrations
bun run db:migrate

# Push schema to database (development)
bun run db:push

# Open Drizzle Studio (database GUI)
bun run db:studio
```

## API Endpoints

### Hero
- `GET /hero` - Get hero data
- `POST /hero` - Create/Update hero data
- `PUT /hero/:id` - Update hero by ID

### About Me
- `GET /aboutme` - Get about me data
- `POST /aboutme` - Create/Update about me data
- `PUT /aboutme/:id` - Update about me by ID

### Blogs
- `GET /blogs` - Get all published blogs
- `GET /blogs/:id` - Get blog by ID
- `POST /blogs` - Create new blog
- `PUT /blogs/:id` - Update blog by ID
- `DELETE /blogs/:id` - Delete blog by ID

### Tech Stack
- `GET /techstack` - Get all tech stacks
- `GET /techstack/:id` - Get tech stack by ID
- `POST /techstack` - Create new tech stack
- `PUT /techstack/:id` - Update tech stack by ID
- `DELETE /techstack/:id` - Delete tech stack by ID

### Works
- `GET /works` - Get all works
- `GET /works/:id` - Get work by ID
- `POST /works` - Create new work
- `PUT /works/:id` - Update work by ID
- `DELETE /works/:id` - Delete work by ID

## Tech Stack

- **Runtime**: Bun
- **Framework**: Elysia
- **Database**: PostgreSQL (Supabase)
- **ORM**: Drizzle ORM
- **Language**: TypeScript