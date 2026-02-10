"use client";
import { useEffect, useState } from "react";
import { Form, Table } from "react-bootstrap";
import Link from "next/link";
import Header from "../components/Header";
import SideNav from "../components/Sidenav";
import { FaDownload } from "react-icons/fa";
import config from "../../lib/config";

/* ================= HELPERS ================= */
function getCleanUrl(url) {
  try {
    const u = new URL(url);
    return u.origin + u.pathname.replace(/\/+/g, "/");
  } catch {
    return url;
  }
}

function getActionStatus(actions = []) {
  if (!actions.length) return "NA";
  return actions[0].action_status || "NA";
}

/* ================= COMPONENT ================= */
export default function OilTestingLab() {
  const [loading, setLoading] = useState(false);

  // filters
  const [activityNo, setActivityNo] = useState("");
  const [activityType, setActivityType] = useState("");
  const [activityPeriod, setActivityPeriod] = useState("");
  const [testStatus, setTestStatus] = useState("");

  // data
  const [originalData, setOriginalData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${config.BASE_URI}/all-equipment-testing-details`,
      );
      const json = await res.json();
      const result = json.status === "success" ? json.data : [];
      setOriginalData(result);
      setFilteredData(result);
    } catch (err) {
      console.error(err);
      setOriginalData([]);
      setFilteredData([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTER LOGIC ================= */
  useEffect(() => {
    let temp = [...originalData];

    if (activityNo) {
      temp = temp.filter((item) =>
        item.activity_no?.toLowerCase().includes(activityNo.toLowerCase()),
      );
    }

    if (activityType) {
      temp = temp.filter((item) => item.activity_type === activityType);
    }

    if (activityPeriod) {
      temp = temp.filter((item) => item.activity_period === activityPeriod);
    }

    if (testStatus) {
      temp = temp.filter((item) =>
        getActionStatus(item.actions)?.toUpperCase().includes(testStatus),
      );
    }

    setFilteredData(temp);
    setCurrentPage(1);
  }, [activityNo, activityType, activityPeriod, testStatus, originalData]);

  /* ================= PAGINATION ================= */
  const indexOfLast = currentPage * recordsPerPage;
  const indexOfFirst = indexOfLast - recordsPerPage;
  const currentRecords = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  /* ================= UI ================= */
  return (
    <>
      <Header />
      <SideNav />
      <div className="content-page">
        <div className="container">
          <div className="ir-container p-3">
            {/* ===== FILTERS ===== */}
            <div className="card card-body shadow mb-3">
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="fw-bold">Activity NO</label>
                  <Form.Control
                    value={activityNo}
                    onChange={(e) => setActivityNo(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <label className="fw-bold">Type of Activity</label>
                  <Form.Select
                    value={activityType}
                    onChange={(e) => setActivityType(e.target.value)}
                  >
                    <option value="">Select</option>
                    <option>Routine Maintenance</option>
                    <option>Factory Acceptance</option>
                    <option>Site Acceptance</option>
                    <option>Special Maintenance</option>
                    <option>Breakdown Maintenance</option>
                    <option>Emergency Inspections</option>
                  </Form.Select>
                </div>

                <div className="col-md-3">
                  <label className="fw-bold">Period</label>
                  <Form.Select
                    value={activityPeriod}
                    onChange={(e) => setActivityPeriod(e.target.value)}
                  >
                    <option value="">Select</option>
                    <option>WEEKLY</option>
                    <option>MONTHLY</option>
                    <option>QUATERLY</option>
                    <option>HALF YEARLY</option>
                    <option>YEARLY</option>
                  </Form.Select>
                </div>

                <div className="col-md-3">
                  <label className="fw-bold">Test Status</label>
                  <Form.Select
                    value={testStatus}
                    onChange={(e) => setTestStatus(e.target.value)}
                  >
                    <option value="">Select</option>
                    <option value="SUBMIT">SUBMIT</option>
                    <option value="REJECT">REJECT</option>
                  </Form.Select>
                </div>
              </div>
            </div>

            {/* ===== TABLE ===== */}
            <div className="card card-body shadow">
              <Table bordered className="text-center">
                <thead className="table-primary">
                  <tr>
                    <th>S.No</th>
                    <th>Activity NO</th>
                    <th>Type of Activity</th>
                    <th>Type of Test</th>
                    <th>Period</th>
                    <th>Status</th>
                    <th>Report</th>
                  </tr>
                </thead>
                <tbody>
                  {loading && (
                    <tr>
                      <td colSpan="7">Loading...</td>
                    </tr>
                  )}

                  {!loading && currentRecords.length === 0 && (
                    <tr>
                      <td colSpan="7">No Records Found</td>
                    </tr>
                  )}

                  {!loading &&
                    currentRecords.map((item, index) => (
                      <tr key={item.testing_id}>
                        <td>{indexOfFirst + index + 1}</td>
                        <td>
                          <Link
                            href={`/inspectiontestform?activity_no=${item.activity_no}`}
                            className="text-secondary"
                          >
                            {item.activity_no}
                          </Link>
                        </td>
                        <td>{item.activity_type}</td>
                        <td>{item.equipment_testing_name}</td>
                        <td>{item.activity_period}</td>
                        <td>{getActionStatus(item.actions)}</td>
                        <td>
                          {item.test_report_file_path ? (
                            <Link
                              href={getCleanUrl(item.test_report_file_path)}
                              target="_blank"
                              className="btn btn-success btn-sm"
                            >
                              <FaDownload /> Download
                            </Link>
                          ) : (
                            "NA"
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </Table>

              {/* ===== PAGINATION ===== */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-3">
                  <ul className="pagination">
                    <li
                      className={`page-item ${currentPage === 1 && "disabled"}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage - 1)}
                      >
                        Prev
                      </button>
                    </li>

                    {[...Array(totalPages)].map((_, i) => (
                      <li
                        key={i}
                        className={`page-item ${
                          currentPage === i + 1 ? "active" : ""
                        }`}
                      >
                        <button
                          className="page-link"
                          onClick={() => setCurrentPage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      </li>
                    ))}

                    <li
                      className={`page-item ${
                        currentPage === totalPages && "disabled"
                      }`}
                    >
                      <button
                        className="page-link"
                        onClick={() => setCurrentPage(currentPage + 1)}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
