import Card from "../components/Card.jsx";

export default function Student() {
  return (
    <div className="dashboard">
      <h2>🎓 Student Dashboard</h2>
      <div className="grid">
        <Card title="View Attendance" />
        <Card title="Check Grades" />
        <Card title="Upcoming Events" />
        <Card title="Course Materials" />
      </div>
    </div>
  );
}
