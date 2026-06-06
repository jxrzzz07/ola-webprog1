require('dotenv').config();
const mongoose = require('mongoose');

const testConnection = async () => {
  try {
    console.log('Testing MongoDB connection...');
    console.log(
      'URI host:',
      process.env.MONGO_URI?.split('@')[1]?.split('/')[0]
    );

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB Atlas connected successfully!');
    process.exit(0);
  } catch (error) {
    console.error('MongoDB connection failed:');
    console.error(error.message);
    process.exit(1);
  }
};

testConnection();