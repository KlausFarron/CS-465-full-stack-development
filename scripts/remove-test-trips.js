const mongoose = require('mongoose');
const Trip = require('../app_api/models/travlr');

const dbURI = 'mongodb://127.0.0.1/travlr';   // Same database as db.js

// Function to remove all test trips from the database
// Run from the project folder: node scripts/remove-test-trips.js
const removeTestTrips = async () => {
    try {
        await mongoose.connect(dbURI);

        // Removes only trips whose code starts with "TEST" (e.g., TEST1)
        // Real trips (e.g., GALR210214) are not removed
        const result = await Trip.deleteMany({ code: /^TEST/ });
        console.log('Removed ' + result.deletedCount + ' test trips.');

    } catch (err) {
        // Shows an error if the database request fails
        console.error(err);
    }

    await mongoose.connection.close();
};

removeTestTrips();