import React from 'react';

const FlightResults = ({ flight }) => {
    if (!flight) return null;

    const formatDate = (dateString) => {
        const options = {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    const generateGoogleCalendarUrl = () => {
        const formatDateTime = (isoString) => {
            return isoString.replace(/[-:]/g, '').split('.')[0] + 'Z';
        };

        // Note: In a real app, we would handle timezones more precisely.
        // For this mock, we'll assume the provided times are UTC for simplicity 
        // or just pass them as is to let Google Calendar handle it (though 'Z' implies UTC).
        // Let's try to just strip chars and add Z to satisfy the format, 
        // assuming the mock data is "absolute" enough for this demo.
        const start = formatDateTime(flight.departureTime);
        const end = formatDateTime(flight.arrivalTime);

        const title = `Flight ${flight.flightNumber} - ${flight.airline}`;
        const details = `Flight from ${flight.origin.city} (${flight.origin.code}) to ${flight.destination.city} (${flight.destination.code}).\nStatus: ${flight.status}`;
        const location = `${flight.origin.city} (${flight.origin.code})`;

        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: title,
            dates: `${start}/${end}`,
            details: details,
            location: location,
        });

        return `https://www.google.com/calendar/render?${params.toString()}`;
    };

    const handleCardClick = () => {
        const url = generateGoogleCalendarUrl();
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div
            className="results-container"
            onClick={handleCardClick}
            style={{ cursor: 'pointer' }}
            title="Click to add to Google Calendar"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    handleCardClick();
                }
            }}
        >
            <div className="flight-header">
                <div className="airline-info">
                    <h2>{flight.airline}</h2>
                    <span className="flight-number">{flight.flightNumber}</span>
                </div>
                <div className={`status-badge ${flight.status.toLowerCase().replace(' ', '-')}`}>
                    {flight.status}
                </div>
            </div>

            <div className="route-container">
                <div className="location-info origin">
                    <div className="code">{flight.origin.code}</div>
                    <div className="city">{flight.origin.city}</div>
                    <div className="time">{formatDate(flight.departureTime)}</div>
                    <div className="timezone">{flight.origin.timezone}</div>
                </div>

                <div className="flight-path">
                    <div className="plane-icon">✈</div>
                    <div className="path-line"></div>
                </div>

                <div className="location-info destination">
                    <div className="code">{flight.destination.code}</div>
                    <div className="city">{flight.destination.city}</div>
                    <div className="time">{formatDate(flight.arrivalTime)}</div>
                    <div className="timezone">{flight.destination.timezone}</div>
                </div>
            </div>
        </div>
    );
};

export default FlightResults;
