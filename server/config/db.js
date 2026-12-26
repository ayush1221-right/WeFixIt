const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected:", mongoose.connection.host);

    } catch (error) {
        console.error("MongoDB Connection Failed:");
        console.error(error);
        throw error;
    }
};

module.exports = connectDB;