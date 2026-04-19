require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://cluster0.mongodb.net/thefoliocarlo');
    console.log('MongoDB connected');

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@thefolio.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@2026';
    const adminName = process.env.ADMIN_NAME || 'TheFolio Admin';

    const existing = await User.findOne({ email: adminEmail });
    if (existing) {
      console.log('Admin already exists:', adminEmail);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    await User.create({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: 'Admin',
    });

    console.log('Admin seeded successfully:', adminEmail);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedAdmin();
