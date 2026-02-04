import React from 'react';
import EMICalculator from './EMICalculator';

const GoldLoan = () => {
    return (
        <div className="loan-page">
            <EMICalculator title="Gold Loan EMI" defaultRate={12} />
        </div>
    );
};

export default GoldLoan;
