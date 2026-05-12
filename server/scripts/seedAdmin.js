const dotenv = require('dotenv');
const path = require('path');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../src/models/User');
const connectDB = require('../src/config/db');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

async function seedAdmin() {
  await connectDB();

  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME || 'Admin';

  if (!email || !password) {
    throw new Error('Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in server/.env');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    console.log('Admin already exists:', email);
    await mongoose.connection.close();
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  await User.create({
    name,
    email,
    password: hashedPassword,
    role: 'admin'
  });

  console.log('Admin created:', email);
  await mongoose.connection.close();
}

seedAdmin().catch(async (error) => {
  console.error(error.message);
  await mongoose.connection.close();
  process.exit(1);
});