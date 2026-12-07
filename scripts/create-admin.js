const mongoose = require('mongoose');
const User = require('../app_api/models/user');

const dbURI = 'mongodb://127.0.0.1/travlr';   // Same database as db.js

// for testing:
// const dbURI = 'mongodb://127.0.0.1/travlr-setup-test';   // Same database as db.js

// Function to create the first admin account on a new installation
// Run from the project folder: node scripts/create-admin.js "Name" email password
// (e.g., node scripts/create-admin.js "Joe Smith" jsmith986@example.com "LongPassword1!")
const createAdmin = async () => {
    // Reads the values typed after the script name
    const name = process.argv[2];
    const email = process.argv[3];
    const password = process.argv[4];

    // Check 1: Rejects a missing or empty name, email, or password
    if (!name || !email || !password || name.trim() === '' || email.trim() === '') {
        console.log('Usage: node scripts/create-admin.js "Name" email password');
        return;
    }

    // Check 2: Rejects passwords shorter than 8 characters (same rule as /api/register)
    if (password.length < 8) {
        console.log('Password must be at least 8 characters.');
        return;
    }

    try {
        await mongoose.connect(dbURI);

        // Check 3: Creates an account only if no accounts exist yet
        // More admins must be added by a logged-in admin through /api/register
        const count = await User.countDocuments();
        if (count > 0) {
            console.log('An admin account already exists. No account was created.');
        } else {
            const user = new User({
                name: name.trim(),
                email: email.trim()
            });
            user.setPassword(password);   // Saves a hashed version of the password
            await user.save();
            console.log('Created the first admin account for ' + user.email + '.');
        }

    } catch (err) {
        // Shows an error if the database request fails
        console.error(err);
    }

    await mongoose.connection.close();
};

createAdmin();