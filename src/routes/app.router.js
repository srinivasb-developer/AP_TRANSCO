const express = require('express');
const router = express.Router();
const {getSubStationDetailsHandler} = require('../controllers/substation.controller');
const {
  getSubStationEquipmentDetailsHandler,
  subStationSingleEquipmentDetailsHandler,
  createEquipmentHanaHandler,
} = require("../controllers/equipment.controller");
const {
  createEquipmentTestingDetailsHandler,
  ListofEquipmentTestingDetailsHandler,
  updateEquipmentTestingDetailsHandler,
  SingleEquipmentTestingDetailsHandler,
  getEquipmentTestingDashboardCountsHandler,
  getRoleBasedApprovedRejectedListHandler,
} = require("../controllers/equipmentTesting.controller");
const { createEquipmentTestingActionDetailsHandler, getEquipmentTestingActionDetailsHandler} = require("../controllers/equipmentTestingActionDetails.controller");
const {  generateEquipmentQRCodeHandler} = require("../controllers/qrcodegenerating.controller");

/**
 * @swagger
 * /sub-station-details:
 *   get:
 *     summary: Get all Sub Station IDs
 *     tags: [SubStation]
 *     responses:
 *       200:
 *         description: Sub Station list fetched successfully
 */
router.get(
  '/sub-station-details',
  getSubStationDetailsHandler
);


/**
 * @swagger
 * /sub-station-equipment-details:
 *   get:
 *     summary: Get Equipment Details by Sub Station ID
 *     tags: [SubStation]
 *     parameters:
 *       - in: query
 *         name: subStationId
 *         required: true
 *         schema:
 *           type: string
 *           example: SS-220KV-GNDL
 *     responses:
 *       200:
 *         description: Equipment details fetched successfully
 *       400:
 *         description: subStationId is missing
 *       404:
 *         description: No equipment found
 */
router.get(
  '/sub-station-equipment-details',
  getSubStationEquipmentDetailsHandler
);

/**
 * @swagger
 * /sub-station-single-equipment-details:
 *   post:
 *     summary: Get Single Equipment Details by Sub Station & Equipment No
 *     tags: [SubStation]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               SubStationId:
 *                 type: string
 *                 example: SS-132KV-ADNI
 *               SS_DESCRIPTION:
 *                 type: string
 *                 example: ADONI-132/33KV-SUBSTATION
 *               BAY_DESCRIPTION:
 *                 type: string
 *                 example: FB-33KV-ADONI-I.T.C-01
 *               EQUIPMENT_DESCRIPTION:
 *                 type: string
 *                 example: 33KV VCB
 *               EQUIPMENT_NO:
 *                 type: string
 *                 example: 000000000010023756
 *     responses:
 *       200:
 *         description: Single equipment details fetched successfully
 *       400:
 *         description: Missing parameters
 *       404:
 *         description: No equipment found
 */
router.post(
  '/sub-station-single-equipment-details',
  subStationSingleEquipmentDetailsHandler
);


/**
 * @swagger
 * /generate-equipment-qr:
 *   post:
 *     summary: Generate QR Code for SubStation Equipment
 *     tags: [QR Code]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subStationId
 *               - equipmentNo
 *             properties:
 *               subStationId:
 *                 type: string
 *                 example: SS-132KV-ADNI
 *               equipmentNo:
 *                 type: string
 *                 example: 000000000010023651
 *     responses:
 *       200:
 *         description: QR Code generated successfully
 *       400:
 *         description: Invalid input
 */
router.post(
  "/generate-equipment-qr",
  generateEquipmentQRCodeHandler
);


/**
 * @swagger
 * /create-equipment-testing-details:
 *   post:
 *     summary: Create Equipment Testing Details
 *     tags: [Equipment Testing]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - equipment_testing_name
 *               - activity_type
 *               - test_data
 *             properties:
 *               equipment_testing_name:
 *                 type: string
 *                 example: Transformer IR Test
 *               activity_type:
 *                 type: string
 *                 example: Factory Acceptance
 *               activity_period:
 *                 type: string
 *                 example: YEARLY
 *               test_status:
 *                 type: string
 *                 example: CREATE
 *               created_by:
 *                 type: string
 *                 example: ENGINEER_01
 *               level_of_approval:
 *                 type: integer
 *                 example: 1
 *               test_data:
 *                 type: object
 *     responses:
 *       200:
 *         description: Equipment testing details saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EquipmentTestingSuccessResponse'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post(
  '/create-equipment-testing-details',
  createEquipmentTestingDetailsHandler
);


/**
 * @swagger
 * /update-equipment-testing-details/{activity_no}:
 *   put:
 *     summary: Update Equipment Testing Details by Activity No
 *     tags: [Equipment Testing]
 *     parameters:
 *       - in: path
 *         name: activity_no
 *         required: true
 *         schema:
 *           type: string
 *           example: AVTY001
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               equipment_testing_name:
 *                 type: string
 *                 example: INSULATION RESISTANCE (IR) TEST-updated
 *               activity_type:
 *                 type: string
 *                 example: Factory Acceptance
 *               activity_period:
 *                 type: string
 *                 example: YEARLY
 *               test_status:
 *                 type: string
 *                 example: CREATE
 *               level_of_approval:
 *                 type: integer
 *                 example: 1
 *               test_data:
 *                 type: object
 *     responses:
 *       200:
 *         description: Equipment testing details updated successfully
 *       404:
 *         description: Activity not found
 *       400:
 *         description: Validation error
 */
