const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const { port, BASE_URL, API_PREFIX } = require("./config/env");
const routes = require("./routes");

const { connectMySQL } = require("./config/mysql.db");
const { connectHana } = require("./config/hana.db");
const { connectSAP } = require("./config/sap.rfc");

const corsMiddleware = require("./middlewares/cors.middleware");
const loggerMiddleware = require("./middlewares/logger.middleware");
const errorMiddleware = require("./middlewares/error.middleware");

const { swaggerUi, swaggerSpec } = require("./config/swagger");

const app = express();

// MIDDLEWARE
app.use(corsMiddleware);
app.use(bodyParser.json());
app.use(loggerMiddleware);

// STATIC
app.use("/testreports", express.static(path.join(__dirname, "testreports")));
app.use("/qrcodefiles", express.static(path.join(__dirname, "qrcodefiles")));

// SWAGGER
app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API ROUTES
app.use(API_PREFIX, routes);

// ERROR HANDLER
app.use(errorMiddleware);

// START SERVER
(async () => {
  try {
    await connectMySQL();
    await connectHana();
    await connectSAP();

    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`);
      console.log(`✅ BASE URL: ${BASE_URL}`);
      console.log(`✅ API URL: ${BASE_URL}${API_PREFIX}`);
      console.log(`✅ Swagger: ${BASE_URL}/swagger`);
    });
  } catch (err) {
    console.error("❌ Server startup failed", err);
    process.exit(1);
  }
})();
