const cors = require("cors");
const { env, FRONTEND_URL } = require("../config/env");

const allowedOrigins = [FRONTEND_URL, "http://127.0.0.1:3000"];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // Postman / Swagger

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked: ${origin}`));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

console.log(`✅ CORS Enabled for [${env}]:`, allowedOrigins);

module.exports = cors(corsOptions);
