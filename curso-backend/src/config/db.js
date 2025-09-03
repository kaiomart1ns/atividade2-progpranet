const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("curso_store", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false
});

module.exports = sequelize;
