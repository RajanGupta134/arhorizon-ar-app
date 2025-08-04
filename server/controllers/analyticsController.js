import Scan from "../models/Scan.js";

export const getAnalytics = async (req, res) => {
  try {
    const scans = await Scan.find();
    const totalScans = scans.length;
    console.log(`Total Scans: ${totalScans}`);
    
    const uniqueUsers = new Set(scans.map(s => s.ip)).size;
    const avgTime =
      totalScans > 0
        ? scans.reduce((acc, s) => acc + (s.timeSpent || 0), 0) / totalScans
        : 0;

    res.json({ totalScans, uniqueUsers, avgTime });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
