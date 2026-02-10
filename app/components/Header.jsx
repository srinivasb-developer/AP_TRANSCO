"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const Header = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = sessionStorage.getItem("loggedInUser");
    if (user) {
      const parsedUser = JSON.parse(user);
      setUsername(parsedUser.username);
    }
  }, []);

  return (
    <header className="app-topbar shadow">
      <div className="container-fluid d-flex align-items-center justify-content-between">
        {/* LEFT */}
        <div className="d-flex align-items-center gap-2">
          <Link href="/">
            <img src="../images/aptransco_logo.jpg" width={45} alt="logo" />
          </Link>
        </div>

        {/* CENTER */}
        <div className="text-center">
          <h4>AP Transco Inspection Dashboard</h4>
        </div>

        {/* RIGHT */}
        <div className="d-flex align-items-center gap-2">
          <p className="mb-0 fw-semibold">{username ? username : "Guest"}</p>

          <img
            src="../images/user_icon.jpg"
            width={32}
            height={32}
            className="rounded-circle"
            alt="user"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
