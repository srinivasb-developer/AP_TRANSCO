const { executeQuery } = require('../config/hana.db');
const { sapClient, connectSAP } = require("../config/sap.rfc");

// Get equipment details by Sub Station ID
async function getSubStationEquipmentDetails(params) {
  try {
    const {
      subStationId,
      searchType, // substation | bay | equipment
      keyword, // search text (min 3 chars)
    } = params;

    //SEARCH MODE
    if (searchType && keyword && keyword.length >= 3) {
      let query = "";
      let values = [];

      // Sub-Station Description dropdown
      if (searchType === "substation") {
        query = `
          SELECT DISTINCT
              f.TPLMA   AS SUB_STATION_ID,
              ssx.PLTXT AS SS_DESCRIPTION
          FROM SAPABAP1.IFLOT f
          LEFT JOIN SAPABAP1.IFLOTX ssx
                ON ssx.TPLNR = f.TPLMA
               AND ssx.SPRAS = 'E'
          WHERE ssx.PLTXT LIKE ?
        `;
        values = [`%${keyword}%`];
      }

      // Bay Description dropdown
      if (searchType === "bay") {
        query = `
          SELECT DISTINCT
              f.TPLNR   AS BAY_ID,
              bx.PLTXT  AS BAY_DESCRIPTION
          FROM SAPABAP1.IFLOT f
          LEFT JOIN SAPABAP1.IFLOTX bx
                ON bx.TPLNR = f.TPLNR
               AND bx.SPRAS = 'E'
          WHERE f.TPLMA = ?
            AND bx.PLTXT LIKE ?
        `;
        values = [subStationId, `%${keyword}%`];
      }

      // Equipment Description dropdown
      if (searchType === "equipment") {
        query = `
          SELECT DISTINCT
              ez.EQUNR   AS EQUIPMENT_NO,
              eqt.EQKTX  AS EQUIPMENT_DESCRIPTION
          FROM SAPABAP1.IFLOT f
          JOIN SAPABAP1.ILOA i ON f.TPLNR = i.TPLNR
          JOIN SAPABAP1.EQUZ ez ON i.ILOAN = ez.ILOAN
          JOIN SAPABAP1.EQUI eq ON eq.EQUNR = ez.EQUNR
          LEFT JOIN SAPABAP1.EQKT eqt
                ON eqt.EQUNR = eq.EQUNR
               AND eqt.SPRAS = 'E'
          WHERE f.TPLMA = ?
            AND eqt.EQKTX LIKE ?
        `;
        values = [subStationId, `%${keyword}%`];
      }

      const results = await executeQuery(query, values);

      return { status: true, data: results };
    }

    // NORMAL MODE 
    
    const query = `
      SELECT DISTINCT
          f.TPLMA              AS SUB_STATION_ID,
          ssx.PLTXT            AS SS_DESCRIPTION,
          f.TPLNR              AS BAY_ID,
          bx.PLTXT             AS BAY_DESCRIPTION,
          ez.EQUNR             AS EQUIPMENT_NO,
          eqt.EQKTX            AS EQUIPMENT_DESCRIPTION
      FROM SAPABAP1.IFLOT f
      LEFT JOIN SAPABAP1.IFLOTX ssx
            ON ssx.TPLNR = f.TPLMA
            AND ssx.SPRAS = 'E'
      LEFT JOIN SAPABAP1.IFLOTX bx
            ON bx.TPLNR = f.TPLNR
            AND bx.SPRAS = 'E'
      JOIN SAPABAP1.ILOA i ON f.TPLNR = i.TPLNR
      JOIN SAPABAP1.EQUZ ez ON i.ILOAN = ez.ILOAN
      JOIN SAPABAP1.EQUI eq ON eq.EQUNR = ez.EQUNR
      LEFT JOIN SAPABAP1.EQKT eqt
            ON eqt.EQUNR = eq.EQUNR
            AND eqt.SPRAS = 'E'
      WHERE f.TPLMA LIKE ?
    `;

    const results = await executeQuery(query, [`${subStationId}%`]);

    return { status: true, data: results };
  } catch (error) {
    return {
      status: false,
      message: "Error fetching sub-station equipment details",
      error: error.message,
    };
  }
}

