import React from 'react';
import EMICalculator from './EMICalculator';

const HomeLoan = () => {
    return (
        <div className="loan-page">
            <EMICalculator title="Home Loan EMI" defaultRate={8.5} />
        </div>
    );
};

export default HomeLoan;
