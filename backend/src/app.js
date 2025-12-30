import express from "express";
import cors from "cors";
import repoRoutes from "./routes/repo.routes.js";
import analyzeRoutes from "./routes/analyze.routes.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    console.log('Headers:', JSON.stringify(req.headers));
    if (req.body) console.log('Body:', JSON.stringify(req.body).substring(0, 200)); // Log first 200 chars
    next();
});

// Routes
app.use("/api", analyzeRoutes);
app.use("/api/repo", repoRoutes);

export default app;
