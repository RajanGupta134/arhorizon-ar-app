import Scan from "../models/Scan.js";

export const recordScan = async (req, res) => {
  try {
    const { timeSpent, location } = req.body;
    const scan = await Scan.create({
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      location: location || "Unknown",
      timeSpent: timeSpent || 0
    });
   console.log(scan);
   
    res.status(201).json({ success: true, scan });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
