import React from 'react';

const CategoryBar = ({ currentView, setView }) => {
    const categories = [
        { id: 'home', label: 'Home' },
        { id: 'home-loan', label: 'Home Loan' },
        { id: 'vehicle-loan', label: 'Vehicle Loan' },
        { id: 'education-loan', label: 'Education Loan' },
        { id: 'gold-loan', label: 'Gold Loan' },
    ];

    return (
        <div className="category-bar">
            <div className="category-container">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`category-pill ${currentView === cat.id ? 'active' : ''}`}
                        onClick={() => setView(cat.id)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryBar;
