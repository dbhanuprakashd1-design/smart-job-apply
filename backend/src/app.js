
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const healthRoutes = require("./routes/health.routes");
const authRoutes = require("./routes/auth.routes");
const openapiSpec = require("./docs/openapi.json");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
  })
);

app.use(express.json({ limit: "1mb" }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

// OpenAPI specification
app.get("/api/docs/openapi.json", (req, res) => {
  res.json(openapiSpec);
});

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
