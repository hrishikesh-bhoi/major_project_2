const mongoose = require("mongoose");
require("dotenv").config();

const mongoUri = process.env.MONGODB;

const initializeDatabase = async () => {
    try {
        if (!mongoUri) {
            throw new Error("MONGODB environment variable is missing.");
        }

        if (mongoose.connection.readyState === 1) {
            return;
        }

        await mongoose.connect(mongoUri);

        console.log("Connected to MongoDB successfully.");

    } catch (error) {
        console.log("Error connecting to MongoDB:", error.message);
        throw error;
    }
};

module.exports = { initializeDatabase };
