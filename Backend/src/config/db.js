const mongoose = require('mongoose');

async function connectDB() {

    try {
        
        await mongoose.connect(process.env.MONGO_URL);
        console.log('DB is connected');
        
    } catch (error) {
        console.error("Database connection failed:", error.message);
        throw error;
    }
}

module.exports = connectDB;