// Get single equipment details by Sub Station ID and Equipment No
async function subStationSingleEquipmentDetails(payload) {
  try {
    const {
      SubStationId,
      SS_DESCRIPTION,
      BAY_DESCRIPTION,
      EQUIPMENT_DESCRIPTION,
      EQUIPMENT_NO,
    } = payload;

    const query = `
      SELECT DISTINCT
          /* ================= SUB STATION ================= */
          f.TPLNR               AS SUB_STATION_NAME,
          f.TPLMA               AS SUB_STATION_ID,
          ssx.PLTXT             AS SS_DESCRIPTION,

          /* ================= BAY ================= */
          f.TPLNR               AS BAY_ID,
          bx.PLTXT              AS BAY_DESCRIPTION,

          /* ================= EQUIPMENT ================= */
          ez.EQUNR              AS EQUIPMENT_NO,
          eqt.EQKTX             AS EQUIPMENT_DESCRIPTION,
          eq.EQART              AS TYPE_OF_EQUIPMENT,
          eq.HERST              AS MAKE,
          eq.TYPBZ              AS MODEL,
          eq.SERGE              AS MANUFACTURER_SERIAL_NO,
          eq.SERNR              AS SERIAL_NUMBER,
          eq.BAUJJ              AS YOM,
          eq.INBDT              AS DOC,

          /* ================= PLANT & STORAGE ================= */
          i.SWERK               AS PLANT,
          t001w.NAME1           AS PLANT_DESCRIPTION,
          eq.LAGER              AS STORAGE_LOC_ID,
          t001l.LGOBE           AS SLOC_DESCRIPTION,

          /* ================= COST CENTER & PLANNER ================= */
          i.KOSTL               AS COST_CENTER,
          csks.NAME1            AS CC_DESCRIPTION,
          ez.INGRP              AS PLANNER_GROUP,
          t024i.INNAM           AS PG_DESCRIPTION,

          /* ================= MATERIAL ================= */
          eq.MATNR              AS MATERIAL_NO,
          makt.MAKTX            AS MATERIAL_DESCRIPTION,
          mase.LSERNR           AS LAST_SERIAL_NUMBER,

          /* ================= GEO LOCATION ================= */
          eq.ZZLATITUDE         AS LATITUDE,
          eq.ZZLONGITUDE        AS LONGITUDE

      FROM SAPABAP1.IFLOT f

      LEFT JOIN SAPABAP1.IFLOTX ssx
             ON ssx.TPLNR = f.TPLMA
            AND ssx.SPRAS = 'E'

      LEFT JOIN SAPABAP1.IFLOTX bx
             ON bx.TPLNR = f.TPLNR
            AND bx.SPRAS = 'E'

      INNER JOIN SAPABAP1.ILOA i
              ON i.TPLNR = f.TPLNR

      INNER JOIN SAPABAP1.EQUZ ez
              ON ez.ILOAN = i.ILOAN

      INNER JOIN SAPABAP1.EQUI eq
              ON eq.EQUNR = ez.EQUNR

      LEFT JOIN SAPABAP1.EQKT eqt
             ON eqt.EQUNR = eq.EQUNR
            AND eqt.SPRAS = 'E'

      LEFT JOIN SAPABAP1.T001W t001w
             ON t001w.WERKS = i.SWERK

      LEFT JOIN SAPABAP1.T001L t001l
             ON t001l.WERKS = eq.WERK
            AND t001l.LGORT = eq.LAGER

      LEFT JOIN SAPABAP1.CSKS csks
             ON csks.KOSTL = i.KOSTL

      LEFT JOIN SAPABAP1.T024I t024i
             ON t024i.INGRP = ez.INGRP
            AND t024i.IWERK = ez.IWERK

      LEFT JOIN SAPABAP1.MAKT makt
             ON makt.MATNR = eq.MATNR
            AND makt.SPRAS = 'E'

      LEFT JOIN SAPABAP1.MASE mase
             ON mase.MATNR = eq.MATNR

      WHERE
          f.TPLMA   = ?
      AND ssx.PLTXT = ?
      AND bx.PLTXT  = ?
      AND ez.EQUNR  = ?
      AND eqt.EQKTX = ?
    `;

    const params = [
      SubStationId,
      SS_DESCRIPTION,
      BAY_DESCRIPTION,
      EQUIPMENT_NO,
      EQUIPMENT_DESCRIPTION,
    ];

    const results = await executeQuery(query, params);

    return {
      status: true,
      data: results,
    };
  } catch (error) {
    return {
      status: false,
      message: "Error fetching single equipment details",
      error: error.message,
    };
  }
}

function formatSAPDate(dateStr) {
  if (!dateStr) return null;

  const [dd, mm, yyyy] = dateStr.split("-");
  return `${yyyy}${mm}${dd}`;
}


// Create New Equipment in SAP
async function CreateNewEquipmentDetails(payload) {
  await connectSAP();

  // Date convert DD-MM-YYYY → YYYYMMDD
  let docDate = "";
  if (payload.doc) {
    const [dd, mm, yyyy] = payload.doc.split("-");
    docDate = `${yyyy}${mm}${dd}`;
  }

  const result = await sapClient.call("BAPI_EQUI_CREATE", {
    DATA_GENERAL: {
      DESCRIPT: payload.equipmentDescription,
      EQUICATGRY: payload.typeOfEquipment,
      MANUFACTURER: payload.make,
      MODEL: payload.model,
      CONSTYEAR: payload.yom,
      MANUFACSERIALNO: payload.manufacturerSerialNo,
      SERIALNO: payload.serialNumber,
      STARTUPDATE: docDate,
    },

    DATA_LOCATION: {
      FUNCTLOCATION: payload.bayId,
      PLANT: payload.plant,
      STGE_LOC: payload.storageLocId,
      COSTCENTER: payload.costCenter,
    },

    DATA_ORGANIZATION: {
      PLANGROUP: payload.plannerGroup,
    },

    DATA_SPECIFIC: {
      MATERIAL: payload.materialNo,
    },
  });

  // Commit Work
  await sapClient.call("BAPI_TRANSACTION_COMMIT", {
    WAIT: "X",
  });

  return result;
}

module.exports = {
  getSubStationEquipmentDetails,
  subStationSingleEquipmentDetails,
  CreateNewEquipmentDetails,
};
