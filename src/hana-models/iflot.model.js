// src/hana-models/iflot.model.js
"use strict";

const { executeQuery } = require("../config/hana.db");

/**
 * Get all IFLOT records
 */
async function getAllIFLOT() {
  const sql = `SELECT * FROM IFLOT`;
  return executeQuery(sql);
}

/**
 * Get IFLOT by Sub Station (example)
 */
async function getIFLOTByTPLMA(tplma) {
  const sql = `
    SELECT *
    FROM IFLOT
    WHERE TPLMA = ?
  `;
  return executeQuery(sql, [tplma]);
}

module.exports = {
  getAllIFLOT,
  getIFLOTByTPLMA,
};
