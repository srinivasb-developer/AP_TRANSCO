const _ = require("lodash");
const {
  createEquipmentTestingDetails,
  SingleEquipmentTestingDetails,
  ListofEquipmentTestingDetails,
  updateEquipmentTestingDetails,
  getEquipmentTestingDashboardCounts,
  getRoleBasedApprovedRejectedList,
} = require("../services/equipmentTesting.service");
const { InsufficientInputError } = require("../utils/appErrors");

async function createEquipmentTestingDetailsHandler(req, res) {
  try {
    const body = req.body;

    if (_.isEmpty(body)) {
      throw new InsufficientInputError("Request body cannot be empty");
    }

    const submittedBy = body.created_by || "SYSTEM";

    const result = await createEquipmentTestingDetails(body, submittedBy);

    return res.status(200).json(result);

  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message || "Internal server error"
    });
  }
}

// GET single equipment testing details by activity_no
async function SingleEquipmentTestingDetailsHandler(req, res) {
  try {
    const { activity_no } = req.params;

    if (!activity_no) {
      return res.status(400).json({
        status: "error",
        message: "activity_no is required",
      });
    }

    // Call service (business logic)
    const response = await SingleEquipmentTestingDetails(activity_no);

    // If error from service
    if (response.status === "error") {
      return res.status(404).json(response);
    }

    // Success response
    return res.status(200).json(response);
  } catch (error) {
    console.error("❌ Controller Error - Single Equipment Testing:", error);
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
}

// Get list of equipment testing details
async function ListofEquipmentTestingDetailsHandler(req, res) {
  try {
    const response = await ListofEquipmentTestingDetails(req.query);
    return res.status(200).json(response);
  } catch (error) {
    console.error("Controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
}

async function updateEquipmentTestingDetailsHandler(req, res) {
  try {
    const { activity_no } = req.params;
    const body = req.body;

    if (!activity_no) {
      return res.status(400).json({
        status: false,
        message: "activity_no is required"
      });
    }

    const result = await updateEquipmentTestingDetails(activity_no, body);

    if (!result.status) {
      return res.status(404).json(result);
    }

    return res.status(200).json(result);

  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message || "Internal server error"
    });
  }
}

//Controller - Equipment Testing Dashboard Counts
async function getEquipmentTestingDashboardCountsHandler(req, res) {
  try {
    const { role_level } = req.query;

    const response = await getEquipmentTestingDashboardCounts({
      role_level: Number(role_level),
    });

    if (!response.status) {
      return res.status(400).json({
        status: "error",
        message: response.message,
        error: response.error || null,
      });
    }

    return res.status(200).json({
      status: "success",
      role: response.role,
      data: {
        total_records: response.data.total_records || 0,
        approved_records: response.data.approved_records || 0,
        pending_records: response.data.pending_records || 0,
        rejected_records: response.data.rejected_records || 0,
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
}

// Controller - Get Role Based Approved/Rejected List
async function getRoleBasedApprovedRejectedListHandler(req, res) {
  try {
    const { role_level, statusFilter } = req.body;

    const response = await getRoleBasedApprovedRejectedList({
      role_level: Number(role_level),
      status_filter: statusFilter, // ✅ IMPORTANT FIX
    });

    if (!response.status) {
      return res.status(400).json(response);
    }

    return res.status(200).json({
      status: "success",
      role: response.role,
      count: response.count,
      data: response.data,
    });
  } catch (error) {
    console.error("❌ Controller Error:", error);
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

module.exports = {
  createEquipmentTestingDetailsHandler,
  SingleEquipmentTestingDetailsHandler,
  ListofEquipmentTestingDetailsHandler,
  updateEquipmentTestingDetailsHandler,
  getEquipmentTestingDashboardCountsHandler,
  getRoleBasedApprovedRejectedListHandler,
};
