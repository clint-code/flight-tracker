import React, { useState } from 'react';
import FlightSearch from './components/FlightSearch';
import FlightResults from './components/FlightResults';
import { searchFlight } from './api/mockFlights';
import './App.css';

function App() {
  const [flight, setFlight] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (flightNumber) => {
    setIsLoading(true);
    setError(null);
    setFlight(null);

    try {
      const result = await searchFlight(flightNumber);
      if (result) {
        setFlight(result);
      } else {
        setError(`Flight ${flightNumber} not found.`);
      }
    } catch (err) {
      setError('An error occurred while searching. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Flight Tracker</h1>
        <p>Real-time flight status and details</p>
      </header>

      <main>
        <FlightSearch onSearch={handleSearch} isLoading={isLoading} />

        {error && <div className="error-message">{error}</div>}

        {flight && <FlightResults flight={flight} />}
      </main>
    </div>
  );
}

export default App;
