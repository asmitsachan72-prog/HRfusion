const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/employees', {
      serverSelectionTimeoutMS: 2000 // Fast fail
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`WARNING: MongoDB connection failed: ${error.message}. Backend will run in self-contained In-Memory simulation mode.`);
  }
};

module.exports = connectDB;
