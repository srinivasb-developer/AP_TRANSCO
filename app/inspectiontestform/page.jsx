"use client";
import { useEffect, useState } from "react";
import { Row, Col, Button, Form, Table } from "react-bootstrap";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "../components/Header";
import SideNav from "../components/Sidenav";
import config from "../../lib/config";

export default function IRTestForm() {
  const searchParams = useSearchParams();
  const activityNo = searchParams.get("activity_no");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const roleLevelMap = {
    AEE: 0,
    DEE: 1,
    EE: 2,
  };

  const loggedInUser =
    typeof window !== "undefined"
      ? JSON.parse(sessionStorage.getItem("loggedInUser"))
      : null;

  const username = loggedInUser?.username;
  const role = loggedInUser?.role;
  const currentLevel = roleLevelMap[role];

  useEffect(() => {
    if (activityNo) fetchDetails();
  }, [activityNo]);
  const fetchDetails = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${config.BASE_URI}/single-equipment-testing-details/${activityNo}`,
      );
      const json = await res.json();
      if (json.status === "success") {
        setData(json.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (actionType) => {
    try {
      const action = actionType === "APPROVE" ? "SUBMIT" : "REJECT";

      const status = `${role}_${action}`;

      const payload = {
        activity_no: activityNo,
        status: status,
        created_by: username,
        current_level: currentLevel,
      };

      const res = await fetch(
        `${config.BASE_URI}/create-equipment-testing-action-details`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      const json = await res.json();

      if (json.status) {
        alert(`Successfully ${status}`);
      } else {
        alert("Action failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const testName = data?.equipment_testing_name;
  const testKit = data?.test_data?.test_kit_details;
  const tests = testKit?.tests || [];

  return (
    <>
      <Header />
      <SideNav />

      <div className="content-page">
        <div className="container">
          <h4 className="mb-3">
            {testName ? testName.toUpperCase() : "TEST FORM"}
          </h4>
          {loading && <p>Loading...</p>}
          {!loading && data && (
            <>
              {/* Activity Info */}
              <div className="card card-body shadow mb-3">
                <Row className="align-items-center mb-2">
                  <Col md={6} className="d-flex align-items-center">
                    <Form.Label className="mb-0 me-2 fw-semibold">
                      Activity No:
                    </Form.Label>
                    <Form.Control
                      value={data.activity_no}
                      readOnly
                      className="bg-light"
                    />
                  </Col>
                  <Col md={6} className="d-flex align-items-center">
                    <Form.Label className="mb-0 me-2 fw-semibold">
                      Status:
                    </Form.Label>
                    <Form.Control
                      value={data.test_status}
                      readOnly
                      className="bg-light text-uppercase"
                    />
                  </Col>
                </Row>
              </div>

              {/* Equipment Details */}
              <div className="card card-body shadow mb-3">
                <Row>
                  <Col md={3}>
                    <Form.Label>Equipment NO :</Form.Label>
                    <Form.Control
                      value={data.test_data.equipment_no}
                      readOnly
                    />
                  </Col>
                  <Col md={3}>
                    <Form.Label>Equipment Description :</Form.Label>
                    <Form.Control
                      value={data.test_data.equipment_description}
                      readOnly
                    />
                  </Col>
                  <Col md={3}>
                    <Form.Label>Type of Equipment :</Form.Label>
                    <Form.Control
                      value={data.test_data.type_of_equipment}
                      readOnly
                    />
                  </Col>
                  <Col md={3}>
                    <Form.Label>D.O.C</Form.Label>
                    <Form.Control
                      type="date"
                      value={data.test_data.doc}
                      readOnly
                    />
                  </Col>
                  <Col md={3} className="mt-3">
                    <Form.Label>MAKE :</Form.Label>
                    <Form.Control value={data.test_data.make} readOnly />
                  </Col>
                  <Col md={3} className="mt-3">
                    <Form.Label>Modal :</Form.Label>
                    <Form.Control value={data.test_data.model} readOnly />
                  </Col>
                  <Col md={3} className="mt-3">
                    <Form.Label>Manufacturer serial No :</Form.Label>
                    <Form.Control
                      value={data.test_data.manufacturer_serial_no}
                      readOnly
                    />
                  </Col>
                  <Col md={3} className="mt-3">
                    <Form.Label>Y.O.M :</Form.Label>
                    <Form.Control
                      value={data.test_data.year_of_manufacture}
                      readOnly
                    />
                  </Col>
                </Row>
              </div>

              {/* Activity Details */}
              <div className="card card-body shadow mb-3">
                <Row>
                  <Col md={3}>
                    <Form.Label>Type of Activity :</Form.Label>
                    <Form.Control value={data.activity_type} readOnly />
                  </Col>
                  <Col md={3}>
                    <Form.Label>Period :</Form.Label>
                    <Form.Control value={data.activity_period} readOnly />
                  </Col>
                  <Col md={3}>
                    <Form.Label>Due Date :</Form.Label>
                    <Form.Control
                      type="date"
                      value={data.test_data.due_date}
                      readOnly
                    />
                  </Col>
                  <Col md={3}>
                    <Form.Label>Date of Testing :</Form.Label>
                    <Form.Control
                      type="date"
                      value={data.test_data.date_of_testing}
                      readOnly
                    />{" "}
                  </Col>
                </Row>
              </div>

              {/* Test Kit */}
              <div className="card card-body shadow mb-3">
                <h4>Test Kit Details :</h4>
                {testKit ? (
                  <Row>
                    {/* ===== COMMON FIELDS (ALL FORMS) ===== */}
                    <Col md={3}>MAKE :</Col>
                    <Col md={3} className="fw-bold">
                      {testKit.make}
                    </Col>

                    <Col md={3}>NAME OF THE KIT :</Col>
                    <Col md={3} className="fw-bold">
                      {testKit.name_of_the_kit}
                    </Col>

                    <Col md={3} className="mt-3">
                      MODEL :
                    </Col>
                    <Col md={3} className="fw-bold mt-3">
                      {testKit.model}
                    </Col>

                    <Col md={3} className="mt-3">
                      Y.O.M :
                    </Col>
                    <Col md={3} className="fw-bold mt-3">
                      {testKit.year_of_manufacture}
                    </Col>

                    <Col md={3} className="mt-3">
                      KIT SERIAL NO :
                    </Col>
                    <Col md={3} className="fw-bold mt-3">
                      {testKit.kit_serial_no}
                    </Col>

                    <Col md={3} className="mt-3">
                      TEMPERATURE (°C) :
                    </Col>
                    <Col md={3} className="fw-bold mt-3">
                      {testKit.temperature_oc}
                    </Col>

                    {/* ===== FORM 1 – 5 ===== */}
                    {[
                      "INSULATION RESISTANCE (IR) TEST",
                      "TAN DELTA (BUSHINGS) TEST",
                      "TAN DELTA (WINDING) TEST",
                      "TURNS RATIO TEST - TEST FORM",
                      "WINDING RESISTANCE TEST",
                    ].includes(testName) && (
                      <>
                        <Col md={3} className="mt-3">
                          APPLIED VOLTAGE (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit.applied_voltage_v}
                        </Col>

                        <Col md={3} className="mt-3">
                          CURRENT (mA) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit.current_ma}
                        </Col>
                      </>
                    )}

                    {/* ===== FORM 6 ===== */}
                    {testName === "SHORT CIRCUITED TEST (LV SHORTED)" && (
                      <>
                        <Col md={3} className="mt-3">
                          VRN (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit["VRN (V)"]}
                        </Col>

                        <Col md={3} className="mt-3">
                          VYN (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit["VYN (V)"]}
                        </Col>

                        <Col md={3} className="mt-3">
                          VBN (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit["VBN (V)"]}
                        </Col>
                      </>
                    )}

                    {/* ===== FORM 7 ===== */}
                    {testName === "OPEN CIRCUITED TEST (LV OPENED)" && (
                      <>
                        <Col md={3} className="mt-3">
                          VRY (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit.v_ry}
                        </Col>

                        <Col md={3} className="mt-3">
                          VYB (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit.v_yb}
                        </Col>

                        <Col md={3} className="mt-3">
                          VBR (V) :
                        </Col>
                        <Col md={3} className="fw-bold mt-3">
                          {testKit.v_br}
                        </Col>
                      </>
                    )}
                  </Row>
                ) : (
                  <p>No Test Kit Details Available</p>
                )}
              </div>

              {/* ===== DYNAMIC RESULT TABLE ===== */}
              <RenderTestTable testName={testName} tests={tests} />

              <div className="text-center mt-3">
                <Link href="/inspection" className="btn btn-secondary me-2">
                  BACK
                </Link>

                <Button
                  variant="danger"
                  className="me-2"
                  onClick={() => handleAction("REJECT")}
                >
                  REJECT
                </Button>

                <Button
                  variant="success"
                  onClick={() => handleAction("APPROVE")}
                >
                  APPROVE
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

/* ================= TABLE SWITCH ================= */

function RenderTestTable({ testName, tests }) {
  if (!tests.length) {
    return <p className="text-center">No Test Data</p>;
  }

  switch (testName) {
    case "INSULATION RESISTANCE (IR) TEST":
      return <IRTable tests={tests} />;

    case "TAN DELTA (BUSHINGS) TEST":
      return <TanDeltaBushingsTable tests={tests} />;

    case "TAN DELTA (WINDING) TEST":
      return <TanDeltaWindingTable tests={tests} />;

    case "TURNS RATIO TEST - TEST FORM":
      return <TurnsRatioTable tests={tests} />;

    case "WINDING RESISTANCE TEST":
      return <WindingResistanceTable tests={tests} />;

    case "SHORT CIRCUITED TEST (LV SHORTED)":
      return <ShortCircuitTable tests={tests} />;

    case "OPEN CIRCUITED TEST (LV OPENED)":
      return <OpenCircuitTable tests={tests} />;

    case "MAGNETIC BALANCE TEST - TEST FORM":
      return <MagneticBalanceTable tests={tests} />;

    default:
      return <p>Unsupported Test Form</p>;
  }
}

/* ================= FORM–1 ================= */

function IRTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary">
        <tr>
          <th>Sl.NO</th>
          <th>TEST PARAMETER</th>
          <th>VALUE</th>
          <th>REMARK</th>
        </tr>
      </thead>
      <tbody>
        {tests.map((t, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{t.parameter}</td>
            <td>{t.value}</td>
            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM–2 ================= */

function TanDeltaBushingsTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary">
        <tr>
          <th>Sl.NO</th>
          <th>TEST PARAMETER</th>
          <th>MAKE of Bushing</th>
          <th>Serial Number</th>
          <th>Y.O.M</th>
          <th>Testing MODE UST/GST</th>
          <th>Capacitance (pF)</th>
          <th>Tan D %</th>
          <th>REMARKS</th>
        </tr>
      </thead>
      <tbody>
        {tests.map((t) => (
          <tr key={t.sl_no}>
            <td>{t.sl_no}</td>
            <td>{t.test_parameter}</td>
            <td>{t.bushing_make}</td>
            <td>{t.serial_number}</td>
            <td>{t.year_of_manufacture}</td>
            <td>{t.testing_mode}</td>
            <td>{t.capacitance_pf}</td>
            <td>{t.tan_delta_percent}</td>
            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM–3 ================= */

function TanDeltaWindingTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary">
        <tr>
          <th>Sl.NO</th>
          <th>TEST PARAMETER</th>
          <th>Testing MODE UST/GST</th>
          <th>Capacitance (pF)</th>
          <th>Tan D %</th>
          <th>REMARKS</th>
        </tr>
      </thead>
      <tbody>
        {tests.map((t) => (
          <tr key={t.sl_no}>
            <td>{t.sl_no}</td>
            <td>{t.test_parameter}</td>
            <td>{t.testing_mode}</td>
            <td>{t.capacitance_pf}</td>
            <td>{t.tan_delta_percent}</td>
            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM–4 ================= */

function TurnsRatioTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary text-center align-middle">
        <tr>
          <th rowSpan={2}>Sl.No</th>
          <th rowSpan={2}>TAP NO</th>
          <th rowSpan={2}>RATIO SPECIFIED</th>

          <th colSpan={3}>RATIO MEASURED</th>
          <th colSpan={3}>% DEVIATION</th>

          <th rowSpan={2}>REMARKS</th>
        </tr>
        <tr>
          <th>R/r</th>
          <th>Y/y</th>
          <th>B/b</th>

          <th>R-Ph</th>
          <th>Y-Ph</th>
          <th>B-Ph</th>
        </tr>
      </thead>

      <tbody>
        {tests.map((t) => (
          <tr key={t.sl_no} className="text-center">
            <td>{t.sl_no}</td>
            <td>{t.tap_no}</td>
            <td>{t.ratio_specified}</td>

            <td>{t.ratio_measured?.r_r}</td>
            <td>{t.ratio_measured?.y_y}</td>
            <td>{t.ratio_measured?.b_b}</td>

            <td>{t.deviation_percent?.r_ph}</td>
            <td>{t.deviation_percent?.y_ph}</td>
            <td>{t.deviation_percent?.b_ph}</td>

            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM 5 ================= */

function WindingResistanceTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary">
        <tr>
          <th>Sl.NO</th>
          <th>TAP NO</th>
          <th>R-Phase (mΩ)</th>
          <th>Y-Phase (mΩ)</th>
          <th>B-Phase (mΩ)</th>
          <th>REMARKS</th>
        </tr>
      </thead>
      <tbody>
        {tests.map((t) => (
          <tr key={t.sl_no}>
            <td>{t.sl_no}</td>
            <td>{t.tap_no}</td>
            <td>{t.resistance_mohm.r_phase}</td>
            <td>{t.resistance_mohm.y_phase}</td>
            <td>{t.resistance_mohm.b_phase}</td>
            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM 6 ================= */
function ShortCircuitTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary text-center align-middle">
        <tr>
          <th rowSpan={2}>Sl.No</th>
          <th rowSpan={2}>TAP NO</th>
          <th colSpan={3}>HV SIDE CURRENTS</th>
          <th colSpan={3}>LV SIDE CURRENTS</th>
          <th rowSpan={2}>REMARKS</th>
        </tr>

        <tr>
          <th>
            I<sub>R-HV</sub> (A)
          </th>
          <th>
            I<sub>Y-HV</sub> (A)
          </th>
          <th>
            I<sub>B-HV</sub> (A)
          </th>

          <th>
            I<sub>N-HV</sub> (A)
          </th>
          <th>
            I<sub>R-LV</sub> (A)
          </th>
          <th>
            I<sub>Y-LV</sub> (A)
          </th>
        </tr>
      </thead>

      <tbody className="text-center">
        {tests.map((t) => (
          <tr key={t.sl_no}>
            <td>{t.sl_no}</td>
            <td>{t.tap_no}</td>

            <td>{t.hv_side_currents_a?.ir_hv}</td>
            <td>{t.hv_side_currents_a?.iy_hv}</td>
            <td>{t.hv_side_currents_a?.ib_hv}</td>

            <td>{t.lv_side_currents_a?.in_hv}</td>
            <td>{t.lv_side_currents_a?.ir_lv}</td>
            <td>{t.lv_side_currents_a?.iy_lv}</td>

            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM 7 ================= */
function OpenCircuitTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary text-center align-middle">
        <tr>
          <th rowSpan={2}>Sl.No</th>
          <th rowSpan={2}>TAP NO</th>
          <th colSpan={3}>HV SIDE CURRENTS</th>
          <th rowSpan={2}>REMARKS</th>
        </tr>

        <tr>
          <th>
            I<sub>R-HV</sub>
            <br />
            (mA)
          </th>
          <th>
            I<sub>Y-HV</sub>
            <br />
            (mA)
          </th>
          <th>
            I<sub>B-HV</sub>
            <br />
            (mA)
          </th>
        </tr>
      </thead>

      <tbody className="text-center">
        {tests.map((t) => (
          <tr key={t.sl_no}>
            <td>{t.sl_no}</td>
            <td>{t.tap_no}</td>

            <td>{t.hv_side_currents_ma?.ir_hv}</td>
            <td>{t.hv_side_currents_ma?.iy_hv}</td>
            <td>{t.hv_side_currents_ma?.ib_hv}</td>

            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

/* ================= FORM 8 ================= */
function MagneticBalanceTable({ tests }) {
  return (
    <Table bordered>
      <thead className="table-primary text-center align-middle">
        {/* ===== ROW 1 : MAIN HEADINGS ===== */}
        <tr>
          <th rowSpan={2}>Sl.No</th>
          <th rowSpan={2}>TAP NO</th>

          <th colSpan={3}>INPUT VOLTAGES</th>
          <th colSpan={3}>HV SIDE VOLTAGES</th>
          <th colSpan={3}>LV SIDE VOLTAGES</th>
          <th colSpan={3}>HV SIDE CURRENTS</th>

          <th rowSpan={2}>REMARKS</th>
        </tr>

        {/* ===== ROW 2 : SUB HEADINGS + UNITS ===== */}
        <tr>
          <th>
            V<sub>RN</sub>
            <br />
            (V)
          </th>
          <th>
            V<sub>YN</sub>
            <br />
            (V)
          </th>
          <th>
            V<sub>BN</sub>
            <br />
            (V)
          </th>

          <th>
            V<sub>RN</sub>
            <br />
            (V)
          </th>
          <th>
            V<sub>YN</sub>
            <br />
            (V)
          </th>
          <th>
            V<sub>BN</sub>
            <br />
            (V)
          </th>

          <th>
            V<sub>RN</sub>
            <br />
            (V)
          </th>
          <th>
            V<sub>YN</sub>
            <br />
            (V)
          </th>
          <th>
            V<sub>BN</sub>
            <br />
            (V)
          </th>

          <th>
            I<sub>R-HV</sub>
            <br />
            (mA)
          </th>
          <th>
            I<sub>Y-HV</sub>
            <br />
            (mA)
          </th>
          <th>
            I<sub>B-HV</sub>
            <br />
            (mA)
          </th>
        </tr>
      </thead>

      <tbody className="text-center">
        {tests.map((t) => (
          <tr key={t.sl_no}>
            <td>{t.sl_no}</td>
            <td>{t.tap_no}</td>

            <td>{t.input_voltages_v?.vrn}</td>
            <td>{t.input_voltages_v?.vyn}</td>
            <td>{t.input_voltages_v?.vbn}</td>

            <td>{t.hv_side_voltages_v?.vrn}</td>
            <td>{t.hv_side_voltages_v?.vyn}</td>
            <td>{t.hv_side_voltages_v?.vbn}</td>

            <td>{t.lv_side_voltages_v?.vrn}</td>
            <td>{t.lv_side_voltages_v?.vyn}</td>
            <td>{t.lv_side_voltages_v?.vbn}</td>

            <td>{t.hv_side_currents_ma?.ir_hv}</td>
            <td>{t.hv_side_currents_ma?.iy_hv}</td>
            <td>{t.hv_side_currents_ma?.ib_hv}</td>

            <td>{t.remark}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
