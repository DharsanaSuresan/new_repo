
import React from 'react';
import AddAppliance from './AddAppliance';
import ApplianceList from './ApplianceList';
import '../dashboard/Dashboard.css';

const Appliances = () => {
  return (
    <div className='dashboard'>
      <AddAppliance />
      <ApplianceList />
    </div>
  );
};

export default Appliances;
