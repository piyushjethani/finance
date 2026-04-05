const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('\n=========================================');
    console.error('❌ MONGODB CONNECTION ERROR ❌');
    console.error('It looks like your local MongoDB server is not running.');
    console.error('Please ensure MongoDB is installed and running on port 27017.');
    console.error(`Error details: ${error.message}`);
    console.error('=========================================\n');
    // We won't exit the process so you can see the logs clearly!
  }
};

module.exports = connectDB;
