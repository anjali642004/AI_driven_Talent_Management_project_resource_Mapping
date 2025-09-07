import React from "react";
import { Link, Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTachometerAlt,
  faUpload,
  faRobot,
  faChartLine,
  faDatabase,
  faDesktop,
  faUsers,
  faProjectDiagram,
  faTasks,
  faBolt,
  faQuestionCircle,
} from "@fortawesome/free-solid-svg-icons";

const MainLayout = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 20px",
          backgroundColor: "#1e40af",
          color: "#fff",
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: "20px" }}>TalentMap AI</div>

        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={navLinkStyle}>
            <FontAwesomeIcon icon={faTachometerAlt} />
            <span>Dashboard</span>
          </Link>

          <Link to="/upload" style={navLinkStyle}>
            <FontAwesomeIcon icon={faUpload} />
            <span>Upload Data</span>
          </Link>

          <Link to="/aiquery" style={navLinkStyle}>
            <FontAwesomeIcon icon={faRobot} />
            <span>AI Query</span>
          </Link>
        </div>
      </nav>

      {/* Main content with sidebar */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* Left Sidebar */}
        <div
          style={{
            width: "250px",
            backgroundColor: "#2f2f2f",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            padding: "20px",
          }}
        >
          <SidebarItem icon={faDatabase} text="Data Management" />
          <SidebarItem icon={faDesktop} text="System Status" />
          <SidebarItem icon={faUsers} text="Employees Loaded" />
          <SidebarItem icon={faProjectDiagram} text="Projects Loaded" />
          <SidebarItem icon={faTasks} text="Active Allocations" />
          <SidebarItem icon={faBolt} text="Quick Actions" />
          <SidebarItem icon={faQuestionCircle} text="Help" />
        </div>

        {/* Dynamic Content */}
        <div style={{ flex: 1, padding: "40px" }}>
          <Outlet /> {/* Renders the page for the current route */}
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, text }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "10px 0",
      cursor: "pointer",
      fontSize: "16px",
    }}
  >
    <FontAwesomeIcon icon={icon} />
    <span>{text}</span>
  </div>
);

const navLinkStyle = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
  color: "#fff",
  textDecoration: "none",
  cursor: "pointer",
};

export default MainLayout;
