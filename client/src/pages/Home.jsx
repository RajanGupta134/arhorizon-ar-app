import React, { useEffect } from 'react';
import QRCodeDisplay from '../components/QRCodeDisplay';
import ARViewer from '../components/ARViewer';
import CTAButton from '../components/CTAButton';
import AnalyticsCard from '../components/AnalyticsCard';
import { recordScan } from '../services/api';

const Home = () => {
  useEffect(() => {
    const data = {
      timeSpent: Math.floor(Math.random() * 30) + 5,
      location: 'Sample City',
    };
    recordScan(data);
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-4">
        Experience Print Come to Life
      </h1>
      <QRCodeDisplay />
      <ARViewer />
      <CTAButton />
      <AnalyticsCard />
    </div>
  );
};

export default Home;
