// import { Link } from "react-router-dom";
// import "./Navbar.css";

// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="logo">🎓 CDU Dashboard</div>
//       <div className="nav-links">
//         <Link to="/admin">Admin</Link>
//         <Link to="/department-head">Department Head</Link>
//         <Link to="/teaching-staff">Teaching</Link>
//         <Link to="/non-teaching">Non-Teaching</Link>
//         <Link to="/student">Student</Link>
//         <Link to="/security">Security</Link>
//         <Link to="/receptionist">Receptionist</Link>
//       </div>
//     </nav>
//   );
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate(); // <- hook to navigate

  const goHome = () => {
    navigate("/"); // navigate to home page
    setIsOpen(false); // close menu if open (mobile)
  };

  return (
    <nav className="navbar">
      {/* Logo acts as Home button */}
      <div className="logo" onClick={goHome} style={{ cursor: "pointer" }}>
        🎓 CDU Dashboard
      </div>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="/admin">Admin</Link>
        <Link to="/department-head">Department Head</Link>
        <Link to="/teaching-staff">Teaching</Link>
        <Link to="/non-teaching">Non-Teaching</Link>
        <Link to="/student">Student</Link>
        <Link to="/security">Security</Link>
        <Link to="/receptionist">Receptionist</Link>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
