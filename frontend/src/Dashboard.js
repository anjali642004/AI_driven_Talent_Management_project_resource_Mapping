import { Link } from "react-router-dom";

// Inside Navbar div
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

  <Link to="/" style={navLinkStyle}>
    <FontAwesomeIcon icon={faChartLine} />
    <span>Optimization Results</span>
  </Link>
</div>

// Optional styling
const navLinkStyle = { display: "flex", alignItems: "center", gap: "5px", color: "#fff", textDecoration: "none", cursor: "pointer" };
