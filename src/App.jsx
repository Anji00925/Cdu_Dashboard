import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AnimatedIntro from "./components/AnimatedIntro.jsx";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import DepartmentHead from "./pages/DepartmentHead";
import TeachingStaff from "./pages/TeachingStaff";
import NonTeaching from "./pages/NonTeaching";
import Student from "./pages/Student";
import Security from "./pages/Security";
import Receptionist from "./pages/Receptionist";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<AnimatedIntro />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/department-head" element={<DepartmentHead />} />
        <Route path="/teaching-staff" element={<TeachingStaff />} />
        <Route path="/non-teaching" element={<NonTeaching />} />
        <Route path="/student" element={<Student />} />
        <Route path="/security" element={<Security />} />
        <Route path="/receptionist" element={<Receptionist />} />
      </Routes>
    </Router>
  );
}
