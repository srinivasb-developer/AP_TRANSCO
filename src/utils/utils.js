const crypto = require("crypto");


function formatToIST(date) {
  if (!date) return null;

  const istDate = new Date(
    new Date(date).toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );

  const yyyy = istDate.getFullYear();
  const mm = String(istDate.getMonth() + 1).padStart(2, "0");
  const dd = String(istDate.getDate()).padStart(2, "0");
  const hh = String(istDate.getHours()).padStart(2, "0");
  const mi = String(istDate.getMinutes()).padStart(2, "0");
  const ss = String(istDate.getSeconds()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd} ${hh}:${mi}:${ss}`;
}


function generateShortCode(length = 6) {
  return crypto.randomBytes(length)
    .toString("base64url")
    .substring(0, length);
}

module.exports = { 
    formatToIST,
    generateShortCode,
 };
