import Card from "../components/Card";

export default function Receptionist() {
  return (
    <div className="dashboard">
      <h2>💼 Receptionist Dashboard</h2>
      <div className="grid">
        <Card title="Visitor Management" />
        <Card title="Staff Directory" />
        <Card title="Appointment Scheduling" />
      </div>
    </div>
  );
}
