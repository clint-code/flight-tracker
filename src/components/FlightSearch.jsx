import React, { useState } from 'react';

const FlightSearch = ({ onSearch, isLoading }) => {
    const [flightNumber, setFlightNumber] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (flightNumber.trim()) {
            onSearch(flightNumber);
        }
    };

    return (
        <div className="search-container">
            <form onSubmit={handleSubmit} className="search-form">
                <input
                    type="text"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    placeholder="Enter Flight Number (e.g., AA123)"
                    className="search-input"
                    disabled={isLoading}
                />
                <button type="submit" className="search-button" disabled={isLoading}>
                    {isLoading ? 'Searching...' : 'Search Flight'}
                </button>
            </form>
        </div>
    );
};

export default FlightSearch;
