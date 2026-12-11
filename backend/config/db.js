const mongoose = require('mongoose');
module.exports = async function connectDB() {
  mongoose.connection.on('error', (e) => console.error('MongoDB error:', e.message));
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
};
