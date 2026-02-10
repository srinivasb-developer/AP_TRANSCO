const {
  createEquipmentTestingActionDetails,
  getEquipmentTestingActionDetails
} = require("../services/equipmentTestingActionDetails.service");

const _ = require("lodash");

// CREATE Action Details
async function createEquipmentTestingActionDetailsHandler(req, res) {
  try {
    const body = req.body;

    if (_.isEmpty(body)) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty",
      });
    }

    const result = await createEquipmentTestingActionDetails(body);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message || "Internal server error",
    });
  }
}

// GET Action Details by Activity No
async function getEquipmentTestingActionDetailsHandler(req, res) {
  try {
    const { activity_no } = req.query;

    if (!activity_no) {
      return res.status(400).json({
        status: false,
        message: "activity_no is required"
      });
    }

    const result = await getEquipmentTestingActionDetails(activity_no);

    if (result.count === 0) {
      return res.status(404).json({
        status: false,
        message: "No action details found"
      });
    }

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message || "Internal server error"
    });
  }
}

module.exports = {
  createEquipmentTestingActionDetailsHandler,
  getEquipmentTestingActionDetailsHandler
};
