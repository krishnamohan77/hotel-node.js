const mongoose = require('mongoose');

const mongoURL = process.env.MONGO_URL_LOCAL;
// const mongoURL = process.env.MONGO_URL;

if (!mongoURL) {
    throw new Error('MONGO_URL_LOCAL is not defined in the environment variables');
}

mongoose.connect(mongoURL)
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });

module.exports = mongoose;
