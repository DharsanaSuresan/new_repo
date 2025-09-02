
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import ApplianceList from '../appliances/ApplianceList';
import UsageChart from '../usage/UsageChart';
import Bill from '../bill/Bill';
import './Dashboard.css';
import '../appliances/Appliances.css';

const Dashboard = () => {
  const [appliances, setAppliances] = useState([]);
  const [selectedAppliance, setSelectedAppliance] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'appliances'), (snapshot) => {
      const applianceData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setAppliances(applianceData);
      if (applianceData.length > 0) {
        setSelectedAppliance(applianceData[0].id);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      <div className="appliance-selector row-card">
        <select
          value={selectedAppliance}
          onChange={(e) => setSelectedAppliance(e.target.value)}
        >
          <option value="">Select Appliance</option>
          {appliances.map((appliance) => (
            <option key={appliance.id} value={appliance.id}>
              {appliance.name}
            </option>
          ))}
        </select>
      </div>
      <div className='dashboard'>
        <UsageChart applianceId={selectedAppliance} />
        <Bill />
        <ApplianceList />
      </div>
    </div>
  );
};

export default Dashboard;
