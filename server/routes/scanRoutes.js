import express from "express";
import { recordScan } from "../controllers/scanController.js";

const router = express.Router();
router.post("/", recordScan);

export default router;
