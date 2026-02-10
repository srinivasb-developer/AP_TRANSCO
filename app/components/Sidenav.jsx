"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaHome, FaSignOutAlt } from "react-icons/fa";

export default function SideNav() {
  const [username, setUsername] = useState("");
  const router = useRouter();

  useEffect(() => {
    const user = sessionStorage.getItem("loggedInUser");
    if (user) {
      const parsedUser = JSON.parse(user);
      setUsername(parsedUser.username);
    }
  }, []);

  const handleLogout = () => {
    // 🔥 Clear session storage
    sessionStorage.removeItem("loggedInUser");
    // OR: sessionStorage.clear();

    // 🔁 Redirect to login page
    router.push("/login");
  };

  return (
    <div className="sidenav-menu shadow">
      <div className="scrollbar" data-simplebar>
        {/* USER INFO */}
        <div className="sidenav-user text-nowrap border border-dashed rounded-3">
          <Link
            href="#!"
            className="sidenav-user-name d-flex align-items-center"
          >
            <img
              src="../images/user_icon.jpg"
              width={36}
              className="rounded-circle me-2"
              alt="user"
            />
            <span>
              <h5 className="my-0 fw-semibold">{username || "Guest"}</h5>
            </span>
          </Link>
        </div>

        {/* MENU */}
        <ul className="side-nav">
          <li className="side-nav-item active">
            <Link href="/inspection" className="side-nav-link">
              <span className="menu-icon">
                <FaHome className="text-dark" />
              </span>
              <span className="menu-text">Dashboard</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* LOGOUT */}
      <div className="menu-collapse-box d-xl-block">
        <button
          className="button-collapse-toggle text-danger fw-bold"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-1" /> Logout
        </button>
      </div>
    </div>
  );
}
