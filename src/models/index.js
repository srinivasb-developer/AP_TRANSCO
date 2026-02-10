"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const envConfig = require("../config/env");

const basename = path.basename(__filename);
const db = {};

// MySQL Sequelize instance
const mysqlSequelize = new Sequelize(
  envConfig.mysql.database,
  envConfig.mysql.user,
  envConfig.mysql.password,
  {
    host: envConfig.mysql.host,
    port: envConfig.mysql.port,
    dialect: "mysql",
    logging: false,
  }
);

// Load ALL models first
fs.readdirSync(__dirname)
  .filter(
    file =>
      file.indexOf(".") !== 0 &&
      file !== basename &&
      file.slice(-3) === ".js"
  )
  .forEach(file => {
    const model = require(path.join(__dirname, file))(
      mysqlSequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  });

// Run associations AFTER all models loaded
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Attach sequelize
db.mysqlSequelize = mysqlSequelize;
db.Sequelize = Sequelize;

// HANA helpers
const { connectHana, executeQuery: hanaQuery } = require("../config/hana.db");
db.connectHana = connectHana;
db.hanaQuery = hanaQuery;

module.exports = db;
