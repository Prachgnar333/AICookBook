import express, { Express, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { AppModule } from "./app.modules.js";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Register application routes
AppModule.registerRoutes(app);

// Error handling middleware
app.use((err: any, req: Request, res: Response) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal Server Error" });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

app.listen(port, () => {
  console.log(`API Gateway listening on port ${port}`);
});
