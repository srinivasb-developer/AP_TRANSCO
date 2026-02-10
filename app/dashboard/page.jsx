"use client";

import { Container, Row, Col, Button, Form, Table } from "react-bootstrap";
import Link from "next/link";
import Header from "../components/Header";
import SideNav from "../components/Sidenav";
import { FaDownload } from "react-icons/fa";
export default function Dashboard() {
  return (
    <>
      <Header />
      <SideNav />
      <div className="content-page">
        <div className="container">
          <div className="ir-container">
            {/* Search Filters */}
            <div className="row mb-2 px-0">
              <div className="col-xl-3">
                <div className="shadow-lg relative flex flex-col overflow-hidden rounded-lg bg-linear-to-br from-info to-info-darker p-3 rounded-3">
                  <div className="d-flex align-items-center justify-content-between space-x-2">
                    <div>
                      <p className="text-xs uppercase text-sky-100 mb-0">
                        Total Records
                      </p>
                      <p className="h2 fw-bold text-white mb-0">31,556</p>
                    </div>
                    <img src="../images/icons/total_records.png" alt="icon" width={50} />
                  </div>
                </div>
              </div>
               <div className="col-xl-3">
                <div className="shadow-lg relative flex flex-col overflow-hidden rounded-lg bg-linear-to-br from-pink-500 to-rose-500 p-3 rounded-3">
                  <div className="d-flex align-items-center justify-content-between space-x-2">
                    <div>
                      <p className="text-xs uppercase text-sky-100 mb-0">
                        Approved Records
                      </p>
                      <p className="h2 fw-bold text-white mb-0">31,556</p>
                    </div>
                    <img src="../images/icons/approved_records.png" alt="icon" width={50} />
                  </div>
                </div>
              </div>
              <div className="col-xl-3">
                <div className="shadow-lg  relative flex flex-col overflow-hidden rounded-lg bg-linear-to-br from-amber-400 to-orange-600 p-3 rounded-3">
                  <div className="d-flex align-items-center justify-content-between space-x-2">
                    <div>
                      <p className="text-xs uppercase text-sky-100 mb-0">
                       Pending Records
                      </p>
                      <p className="h2 fw-bold text-white mb-0">31,556</p>
                    </div>
                    <img src="../images/icons/pending_records.png" alt="icon" width={50} />
                  </div>
                </div>
              </div>
              <div className="col-xl-3">
                <div className="shadow-lg  relative flex flex-col overflow-hidden rounded-lg bg-linear-to-br from-pink-500 to-info-warning p-3 rounded-3">
                  <div className="d-flex align-items-center justify-content-between space-x-2">
                    <div>
                      <p className="text-xs uppercase text-sky-100 mb-0">
                        Reject Records
                      </p>
                      <p className="h2 fw-bold text-white mb-0">31,556</p>
                    </div>
                    <img src="../images/icons/rejected_records.png" alt="icon" width={50} />
                  </div>
                </div>
              </div>

            </div>

            {/* Table */}
            <div className="row mt-3 p-2">
              <div className="card card-body shadow">
                <div className="table-responsive">
                  <Table bordered className="text-center mb-0">
                    <thead className="table-primary">
                      <tr>
                        <th>S.No</th>
                        <th></th>
                        <th></th>
                        <th></th>
                        <th></th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
