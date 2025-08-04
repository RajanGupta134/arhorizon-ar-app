import mongoose from "mongoose";

const scanSchema = new mongoose.Schema({
  ip: String,
  userAgent: String,
  location: String,
  timeSpent: Number,
  scannedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Scan", scanSchema);
