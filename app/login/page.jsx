"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Row, Col, Form } from "react-bootstrap";
import { FaSignInAlt, FaUser, FaLock } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const users = [
    { role: "AEE", username: "AEE", password: "123456" },
    { role: "DEE", username: "DEE", password: "123456" },
    { role: "EE", username: "EE", password: "123456" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) => u.username === username && u.password === password,
    );

    if (user) {
      sessionStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          username: user.username,
          role: user.role,
        }),
      );
      router.push("/inspection");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <Row className="w-100 justify-content-center">
        <Col md={4}>
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              {/* Header */}
              <div className="text-center mb-4">
                <img
                  src="/images/aptransco_logo.jpg"
                  alt="APTRANSCO Logo"
                  width={90}
                  className="mb-2"
                />
                <h5 className="fw-bold mt-2">APTRANSCO Inspection Portal</h5>
                <p className="text-muted mb-0">Please login to continue</p>
              </div>

              {/* Error */}
              {error && (
                <div className="alert alert-danger text-center py-2">
                  {error}
                </div>
              )}

              {/* Form */}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <label className="form-label fw-semibold">Username</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <FaUser />
                    </span>
                    <Form.Control
                      type="text"
                      placeholder="Enter username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <label className="form-label fw-semibold">Password</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <FaLock />
                    </span>
                    <Form.Control
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </Form.Group>

                <button
                  type="submit"
                  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2"
                >
                  <FaSignInAlt />
                  Login
                </button>
              </Form>

              {/* Footer */}
              <div className="text-center mt-3">
                <small className="text-muted">
                  © {new Date().getFullYear()} APTRANSCO. All rights reserved.
                </small>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}
