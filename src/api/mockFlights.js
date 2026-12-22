export const flights = [
    {
        flightNumber: "AA123",
        airline: "American Airlines",
        origin: {
            code: "JFK",
            city: "New York",
            country: "USA",
            timezone: "EST (UTC-5)"
        },
        destination: {
            code: "LHR",
            city: "London",
            country: "UK",
            timezone: "GMT (UTC+0)"
        },
        departureTime: "2025-11-25T18:00:00",
        arrivalTime: "2025-11-26T06:00:00",
        status: "On Time"
    },
    {
        flightNumber: "BA456",
        airline: "British Airways",
        origin: {
            code: "LHR",
            city: "London",
            country: "UK",
            timezone: "GMT (UTC+0)"
        },
        destination: {
            code: "JFK",
            city: "New York",
            country: "USA",
            timezone: "EST (UTC-5)"
        },
        departureTime: "2025-11-26T10:00:00",
        arrivalTime: "2025-11-26T13:00:00",
        status: "Delayed"
    },
    {
        flightNumber: "DL789",
        airline: "Delta Airlines",
        origin: {
            code: "LAX",
            city: "Los Angeles",
            country: "USA",
            timezone: "PST (UTC-8)"
        },
        destination: {
            code: "HND",
            city: "Tokyo",
            country: "Japan",
            timezone: "JST (UTC+9)"
        },
        departureTime: "2025-11-27T09:00:00",
        arrivalTime: "2025-11-28T14:00:00",
        status: "Scheduled"
    },
    {
        flightNumber: "EK202",
        airline: "Emirates",
        origin: {
            code: "JFK",
            city: "New York",
            country: "USA",
            timezone: "EST (UTC-5)"
        },
        destination: {
            code: "DXB",
            city: "Dubai",
            country: "UAE",
            timezone: "GST (UTC+4)"
        },
        departureTime: "2025-11-28T23:00:00",
        arrivalTime: "2025-11-29T20:00:00",
        status: "On Time"
    }
];

export const searchFlight = (flightNumber) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const result = flights.find(
                (f) => f.flightNumber.toLowerCase() === flightNumber.toLowerCase()
            );
            resolve(result || null);
        }, 800); // Simulate network delay
    });
};
