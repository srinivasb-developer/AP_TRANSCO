const { Op, Sequelize} = require("sequelize");
const _ = require("lodash");
const { InsufficientInputError } = require("../utils/appErrors");
const db = require("../models");
const {
  equipment_testing_details,
  equipment_testing_action_details
} = db;
const { generateEquipmentTestingPDF } = require("./pdfGenerator.service");


const BASE_URL = process.env.BASE_URL;

// Generate Activity No
async function generateActivityNo() {
  const lastRecord = await equipment_testing_details.findOne({
    order: [["id", "DESC"]],
    attributes: ["activity_no"],
  });

  if (!lastRecord) return "AVTY001";

  const num =
    parseInt(lastRecord.activity_no.replace("AVTY", ""), 10) + 1;

  return `AVTY${String(num).padStart(3, "0")}`;
}

// Create Equipment Testing Details
async function createEquipmentTestingDetails(data, submittedBy) {
  if (_.isEmpty(data)) {
    throw new InsufficientInputError("Request body cannot be empty");
  }

  const activityNo = await generateActivityNo();

  const record = await equipment_testing_details.create({
    equipment_testing_name: data.equipment_testing_name,
    activity_no: activityNo,
    activity_type: data.activity_type,
    activity_period: data.activity_period,
    test_status: data.test_status,
    test_data: data.test_data,
    created_by: submittedBy || "SYSTEM",
    level_of_approval: data.level_of_approval || 0,
  });

  // Generate PDF
  const pdf = generateEquipmentTestingPDF({
    ...record.toJSON(),
    test_data: data.test_data,
  });

  // FULL PUBLIC URL
  const pdfUrl = `${BASE_URL}${pdf.relativePath}`;

  // Store FULL URL in DB
  await equipment_testing_details.update(
    { test_report_file_path: pdfUrl },
    { where: { id: record.id } }
  );

  return {
    status: true,
    message: "Equipment testing details saved successfully",
    activity_no: activityNo,
    insertId: record.id,
    pdf_url: pdfUrl,
  };
}

// Role Mapping
const LEVEL_MAP = {
  0: "AEE",
  1: "DEE",
  2: "EE"
};

/**
 * Single Equipment Testing Details (RAW SQL version)
 * @param {string} activity_no
 */
async function SingleEquipmentTestingDetails(activity_no) {
  try {
    if (!activity_no) {
      return { status: "error", message: "activity_no is required" };
    }

    // Latest action per activity_no
    const latestActionSubQuery = Sequelize.literal(`(
      SELECT MAX(etad.id)
      FROM equipment_testing_action_details etad
      WHERE etad.activity_no = equipment_testing_details.activity_no
    )`);

    // Fetch equipment testing record with latest action
    const result = await equipment_testing_details.findOne({
      where: { activity_no },
      include: [
        {
          model: equipment_testing_action_details,
          required: false,
          attributes: [
            "id",
            "status",
            "created_by",
            "current_level",
            "created_at",
          ],
          where: { id: latestActionSubQuery },
        },
      ],
    });

    if (!result) {
      return { status: "error", message: "Equipment testing record not found" };
    }

    const row = result.toJSON();

    // Parse test_data if stored as string
    const testData =
      typeof row.test_data === "string"
        ? JSON.parse(row.test_data)
        : row.test_data;

    // Business logic: Format response
    const formattedResponse = {
      testing_id: row.id,
      equipment_testing_name: row.equipment_testing_name,
      activity_no: row.activity_no,
      activity_type: row.activity_type,
      activity_period: row.activity_period,
      test_status: row.test_status,
      level_of_approval: row.level_of_approval,
      test_data: testData,
      test_report_file_path: row.test_report_file_path,
      testing_created_by: row.created_by,
      testing_created_at: row.created_at,
      testing_updated_at: row.updated_at,

      // Map actions with role names
      actions: (row.equipment_testing_action_details || []).map((action) => ({
        action_id: action.id,
        action_status: action.status,
        action_created_by: action.created_by,
        action_current_level: action.current_level,
        role: LEVEL_MAP[action.current_level],
        action_created_at: action.created_at,
      })),
    };

    return { status: "success", data: formattedResponse };
  } catch (error) {
    console.error("❌ Service Error - Single Equipment Testing:", error);
    return {
      status: "error",
      message: "Error fetching equipment testing details",
      error: error.message,
    };
  }
}

