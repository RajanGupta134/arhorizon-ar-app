import express from "express";
import cors from "cors";
import morgan from "morgan";

import scanRoutes from "./routes/scanRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js"; // ✅ Extension zaroori hai

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/scan", scanRoutes);       // ✅ POST /api/scan
app.use("/api/analytics", analyticsRoutes); // ✅ GET /api/analytics

app.get("/", (req, res) => {
  res.send("✅ ARHorizon Backend Running");
});

export default app;
