const _ = require("lodash");
const { InsufficientInputError } = require("../utils/appErrors");
const { equipment_testing_action_details } = require("../models");

// Create Equipment Testing Action Details
async function createEquipmentTestingActionDetails(data) {
  if (!data || Object.keys(data).length === 0) {
    throw new InsufficientInputError("Request body cannot be empty");
  }

  // STATUS NORMALIZATION + LEVEL MAPPING
  const statusConfig = {
    SUBMIT:      { status: "AEE_SUBMIT", level: 0 },
    AEE_SUBMIT: { status: "AEE_SUBMIT", level: 0 },

    DEE_SUBMIT: { status: "DEE_SUBMIT", level: 1 },
    DEE_REJECT: { status: "DEE_REJECT", level: 1 },

    EE_SUBMIT:  { status: "EE_SUBMIT", level: 2 },
    EE_REJECT:  { status: "EE_REJECT", level: 2 }
  };

  const config = statusConfig[data.status];

  if (!config) {
    throw new Error("Invalid status provided");
  }

  // Ignore user sent current_level completely
  const record = await equipment_testing_action_details.create({
    activity_no: data.activity_no,
    status: config.status, 
    created_by: data.created_by,
    current_level: config.level  
  });
  

  return {
    status: true,
    message: "Equipment testing action details saved successfully",
    id: record.id,
    activity_no: record.activity_no,
    current_level: config.level 
  };
}

// Get Action Details by Activity No
async function getEquipmentTestingActionDetails(activity_no) {
  const records = await equipment_testing_action_details.findAll({
    where: { activity_no },
    order: [["created_at", "ASC"]]
  });

  return {
    status: true,
    count: records.length,
    data: records
  };
}

module.exports = {
  createEquipmentTestingActionDetails,
  getEquipmentTestingActionDetails
};
