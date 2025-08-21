import express from "express";
import connectDB from "./config/database.js";
import blogRoutes from "./routes/blog.js";
import envConfig from "./config/environment.js";
import { ENVIRONMENT } from "./constants/environment.js";

const app = express();
const PORT = envConfig.port;

// Process-level error handling
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

// Connect DB
connectDB();

app.use(express.json());

// Routes
app.use("/api/blogs", blogRoutes);

// 404 handler
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Global error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: err.message,
    stack: envConfig.environment === ENVIRONMENT.DEVELOPMENT ? err.stack : null,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
