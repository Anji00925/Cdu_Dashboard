import Card from "../components/Card";

export default function NonTeaching() {
  return (
    <div className="dashboard">
      <h2>🧰 Non-Teaching Staff Dashboard</h2>
      <div className="grid">
        <Card title="Inventory Management" />
        <Card title="Update Maintenance Records" />
        <Card title="Support Tickets" />
      </div>
    </div>
  );
}
