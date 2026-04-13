const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to DB to seed Admin');
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    // Create or update admin user
    const admin = await User.findOneAndUpdate(
      { email: 'admin@spotify.com' },
      {
        name: 'Super Admin',
        email: 'admin@spotify.com',
        password: hashedPassword, // we skip pre-save hooks so we must hash here
        isAdmin: true
      },
      { upsert: true, new: true }
    );
    
    console.log('Admin user created successfully!');
    console.log('Email: admin@spotify.com');
    console.log('Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin: ', error);
    process.exit(1);
  }
};

seedAdmin();
