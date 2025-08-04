import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api'; // adjust if backend is hosted

export const fetchQR = async (url) => {
  const res = await axios.get(`${BASE_URL}/analytics/qr`, {
    params: { url },
  });
  return res.data.qrImage;
};

export const recordScan = async (data) => {
  const res = await axios.post(`${BASE_URL}/scan`, data);
  return res.data;
};

export const fetchAnalytics = async () => {
  const res = await axios.get(`${BASE_URL}/analytics`);
  return res.data;
};
