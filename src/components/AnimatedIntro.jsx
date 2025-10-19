


import { useEffect, useState } from "react";
import "../styles/animation.css";
import { FaUsersCog, FaChalkboardTeacher, FaUserShield, FaConciergeBell } from "react-icons/fa";

const roles = [
  { icon: <FaUsersCog size={50} color="#1E3A8A"/>, name: "Administration" },
  { icon: <FaChalkboardTeacher size={50} color="#16A34A"/>, name: "Teaching Staff" },
  { icon: <FaUserShield size={50} color="#EF4444"/>, name: "Security" },
  { icon: <FaConciergeBell size={50} color="#FBBF24"/>, name: "Reception" },
];

export default function AnimatedIntro() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < roles.length) {
      const timer = setTimeout(() => setVisibleCount(visibleCount + 1), 700);
      return () => clearTimeout(timer);
    }
  }, [visibleCount]);

  return (
    <div className="intro-container">
      <h1 className="intro-title"> Campus Multi-Role Dashboard</h1>
      <p className="intro-subtitle">
        Streamlined interface for all administrative and staff operations.
      </p>

      <div className="highlight-grid">
        {roles.slice(0, visibleCount).map((r, i) => (
          <div key={i} className="highlight-card fade-in">
            <div className="icon">{r.icon}</div>
            <h3>{r.name}</h3>
          </div>
        ))}
      </div>

      <p className="cta-text">Use the navbar above to access each role dashboard.</p>
    </div>
  );
}
