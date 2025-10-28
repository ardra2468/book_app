require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('No MONGODB_URI found in environment');
  process.exit(2);
}

console.log('Attempting to connect to MongoDB with URI (masked):', uri.replace(/(mongodb\+srv:\/\/[^:]+:)[^@]+(@.*)/, '$1*****$2'));

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connection successful');
    return mongoose.connection.close();
  })
  .then(() => process.exit(0))
  .catch(err => {
    console.error('MongoDB connection error:');
    console.error(err && err.message ? err.message : err);
    process.exit(1);
  });
