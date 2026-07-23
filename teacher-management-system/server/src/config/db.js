const mongoose = require('mongoose');


const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;
        if (!mongoUri) {
            throw new Error('MONGO_URI NOT FOUND');
        }
        await mongoose.connect(mongoUri);
        console.log('SUCCESS TO CONNECT MONGODB');
    } catch (error) {
        console.error('ERROR TO CONNECT MONGODB');
        process.exit(1);
    }
}

module.exports = connectDB;
