
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const Settings = () => {
  const [rate, setRate] = useState('');
  const [threshold, setThreshold] = useState('');
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const fetchSettings = async () => {
      const docRef = doc(db, 'settings', 'default');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setRate(docSnap.data().rate);
        setThreshold(docSnap.data().threshold);
      }
    };
    fetchSettings();
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(currentTheme);
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, 'settings', 'default'), {
        rate: Number(rate),
        threshold: Number(threshold),
      });
      alert('Settings saved!');
    } catch (error) {
      console.error("Error saving settings: ", error);
    }
  };  

  return (
    <div className="dash-card">
      <h3>Settings</h3>
      <form onSubmit={handleSave}>
        <input
          type="number"
          placeholder="Electricity Rate (per kWh)"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
        <input
          type="number"
          placeholder="Alert Threshold (kWh)"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default Settings;
