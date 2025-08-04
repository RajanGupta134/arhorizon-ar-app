import express from "express";
import { getAnalytics } from "../controllers/analyticsController.js";
import { generateQR } from "../utils/qrGenerator.js";

const router = express.Router();
router.get("/", getAnalytics);
router.get("/qr", generateQR); // Generate QR code via API

export default router;
    