import QRCode from "qrcode";

export const generateQR = async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: "URL is required" });

    const qrImage = await QRCode.toDataURL(url);
    res.json({ qrImage });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
