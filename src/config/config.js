const { mysql } = require("./env");

module.exports = {
  username: mysql.user,
  password: mysql.password,
  database: mysql.database,
  host: mysql.host,
  port: mysql.port,
  dialect: "mysql",
  logging: false,
  timezone: "+05:30"
};
