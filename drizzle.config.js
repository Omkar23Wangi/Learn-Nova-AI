import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env.local" });

export default defineConfig({
  dialect: "postgresql",
  schema: "./configs/schema.jsx",
  dbCredentials: {
    url: process.env.NEXT_PUBLIC_DB_STRING || process.env.DATABASE_URL,
  },
  verbose: true,
  strict: true,
});
