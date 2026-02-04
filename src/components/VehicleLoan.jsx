import React from 'react';
import EMICalculator from './EMICalculator';

const VehicleLoan = () => {
    return (
        <div className="loan-page">
            <EMICalculator title="Vehicle Loan EMI" defaultRate={10} />
        </div>
    );
};

export default VehicleLoan;
