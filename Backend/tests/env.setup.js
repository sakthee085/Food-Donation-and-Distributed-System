import dotenv from "dotenv";

// Load test-specific environment variables (JWT_SECRET, NODE_ENV=test, ...)
dotenv.config({ path: ".env.test" });
