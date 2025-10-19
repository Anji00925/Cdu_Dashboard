import Card from "../components/Card.jsx";

export default function Security() {
  return (
    <div className="dashboard">
      <h2>🛡️ Security Staff Dashboard</h2>
      <div className="grid">
        <Card title="Visitor Logs" />
        <Card title="Gate Entry Records" />
        <Card title="Emergency Alerts" />
      </div>
    </div>
  );
}
