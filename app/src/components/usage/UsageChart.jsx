
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const UsageChart = ({ applianceId }) => {
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    if (!applianceId) return;

    const q = query(collection(db, 'usage'), where('applianceId', '==', applianceId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usageData = snapshot.docs.map(doc => doc.data());
      // Process and format data for the chart
      const labels = usageData.map(d => new Date(d.timestamp.seconds * 1000).toLocaleTimeString());
      const data = usageData.map(d => d.consumption);

      setChartData({
        labels,
        datasets: [
          {
            label: 'Electricity Usage',
            data,
            fill: false,
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.1,
          },
        ],
      });
    });

    return () => unsubscribe();
  }, [applianceId]);

  return (
    <div className='dash-card'>
      <h3>Electricity Usage</h3>
      {applianceId && chartData.labels ? (
        <Line data={chartData} />
      ) : (
        <p>Select an appliance to see its usage.</p>
      )}
    </div>
  );
};

export default UsageChart;
