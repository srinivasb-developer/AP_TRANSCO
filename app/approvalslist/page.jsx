"use client";

import { Container, Row, Col, Button, Form, Table } from "react-bootstrap";
import Link from "next/link";
import Header from "../components/Header";
import SideNav from "../components/Sidenav";
import {FaDownload } from "react-icons/fa";
export default function OilTestingLab() {
  return (
    <>
      <Header />
      <SideNav />
      <div className="content-page">
        <div className="container">
          <div className="ir-container p-3">
            {/* Search Filters */}
            <div className="row mb-2">
              <div>
                <div className="row">
                  <div className="col-md-4 d-flex align-items-center gap-1">
                    <label className="fw-bold mb-1">Search:</label>
                    <Form.Control
                      type="text"
                      className="form-control"
                      placeholder="Search with..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="row mt-2 p-2">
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
