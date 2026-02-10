const _ = require("lodash");
const {
  generateEquipmentQRCode,
} = require("../services/qrcodegenerating.service");

async function generateEquipmentQRCodeHandler(req, res) {
  try {
    if (_.isEmpty(req.body)) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty",
      });
    }

    const response = await generateEquipmentQRCode(req.body);
    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
}

module.exports = {
  generateEquipmentQRCodeHandler,
};
