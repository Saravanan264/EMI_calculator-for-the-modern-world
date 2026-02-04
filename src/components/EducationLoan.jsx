import React from 'react';
import EMICalculator from './EMICalculator';

const EducationLoan = () => {
    return (
        <div className="loan-page">
            <EMICalculator title="Education Loan EMI" defaultRate={7} />
        </div>
    );
};

export default EducationLoan;
