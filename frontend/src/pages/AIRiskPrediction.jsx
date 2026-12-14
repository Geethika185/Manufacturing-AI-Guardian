
import { machines } from "../data/manufacturingData";
import { Brain, AlertTriangle, CheckCircle } from "lucide-react";

function AIRiskPrediction() {
  return (
    <div className="page-content">
      <h2>AI Risk Prediction</h2>
      <p>View estimated production disruption risks.</p>

      <div className="risk-grid">
        {machines.map((machine) => {
          const risk =
            machine.temperature > 90 || machine.vibration > 8
              ? "High"
              : machine.temperature > 80 || machine.vibration > 5
              ? "Medium"
              : "Low";

          return (
            <div className="risk-card" key={machine.id}>
              <Brain size={25} />

              <h3>{machine.name}</h3>

              <p>Estimated Risk: <strong>{risk}</strong></p>

              {risk === "High" ? (
                <AlertTriangle color="#ef4444" />
              ) : (
                <CheckCircle color="#22c55e" />
              )}

              <p>
                {risk === "High"
                  ? "Immediate inspection recommended."
                  : risk === "Medium"
                  ? "Monitor machine condition."
                  : "Machine condition appears normal."}
              </p>
            </div>
          );
        })}
      </div>

      <p className="demo-note">
        Demo risk calculation using sample machine readings.
        This is not a trained AI model.
      </p>
    </div>
  );
}

export default AIRiskPrediction;
