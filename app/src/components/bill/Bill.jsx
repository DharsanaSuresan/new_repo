
import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, doc, getDoc } from 'firebase/firestore';

const Bill = () => {
  const [appliances, setAppliances] = useState([]);
  const [rate, setRate] = useState(0);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'appliances'), (snapshot) => {
      const applianceData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setAppliances(applianceData);
    });

    const fetchRate = async () => {
      const docRef = doc(db, 'settings', 'default');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setRate(docSnap.data().rate);
      }
    };

    fetchRate();

    return () => unsubscribe();
  }, []);

  const totalMonthlyConsumption = () => {
    return appliances.reduce((total, appliance) => {
      return total + (appliance.wattage * appliance.usage * 30) / 1000;
    }, 0);
  };

  const estimatedBill = () => {
    return totalMonthlyConsumption() * rate;
  };

  return (
    <div className='dash-card'>
      <h3>Estimated Monthly Bill</h3>
      <p>Total Monthly Consumption: {totalMonthlyConsumption().toFixed(2)} kWh</p>
      <p>Estimated Bill: ${estimatedBill().toFixed(2)}</p>
    </div>
  );
};

export default Bill;