// List of Equipment Testing Details
async function ListofEquipmentTestingDetails(filters) {
  try {
    const {
      activity_no,
      activity_type,
      activity_period,
      action_status,
    } = filters;

    const parentWhere = {};
    if (activity_no) parentWhere.activity_no = activity_no;
    if (activity_type) parentWhere.activity_type = activity_type;
    if (activity_period) parentWhere.activity_period = activity_period;

    // Latest action per activity_no
    const latestActionSubQuery = Sequelize.literal(`
      (
        SELECT MAX(etad.id)
        FROM equipment_testing_action_details etad
        WHERE etad.activity_no = equipment_testing_details.activity_no
      )
    `);

    const results = await equipment_testing_details.findAll({
      where: parentWhere,

      include: [
        {
          model: equipment_testing_action_details,
          required: true,

          where: {
            id: latestActionSubQuery,

            ...(action_status && { status: action_status }),

            // etad.current_level < etd.level_of_approval
            [Sequelize.Op.and]: Sequelize.literal(
              `equipment_testing_action_details.current_level < equipment_testing_details.level_of_approval`,
            ),
          },

          attributes: [
            "id",
            "status",
            "created_by",
            "current_level",
            "created_at",
          ],
        },
      ],

      order: [["id", "DESC"]],
    });

    const formattedResults = results.map((item) => {
      const row = item.toJSON();

      const testData =
        typeof row.test_data === "string"
          ? JSON.parse(row.test_data)
          : row.test_data;

      return {
        testing_id: row.id,
        equipment_testing_name: row.equipment_testing_name,
        activity_no: row.activity_no,
        activity_type: row.activity_type,
        activity_period: row.activity_period,
        test_status: row.test_status,
        level_of_approval: row.level_of_approval,
        test_data: testData,
        test_report_file_path: row.test_report_file_path,
        testing_created_by: row.created_by,
        testing_created_at: row.created_at,
        testing_updated_at: row.updated_at,

        //  EXACT SAME AS YOUR RESPONSE
        actions: (row.equipment_testing_action_details || []).map(
          (action) => ({
            action_id: action.id,
            action_status: action.status,
            action_created_by: action.created_by,
            action_current_level: action.current_level,
            role: LEVEL_MAP[action.current_level],
            action_created_at: action.created_at,
          })
        ),
      };
    });

    return {
      status: "success",
      count: formattedResults.length,
      data: formattedResults,
    };
  } catch (error) {
    console.error("Equipment Testing List Error:", error);
    return {
      status: "error",
      message: "Error fetching equipment testing details",
      error: error.message,
    };
  }
}

// Update Equipment Testing Details
async function updateEquipmentTestingDetails(activity_no, data) {
  if (!activity_no) {
    throw new InsufficientInputError("activity_no is required");
  }

  if (_.isEmpty(data)) {
    throw new InsufficientInputError("Request body cannot be empty");
  }

  const record = await equipment_testing_details.findOne({
    where: { activity_no }
  });

  if (!record) {
    return {
      status: false,
      message: "Activity not found"
    };
  }

  await record.update({
    equipment_testing_name: data.equipment_testing_name,
    activity_type: data.activity_type,
    activity_period: data.activity_period,
    test_status: data.test_status,
    test_data: data.test_data,
    level_of_approval: data.level_of_approval
  });

  return {
    status: true,
    message: "Equipment testing details updated successfully",
    activity_no
  };
}

/**
 * Get Equipment Testing Dashboard Counts (Role Based)
 * @param {Object} params
 * @param {number} params.role_level (0-AEE,1-DEE,2-EE)
 */
