const mongoose = require('mongoose');
const Trip = require('../app_api/models/travlr');

const dbURI = 'mongodb://127.0.0.1/travlr';   // Same database as db.js

// Function to convert trip prices stored as text
// Run from the project folder: node scripts/convert-prices.js
const convertPrices = async () => {
    try {
        await mongoose.connect(dbURI);

        // Gets only trips whose price is still stored as text
        const trips = await Trip.find({ perPerson: { $type: 'string' } }).lean();
        console.log('Found ' + trips.length + ' trips with text prices.');

        let converted = 0;   // Number of prices changed to numbers
        let skipped = 0;     // Number of prices that could not be changed

        for (const trip of trips) {
            const price = Number(trip.perPerson);   // Converts text to a number

            // Checks if the price is empty, not a real number, or negative
            if (trip.perPerson.trim() === '' || !Number.isFinite(price) || price < 0) {
                // Skips the trip and lists it so the price can be fixed by hand
                console.log('Skipped ' + trip.code + ': "' + trip.perPerson + '" is not a valid price.');
                skipped++;
            } else {
                await Trip.updateOne({ _id: trip._id }, { perPerson: price });   // Saves the price as a number
                converted++;
            }
        }

        console.log('Converted ' + converted + ' prices. Skipped ' + skipped + '.');

    } catch (err) {
        // Shows an error if the database request fails
        console.error(err);
    }

    await mongoose.connection.close();
};

convertPrices();