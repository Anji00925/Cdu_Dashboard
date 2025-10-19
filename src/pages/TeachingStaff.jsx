import Card from "../components/Card.jsx";

export default function TeachingStaff() {
  return (
    <div className="dashboard">
      <h2>👩‍🏫 Teaching Staff Dashboard</h2>
      <div className="grid">
        <Card title="Upload Assignments" />
        <Card title="Mark Attendance" />
        <Card title="View Student Progress" />
        <Card title="Post Announcements" />
      </div>
    </div>
  );
}
