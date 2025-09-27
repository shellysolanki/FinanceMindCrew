// Script to create an admin user in the database
const mongoose = require('mongoose');
const User = require('./models/User');
const config = require('./config');

async function createAdmin() {
  await mongoose.connect(config.MONGODB_URI);
  const adminEmail = 'admin@gmail.com';
  const adminPassword = 'Admin@123';
  const adminName = 'Admin';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = new User({
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
      isActive: true
    });
    await admin.save();
    console.log('Admin user created:', adminEmail);
  } else {
    console.log('Admin user already exists:', adminEmail);
  }
  mongoose.disconnect();
}

createAdmin().catch(console.error);
