const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Property = require('../models/Property');

dotenv.config();

const users = [
  {
    email: 'admin@example.com',
    password: 'password123',
    role: 'Admin'
  },
  {
    email: 'owner@example.com',
    password: 'password123',
    role: 'Property Owner'
  },
  {
    email: 'user@example.com',
    password: 'password123',
    role: 'Regular User'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    await User.deleteMany();
    await Property.deleteMany();
    
    const createdUsers = await User.create(users);
    
    console.log('Seed Data Created!');
    console.log('Admin:', createdUsers[0].email, 'password123');
    console.log('Owner:', createdUsers[1].email, 'password123');
    console.log('User:', createdUsers[2].email, 'password123');
    
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
