import React, { useEffect, useState } from 'react';
import { fetchQR } from '../services/api';

const QRCodeDisplay = () => {
  const [qr, setQr] = useState('');

  useEffect(() => {
    fetchQR('https://imaginative-hamster-c196b6.netlify.app').then(setQr); // hosted frontend URL
  }, []);

  return (
    <div className="text-center mb-4">
      <h2 className="font-semibold text-lg">Scan the QR Code</h2>
      {qr ? <img src={qr} alt="QR Code" className="mx-auto" /> : 'Loading...'}
    </div>
  );
};

export default QRCodeDisplay;
