const { Sequelize } = require("sequelize");

// Replace these values with your actual database credentials
const sequelize = new Sequelize("teechaa", "root", "root", {
  host: "127.0.0.1",
  port: "8889", // Or your database host
  dialect: "mysql", // We're using MySQL
  logging: false, // Disable logging, set to true for debugging
  pool: {
    max: 5, // Maximum number of connection in pool
    min: 0, // Minimum number of connection in pool
    acquire: 30000, // Maximum time in ms to try getting connection before throwing error
    idle: 10000, // Maximum time in ms that a connection can be idle before being released
  },
});

module.exports = sequelize;