router.put(
  "/update-equipment-testing-details/:activity_no",
  updateEquipmentTestingDetailsHandler
);


/**
 * @swagger
 * /all-equipment-testing-details:
 *   get:
 *     summary: Get all equipment testing details
 *     tags: [equipment testing details]
 *     parameters:
 *       - in: query
 *         name: activity_no
 *         schema:
 *           type: string
 *       - in: query
 *         name: activity_type
 *         schema:
 *           type: string
 *       - in: query
 *         name: activity_period
 *         schema:
 *           type: string
 *       - in: query
 *         name: test_status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Equipment testing list fetched successfully
 */
router.get(
  "/all-equipment-testing-details",
  ListofEquipmentTestingDetailsHandler
);

/**
 * @swagger
 * /create-equipment-testing-action-details:
 *   post:
 *     summary: Create Equipment Testing Action Details
 *     tags: [Equipment Testing Action]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - activity_no
 *               - status
 *               - created_by
 *               - current_level
 *             properties:
 *               activity_no:
 *                 type: string
 *                 example: AVTY001
 *               status:
 *                 type: string
 *                 example: CREATED
 *               created_by:
 *                 type: string
 *                 example: ENGINEER_01
 *               current_level:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       200:
 *         description: Action details created successfully
 */
router.post(
  "/create-equipment-testing-action-details",
  createEquipmentTestingActionDetailsHandler
);

/**
 * @swagger
 * /equipment-testing-action-details:
 *   get:
 *     summary: Get Action Details by Activity No
 *     tags: [Equipment Testing Action]
 *     parameters:
 *       - in: query
 *         name: activity_no
 *         required: true
 *         schema:
 *           type: string
 *           example: AVTY001
 *     responses:
 *       200:
 *         description: Action details fetched successfully
 *       404:
 *         description: No records found
 */
router.get(
  "/equipment-testing-action-details",
  getEquipmentTestingActionDetailsHandler
);


router.post(
  "/generate-equipment-qr",
  generateEquipmentQRCodeHandler
);

/**
 * @swagger
 * /single-equipment-testing-details/{activity_no}:
 *   get:
 *     summary: Get Single Equipment Testing Details by Activity No
 *     tags: [Equipment Testing]
 *     parameters:
 *       - in: path
 *         name: activity_no
 *         required: true
 *         schema:
 *           type: string
 *           example: AVTY001
 *     responses:
 *       200:
 *         description: Single equipment testing details fetched successfully
 *       400:
 *         description: activity_no is missing
 *       404:
 *         description: Record not found
 */
router.get(
  "/single-equipment-testing-details/:activity_no",
  SingleEquipmentTestingDetailsHandler
);


/**
 * @swagger
 * /create-equipment:
 *   post:
 *     summary: Create Equipment in SAP
 *     tags: [Equipment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - equipmentDescription
 *               - typeOfEquipment
 *               - bayId
 *               - plant
 *             properties:
 *               equipmentDescription:
 *                 type: string
 *                 example: Transformer 100MVA
 *               typeOfEquipment:
 *                 type: string
 *                 example: TR
 *               make:
 *                 type: string
 *                 example: ABB
 *               model:
 *                 type: string
 *                 example: TX100
 *               doc:
 *                 type: string
 *                 example: 04-02-2026
 *               bayId:
 *                 type: string
 *                 example: SS-132KV-ADNI-BAY1
 *               plant:
 *                 type: string
 *                 example: 1001
 *               manufacturerSerialNo:
 *                 type: string
 *                 example: ABB12345
 *               yom:
 *                 type: string
 *                 example: 2024
 *               storageLocId:
 *                 type: string
 *                 example: SL01
 *               costCenter:
 *                 type: string
 *                 example: CC100
 *               plannerGroup:
 *                 type: string
 *                 example: PG01
 *               materialNo:
 *                 type: string
 *                 example: MAT10001
 *               serialNumber:
 *                 type: string
 *                 example: SR10001
 *     responses:
 *       200:
 *         description: Equipment created successfully
 *       400:
 *         description: Validation Error
 */
router.post(
  "/create-equipment",
  createEquipmentHanaHandler
);


/**
 * @swagger
 * /equipment-testing-dashboard-counts:
 *   get:
 *     summary: Get Equipment Testing Dashboard Counts (Role Based)
 *     tags: [Equipment Testing Dashboard]
 *     parameters:
 *       - in: query
 *         name: role_level
 *         required: true
 *         schema:
 *           type: integer
 *           example: 0
 *           description: 0-AEE, 1-DEE, 2-EE
 *     responses:
 *       200:
 *         description: Dashboard counts fetched successfully
 *       400:
 *         description: Validation error
 */
router.get(
  "/equipment-testing-dashboard-counts",
  getEquipmentTestingDashboardCountsHandler
);

/**
 * @swagger
 * /equipment-testing-approved-rejected:
 *   post:
 *     summary: Get Role & Status Based Approved / Rejected Equipment Testing List
 *     tags: [Equipment Testing Dashboard]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role_level
 *             properties:
 *               role_level:
 *                 type: integer
 *                 example: 1
 *               status:
 *                 type: string
 *                 example: APPROVED
 *                 description: APPROVED | REJECTED | ALL
 *     responses:
 *       200:
 *         description: Approved / Rejected list fetched successfully
 */
router.post(
  "/equipment-testing-approved-rejected",
  getRoleBasedApprovedRejectedListHandler
);


module.exports = router;
