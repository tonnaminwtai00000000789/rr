import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { connectDB } from "./db/connection";
import { heroRoutes } from "./routes/hero";
import { aboutMeRoutes } from "./routes/aboutme";
import { blogRoutes } from "./routes/blog";
import { techStackRoutes } from "./routes/techstack";
import { workRoutes } from "./routes/work";
import { contactRoutes } from "./routes/contact";
import { messageRoutes } from "./routes/messages";

import { homeDataRoutes } from "./routes/home-data";
import { authRoutes } from "./routes/auth";
import { jwt } from "@elysiajs/jwt";
import { helmet } from 'elysia-helmet';
// Connect to MongoDB
await connectDB();

const app = new Elysia()
  .use(helmet())
  .use(cors({
    origin: true,
    credentials: true
  }))
  .use(jwt({
    name: 'jwt',
    secret: process.env.JWT_SECRET || 'super-secret'
  }))
  .get("/", () => ({ message: "Portfolio API Server" }))
  .use(authRoutes)
  .use(homeDataRoutes)
  .use(heroRoutes)
  .use(aboutMeRoutes)
  .use(blogRoutes)
  .use(techStackRoutes)
  .use(workRoutes)
  .use(contactRoutes)
  .use(messageRoutes)
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
