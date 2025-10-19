import Card from "../components/Card.jsx";

export default function DepartmentHead() {
  return (
    <div className="dashboard">
      <h2>🏫 Department Head Dashboard</h2>
      <div className="grid">
        <Card title="Monitor Teaching Staff" />
        <Card title="Schedule Department Meetings" />
        <Card title="View Academic Reports" />
        <Card title="Approve Requests" />
      </div>
    </div>
  );
}
