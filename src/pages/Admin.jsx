import Card from "../components/Card.jsx";

export default function Admin() {
  return (
    <div className="dashboard">
      <h2>🧭 Administration Dashboard</h2>
      <div className="grid">
        <Card title="Manage Departments" />
        <Card title="Manage Staff Accounts" />
        <Card title="Post Announcements" />
        <Card title="View System Reports" />
      </div>
    </div>
  );
}