async function getEquipmentTestingDashboardCounts(params) {
  try {
    const { role_level } = params;

    if (role_level === undefined || role_level === null) {
      return {
        status: false,
        message: "role_level is required",
      };
    }

    // Latest action per activity_no using subquery
    const latestActionSubQuery = Sequelize.literal(`(
      SELECT MAX(etad.id)
      FROM equipment_testing_action_details etad
      WHERE etad.activity_no = equipment_testing_details.activity_no
    )`);

    const results = await equipment_testing_details.findAll({
      include: [
        {
          model: equipment_testing_action_details,
          required: true,
          attributes: ["id", "status", "current_level", "created_at"],
          where: {
            id: latestActionSubQuery,
            current_level: role_level,
          },
        },
      ],
    });

    // Aggregate counts manually
    let total_records = results.length;
    let approved_records = 0;
    let pending_records = 0;
    let rejected_records = 0;

    results.forEach((item) => {
      const etd = item.toJSON();
      const action = etd.equipment_testing_action_details[0];

      if (!action) return;

      if (action.current_level === etd.level_of_approval) approved_records++;
      else if (action.current_level < etd.level_of_approval) pending_records++;

      if (action.status && action.status.toUpperCase().includes("REJECT"))
        rejected_records++;
    });

    return {
      status: true,
      role: LEVEL_MAP[role_level],
      data: {
        total_records,
        approved_records,
        pending_records,
        rejected_records,
      },
    };
  } catch (error) {
    console.error("Dashboard Counts Error:", error);
    return {
      status: false,
      message: "Error fetching dashboard counts",
      error: error.message,
    };
  }
}

// Role Based Approved / Rejected List
// Role Based Approved / Rejected List
async function getRoleBasedApprovedRejectedList(params) {
  try {
    const role_level = params?.role_level;
    const status_filter = (params?.status_filter || "ALL").toUpperCase();

    if (role_level === undefined || role_level === null) {
      throw new Error("role_level is required");
    }

    const sql = `
      SELECT
          etd.*,
          etad.*,
          CASE
              WHEN UPPER(etad.status) LIKE '%REJECT%' THEN 'REJECTED'
              ELSE 'APPROVED'
          END AS approval_status
      FROM equipment_testing_details etd
      JOIN (
          SELECT a.*
          FROM equipment_testing_action_details a
          JOIN (
              SELECT activity_no, MAX(id) AS max_id
              FROM equipment_testing_action_details
              GROUP BY activity_no
          ) b
            ON a.activity_no = b.activity_no
           AND a.id = b.max_id
      ) etad
        ON etad.activity_no = etd.activity_no
      WHERE etad.current_level = :role_level
        AND etad.current_level = etd.level_of_approval
        AND (
              :status_filter = 'ALL'
              OR (
                  :status_filter = 'APPROVED'
                  AND UPPER(etad.status) NOT LIKE '%REJECT%'
              )
              OR (
                  :status_filter = 'REJECTED'
                  AND UPPER(etad.status) LIKE '%REJECT%'
              )
            )
    `;

    const [rows] = await db.mysqlSequelize.query(sql, {
      replacements: {
        role_level: Number(role_level),
        status_filter,
      },
    });

    // ✅ test_data STRING → JSON
    const data = rows.map((row) => {
      let testData = row.test_data;

      if (typeof testData === "string") {
        try {
          testData = JSON.parse(testData);
        } catch (e) {
          testData = null; // safety fallback
        }
      }

      return {
        ...row,
        test_data: testData,
      };
    });

    return {
      status: true,
      role: LEVEL_MAP[role_level],
      count: data.length,
      data,
    };
  } catch (error) {
    console.error("❌ Approved / Rejected Error:", error);
    return {
      status: false,
      message: error.message || "Error fetching data",
    };
  }
}

module.exports = {
  createEquipmentTestingDetails,
  SingleEquipmentTestingDetails,
  ListofEquipmentTestingDetails,
  updateEquipmentTestingDetails,
  getEquipmentTestingDashboardCounts,
  getRoleBasedApprovedRejectedList,
};
