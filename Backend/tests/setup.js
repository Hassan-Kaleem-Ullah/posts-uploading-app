
const connectDB = require('../src/config/db');
const mongoose = require('mongoose');

beforeAll(async () => {
    await connectDB();
});

afterAll(async () => {
    await mongoose.connection.close();
});
