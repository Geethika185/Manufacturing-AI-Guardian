
import { alerts } from "../data/manufacturingData";
import { AlertTriangle, ShieldCheck } from "lucide-react";

function Alerts() {
  return (
    <div className="page-content">
      <h2>Alerts & Recommendations</h2>
      <p>Review machine warnings and recommended actions.</p>

      <div className="alerts-list">
        {alerts.map((alert) => (
          <div className="alert-card" key={alert.id}>
            <AlertTriangle
              color={
                alert.severity === "Critical"
                  ? "#ef4444"
                  : "#f59e0b"
              }
              size={25}
            />

            <div>
              <h3>{alert.machine}</h3>
              <p>{alert.message}</p>
              <strong>{alert.severity}</strong>

              <p>
                Recommended action:{" "}
                {alert.severity === "Critical"
                  ? "Inspect the machine immediately."
                  : "Check machine readings and monitor closely."}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="alert-card">
        <ShieldCheck color="#22c55e" size={25} />
        <div>
          <h3>Preventive Recommendation</h3>
          <p>
            Perform regular machine inspections and
            monitor temperature and vibration levels.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Alerts;
