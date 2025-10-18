const { Sequelize } = require('sequelize');
const path = require('path');

const databasePath = process.env.SQLITE_PATH || path.join(__dirname, '../../data/app.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: databasePath,
  logging: false,
});

const User = require('./user')(sequelize);
const Donation = require('./donation')(sequelize);
const PaymentMethod = require('./paymentMethod')(sequelize);

User.hasMany(Donation, { foreignKey: 'userId' });
Donation.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  sequelize,
  User,
  Donation,
  PaymentMethod,
};
