// Script to create dummy users for testing
const mongoose = require('mongoose');
const User = require('./models/User');
const config = require('./config');

async function createDummyUsers() {
  await mongoose.connect(config.MONGODB_URI);

  const users = [
    { name: 'Alice Sharma', email: 'alice@gmail.com', password: 'Alice@123', phone: '9876543210', address: 'Delhi, India', role: 'user', isActive: true },
    { name: 'Bob Singh', email: 'bob@gmail.com', password: 'Bob@123', phone: '9123456780', address: 'Mumbai, India', role: 'user', isActive: true },
    { name: 'Charlie Khan', email: 'charlie@gmail.com', password: 'Charlie@123', phone: '9988776655', address: 'Bangalore, India', role: 'user', isActive: false },
    { name: 'David Patel', email: 'david@gmail.com', password: 'David@123', phone: '9001122334', address: 'Ahmedabad, India', role: 'user', isActive: true },
    { name: 'Eve Gupta', email: 'eve@gmail.com', password: 'Eve@123', phone: '9090909090', address: 'Kolkata, India', role: 'user', isActive: true }
  ];

  for (const u of users) {
    let user = await User.findOne({ email: u.email });
    if (!user) {
      user = new User(u);
      await user.save();
      console.log('Created user:', u.email);
    } else {
      console.log('User already exists:', u.email);
    }
  }

  mongoose.disconnect();
}

createDummyUsers().catch(console.error);
