import React, { useEffect, useState } from 'react';
import { fetchAnalytics } from '../services/api';

const AnalyticsCard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchAnalytics().then(setData);
  }, []);

  return (
    <div className="bg-white shadow p-4 rounded mt-6">
      <h3 className="text-lg font-semibold mb-2">📊 Campaign Analytics</h3>
      {data ? (
        <ul>
          <li>Total Scans: {data.totalScans}</li>
          <li>Unique Users: {data.uniqueUsers}</li>
          <li>Average Time Spent: {data.avgTime.toFixed(2)} seconds</li>
        </ul>
      ) : (
        'Loading...'
      )}
    </div>
  );
};

export default AnalyticsCard;
