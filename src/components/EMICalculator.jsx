import React, { useState } from 'react';

const EMICalculator = ({ title, defaultRate }) => {
    const [amount, setAmount] = useState('');
    const [rate, setRate] = useState(defaultRate);
    const [period, setPeriod] = useState('');
    const [emi, setEmi] = useState(null);

    const calculateEMI = () => {
        if (!amount || !rate || !period) return;

        const P = parseFloat(amount);
        const R = parseFloat(rate) / 12 / 100;
        const N = parseFloat(period) * 12;

        if (P <= 0 || R < 0 || N <= 0) {
            setEmi('Invalid Input');
            return;
        }

        // Formula: EMI = P * R * (1+R)^N / ((1+R)^N - 1)

        let emiValue;
        if (R === 0) {
            emiValue = P / N; // Simple division if 0% interest
        } else {
            const powerFactor = Math.pow(1 + R, N);
            emiValue = (P * R * powerFactor) / (powerFactor - 1);
        }

        setEmi(Math.round(emiValue));
    };

    return (
        <div className="card calculator-card" style={{ maxWidth: '500px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>{title}</h2>

            <div className="form-group">
                <label>Loan Amount (₹)</label>
                <input
                    type="number"
                    className="form-control"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter Amount"
                />
            </div>

            <div className="form-group">
                <label>Interest Rate (% per year)</label>
                <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    placeholder="Enter Interest Rate"
                />
            </div>

            <div className="form-group">
                <label>Time Duration (Years)</label>
                <input
                    type="number"
                    className="form-control"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    placeholder="Enter Years"
                />
            </div>

            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={calculateEMI}>
                Calculate EMI
            </button>

            {emi !== null && (
                <div className="emi-result" style={{ marginTop: '2rem', textAlign: 'center', padding: '1rem', backgroundColor: '#f0f9ff', borderRadius: '8px', border: '1px solid #bae7ff' }}>
                    <p style={{ marginBottom: '0.5rem', fontWeight: '500' }}>Your Monthly EMI</p>
                    <h1 style={{ color: 'var(--primary-blue)', fontSize: '2.5rem', margin: 0 }}>
                        {typeof emi === 'number' ? `₹ ${emi.toLocaleString('en-IN')}` : emi}
                    </h1>
                </div>
            )}
        </div>
    );
};

export default EMICalculator;
