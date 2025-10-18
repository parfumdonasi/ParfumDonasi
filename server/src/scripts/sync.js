require('dotenv').config();
const { sequelize, PaymentMethod, User } = require('../models');
const bcrypt = require('bcrypt');

async function main() {
  try {
    await sequelize.sync({ alter: false });

    const [qris, created] = await PaymentMethod.findOrCreate({
      where: { code: 'QRIS_DANA' },
      defaults: { name: 'QRIS DANA', isActive: true, metadata: { note: 'Static QR simulation' } },
    });

    let admin = await User.findOne({ where: { email: process.env.ADMIN_EMAIL || 'admin@example.com' } });
    if (!admin) {
      const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin123', 10);
      admin = await User.create({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL || 'admin@example.com',
        passwordHash,
        role: 'admin',
      });
    }

    console.log('DB synced. Payment method:', qris.code, 'admin:', admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
