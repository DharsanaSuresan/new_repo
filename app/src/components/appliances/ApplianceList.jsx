
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, doc, deleteDoc, updateDoc } from 'firebase/firestore';

const ApplianceList = () => {
  const [appliances, setAppliances] = useState([]);
  const [editingApplianceId, setEditingApplianceId] = useState(null);
  const [name, setName] = useState('');
  const [wattage, setWattage] = useState('');
  const [usage, setUsage] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'appliances'), (snapshot) => {
      const applianceData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setAppliances(applianceData);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'appliances', id));
    } catch (error) {
      console.error("Error deleting appliance: ", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateDoc(doc(db, 'appliances', editingApplianceId), {
        name,
        wattage: Number(wattage),
        usage: Number(usage),
      });
      setEditingApplianceId(null);
      setName('');
      setWattage('');
      setUsage('');
    } catch (error) {
      console.error("Error updating appliance: ", error);
    }
  };

  const startEditing = (appliance) => {
    setEditingApplianceId(appliance.id);
    setName(appliance.name);
    setWattage(appliance.wattage);
    setUsage(appliance.usage);
  };

  const dailyConsumption = (wattage, usage) => (wattage * usage) / 1000;
  const weeklyConsumption = (wattage, usage) => dailyConsumption(wattage, usage) * 7;
  const monthlyConsumption = (wattage, usage) => dailyConsumption(wattage, usage) * 30;

  return (
    <div className='dash-card'>
      <h3>Your Appliances</h3>
      <ul>
        {appliances.map((appliance) => (
          <li key={appliance.id}>
            {editingApplianceId === appliance.id ? (
              <form onSubmit={handleUpdate}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <input
                  type="number"
                  value={wattage}
                  onChange={(e) => setWattage(e.target.value)}
                />
                <input
                  type="number"
                  value={usage}
                  onChange={(e) => setUsage(e.target.value)}
                />
                <button type="submit">Update</button>
                <button onClick={() => setEditingApplianceId(null)}>Cancel</button>
              </form>
            ) : (
              <div>
                {appliance.name} - {appliance.wattage}W - {appliance.usage}h/day
                <button onClick={() => startEditing(appliance)}>Edit</button>
                <button onClick={() => handleDelete(appliance.id)}>Delete</button>
                <p>Daily Consumption: {dailyConsumption(appliance.wattage, appliance.usage).toFixed(2)} kWh</p>
                <p>Weekly Consumption: {weeklyConsumption(appliance.wattage, appliance.usage).toFixed(2)} kWh</p>
                <p>Monthly Consumption: {monthlyConsumption(appliance.wattage, appliance.usage).toFixed(2)} kWh</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApplianceList;
