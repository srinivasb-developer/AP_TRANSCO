const _ = require("lodash");
const {
  getSubStationEquipmentDetails,
  subStationSingleEquipmentDetails,
  CreateNewEquipmentDetails,
} = require("../services/equipment.service");

// Controller - Get Equipment Details by Sub Station ID
async function getSubStationEquipmentDetailsHandler(req, res) {
  try {
    const response = await getSubStationEquipmentDetails(req.query);

    if (!response.status) {
      return res.status(400).json({
        status: "error",
        message: response.message,
      });
    }

    if (!response.data || response.data.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "No data found",
      });
    }

    return res.status(200).json({
      status: "success",
      count: response.data.length,
      data: response.data,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
}

// Controller – Get Single Equipment by Sub Station
async function subStationSingleEquipmentDetailsHandler(req, res) {
  try {
    const {
      SubStationId,
      SS_DESCRIPTION,
      BAY_DESCRIPTION,
      EQUIPMENT_DESCRIPTION,
      EQUIPMENT_NO,
    } = req.body;

    // Validation
    if (
      !SubStationId ||
      !SS_DESCRIPTION ||
      !BAY_DESCRIPTION ||
      !EQUIPMENT_DESCRIPTION ||
      !EQUIPMENT_NO
    ) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required",
      });
    }

    const response = await subStationSingleEquipmentDetails(req.body);

    if (!response.status) {
      return res.status(500).json(response);
    }

    if (!response.data || response.data.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "No equipment found for given inputs",
      });
    }

    return res.status(200).json({
      status: "success",
      count: response.data.length,
      data: response.data,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
}

// 
async function createEquipmentHanaHandler(req, res) {
  try {
    const body = req.body;

    if (!body.equipmentDescription || !body.bayId) {
      return res.status(400).json({
        status: false,
        message: "Required fields missing",
      });
    }

    const sapResponse = await CreateNewEquipmentDetails(body);

    return res.status(200).json({
      status: true,
      message: "Equipment Created Successfully",
      sapResponse,
    });
  } catch (error) {
    console.log("Equipment Create Error", error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
}

module.exports = {
  getSubStationEquipmentDetailsHandler,
  subStationSingleEquipmentDetailsHandler,
  createEquipmentHanaHandler,
};
