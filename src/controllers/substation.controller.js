const { getSubStationDetails } = require("../services/substation.service");

async function getSubStationDetailsHandler(req, res) {
  try {
    const response = await getSubStationDetails();

    if (!response.status) {
      return res.status(500).json({
        status: "error",
        message: response.message,
        error: response.error,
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

module.exports = {
  getSubStationDetailsHandler,
};
