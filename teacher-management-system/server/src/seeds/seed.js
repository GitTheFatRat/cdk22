const mongoose = require('mongoose');
const { BSON: { EJSON } } = require('mongodb');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const User = require('../models/User.model');
const Teacher = require('../models/Teacher.model');
const TeacherPosition = require('../models/TeacherPosition.model');

const dedup = (arr) => {
    const seen = new Set();
    return arr.filter(doc => {
        const key = doc._id.toString();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
};

const usersData = dedup(EJSON.deserialize(require('./data/school.users.json')));
const teachersData = dedup(EJSON.deserialize(require('./data/school.teachers.json')));
const positionsData = dedup(EJSON.deserialize(require('./data/school.teacherpositions.json')));

const seedData = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
        await mongoose.connect(mongoUri);
        console.log('Success to connect Mongodb');

        await User.deleteMany({});
        await Teacher.deleteMany({});
        await TeacherPosition.deleteMany({});

        console.log('Inserting new data...');
        await User.insertMany(usersData);
        await TeacherPosition.insertMany(positionsData);
        await Teacher.insertMany(teachersData);

        console.log('Success to seed data!');
        process.exit(0);
    } catch (error) {
        console.error('Error to seed data:', error);
        process.exit(1);
    }
};

seedData();