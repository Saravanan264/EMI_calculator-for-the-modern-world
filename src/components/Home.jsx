import React from 'react';

const Home = ({ setView }) => {
    return (
        <div className="home-container">
            <div className="hero-section">
                <h1 className="hero-title">Calculate Your Loan EMI Instantly</h1>
                <p className="hero-subtitle">
                    Plan your financial future with precision. Get accurate EMI calculations for Home, Vehicle, Education, and Gold loans in seconds.
                </p>
                <button className="btn btn-primary" onClick={() => setView('home-loan')}>Get Started</button>
            </div>

            <div className="features-grid">
                <div className="feature-card" onClick={() => setView('home-loan')}>
                    <h3>🏡 Home Loan</h3>
                    <p>Calculate EMI for your dream home at lowest interest rates.</p>
                </div>
                <div className="feature-card" onClick={() => setView('vehicle-loan')}>
                    <h3>🚗 Vehicle Loan</h3>
                    <p>Drive your dream car with affordable monthly installments.</p>
                </div>
                <div className="feature-card" onClick={() => setView('education-loan')}>
                    <h3>🎓 Education Loan</h3>
                    <p>Invest in your future with easy education loan calculations.</p>
                </div>
                <div className="feature-card" onClick={() => setView('gold-loan')}>
                    <h3>👑 Gold Loan</h3>
                    <p>Get instant value against your gold with transparent rates.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
