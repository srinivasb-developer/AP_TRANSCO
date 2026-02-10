const { executeQuery } = require("../config/hana.db");

async function getSubStationDetails() {
  try {
    const query = `
      SELECT DISTINCT
          f.TPLMA   AS SUB_STATION_ID,
          ssx.PLTXT AS SS_DESCRIPTION
      FROM SAPABAP1.IFLOT f
      LEFT JOIN SAPABAP1.IFLOTX ssx
             ON ssx.TPLNR = f.TPLMA
            AND ssx.SPRAS = 'E'
      WHERE f.TPLMA LIKE 'SS%'
      ORDER BY f.TPLMA
    `;

    const results = await executeQuery(query);

    return {
      status: true,
      data: results,
    };
  } catch (error) {
    return {
      status: false,
      message: "Error fetching substation details",
      error: error.message,
    };
  }
}

module.exports = {
  getSubStationDetails,
};
