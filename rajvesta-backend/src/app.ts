import express, { Express } from "express";
import cors from "cors";
import dotenv from "dotenv";
import enquiriesRouter from "./modules/enquiries/enquiry.routes";
import newsletterRouter from "./modules/newsletter/newsletter.routes";

dotenv.config();

const app: Express = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server is running" });
});

// API Routes
app.use("/api/enquiries", enquiriesRouter);
app.use("/api/newsletter", newsletterRouter);

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

export default app;
