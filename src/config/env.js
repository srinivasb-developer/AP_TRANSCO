const path = require("path");
const dotenv = require("dotenv");

const env = process.env.NODE_ENV ?? "test";

dotenv.config({
  path: path.resolve(process.cwd(), `.env.${env}`),
  override: true,
});

console.log(`✅ ENV Loaded: .env.${env}`);

module.exports = {
  env,
  port: process.env.PORT,
  BASE_URL: process.env.BASE_URL,
  API_PREFIX: process.env.API_PREFIX || "/api",
  FRONTEND_URL: process.env.FRONTEND_URL,

  mysql: {
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    port: process.env.MYSQL_PORT,
  },

  sap: {
    user: process.env.SAP_USER,
    passwd: process.env.SAP_PASS,
    ashost: process.env.SAP_ASHOST,
    sysnr: process.env.SAP_SYSNR,
    client: process.env.SAP_CLIENT,
    lang: process.env.SAP_LANG,
  },

  hana: {
    serverNode: `${process.env.HANA_HOST}:${process.env.HANA_PORT}`,
    uid: process.env.HANA_USER,
    pwd: process.env.HANA_PASSWORD,
  },
};
