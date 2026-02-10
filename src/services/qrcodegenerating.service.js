const QRCode = require("qrcode");
const _ = require("lodash");
const { executeQuery } = require("../config/hana.db");

async function generateEquipmentQRCode(data) {
  if (_.isEmpty(data)) {
    throw new Error("Request body cannot be empty");
  }

  const {
    SubStationId,
    SS_DESCRIPTION,
    BAY_DESCRIPTION,
    EQUIPMENT_DESCRIPTION,
    EQUIPMENT_NO,
  } = data;

  // Validate required fields
  if (
    !SubStationId ||
    !SS_DESCRIPTION ||
    !BAY_DESCRIPTION ||
    !EQUIPMENT_DESCRIPTION ||
    !EQUIPMENT_NO
  ) {
    throw new Error("Required fields missing");
  }

  // QR CONTENT — added SubStationId
  const qrData = `
Sub-Station ID: ${SubStationId}
Sub-Station   : ${SS_DESCRIPTION}
Bay           : ${BAY_DESCRIPTION}
Equipment     : ${EQUIPMENT_DESCRIPTION}
Equipment No  : ${EQUIPMENT_NO}
`.trim();

  const qrBase64 = await QRCode.toDataURL(qrData, {
    width: 300,
    margin: 2,
  });

  // FETCH MAKE & SERIAL
  const query = `
    SELECT
      HERST  AS MAKE,
      SERNR  AS SERIAL_NUMBER
    FROM SAPABAP1.EQUI
    WHERE EQUNR = '${EQUIPMENT_NO}'
  `;

  const [extra] = await executeQuery(query);

  const MAKE = extra?.MAKE || "";
  const SERIAL_NUMBER = extra?.SERIAL_NUMBER || "";

  // FINAL RESPONSE
  return {
    status: true,
    message: "QR Code & PDF generated successfully",
    data: {
      SubStationId,
      SS_DESCRIPTION,
      BAY_DESCRIPTION,
      EQUIPMENT_NO,
      EQUIPMENT_DESCRIPTION,
      MAKE,
      SERIAL_NUMBER,
      qr_image_base64: qrBase64,
    },
  };
}

module.exports = {
  generateEquipmentQRCode,
};
