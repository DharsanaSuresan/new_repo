import React, { useState } from 'react';
import { db } from '../../firebase';
import { collection, addDoc } from 'firebase/firestore';
import './Appliances.css';

const AddAppliance = () => {
  const [name, setName] = useState('');
  const [wattage, setWattage] = useState('');
  const [usage, setUsage] = useState('');
  const [message, setMessage] = useState(null);

  const handleAddAppliance = async (e) => {
    e.preventDefault();
    if (!name || !wattage || !usage) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }
    try {
      await addDoc(collection(db, 'appliances'), {
        name,
        wattage: Number(wattage),
        usage: Number(usage),
        createdAt: new Date(),
      });
      setName('');
      setWattage('');
      setUsage('');
      setMessage({ type: 'success', text: `${name} added successfully!` });
    } catch (error) {
      console.error("Error adding appliance: ", error);
      setMessage({ type: 'error', text: 'Failed to add appliance. Try again.' });
    }
  };

  return (
    <div className="dash-card">
      <h3>Add a New Appliance</h3>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleAddAppliance} className="appliance-form">
        <input
          type="text"
          placeholder="Appliance Name (e.g., Fan, Fridge)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Wattage (W) (e.g., 75)"
          value={wattage}
          onChange={(e) => setWattage(e.target.value)}
        />

        <input
          type="number"
          placeholder="Usage (hours/day) (e.g., 6)"
          value={usage}
          onChange={(e) => setUsage(e.target.value)}
        />

        <button className='submit' type="submit">+ Add Appliance</button>
      </form>
    </div>
  );
};

export default AddAppliance;
