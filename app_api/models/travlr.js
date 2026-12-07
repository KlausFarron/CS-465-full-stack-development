const mongoose = require('mongoose');

// Define the trip schema
const tripSchema = new mongoose.Schema({
    code: { type: String, required: true, index: true },
    name: { type: String, required: true, index: true },
    length: { type: String, required: true },
    start: { type: Date, required: true },
    resort: { type: String, required: true },
    perPerson: {
        type: Number, required: true, min: 0, index: true,   // Stored as a number and rejects negative prices
        validate: {
            validator: Number.isInteger,   // Rejects prices with cents (e.g., 799.99)
            message: 'Price must be a whole dollar amount.'
        }
    },
    image: { type: String, required: true },
    description: { type: String, required: true }
});

const Trip = mongoose.model('trips', tripSchema);
module.exports = Trip;