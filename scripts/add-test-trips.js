const mongoose = require('mongoose');
const Trip = require('../app_api/models/travlr');

const dbURI = 'mongodb://127.0.0.1/travlr';   // Same database as db.js

// Function to add 10,000 test trips for testing query performance
// Run from the project folder: node scripts/add-test-trips.js
const addTestTrips = async () => {
    try {
        await mongoose.connect(dbURI);

        // Removes old test trips first so they are not added twice
        await Trip.deleteMany({ code: /^TEST/ });

        // List of test trips to add
        const trips = [];

        for (let i = 1; i <= 10000; i++) {
            // Gives each trip a price from 100 to 5000 (e.g., 100, 200, 300)
            // The prices repeat every 50 trips, so every test uses the same data
            const price = 100 + (i % 50) * 100;

            trips.push({
                code: 'TEST' + i,                  // e.g., TEST1, TEST2
                name: 'Test Trip ' + i,
                length: '4 nights / 5 days',
                start: '2027-01-01',
                resort: 'Test Resort',
                perPerson: price + '.00',          // Stored as text like the real trips (e.g., "800.00")
                image: 'reef1.jpg',
                description: 'Test trip'
            });
        }

        await Trip.insertMany(trips);   // Saves all test trips to the database
        console.log('Added ' + trips.length + ' test trips.');

    } catch (err) {
        // Shows an error if the database request fails
        console.error(err);
    }

    await mongoose.connection.close();
};

addTestTrips();