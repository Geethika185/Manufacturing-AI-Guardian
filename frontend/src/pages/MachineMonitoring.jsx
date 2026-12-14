
import { machines } from "../data/manufacturingData";
import { Activity, Thermometer, Gauge } from "lucide-react";

function MachineMonitoring() {
  return (
    <div className="page-content">
      <h2>Machine Monitoring</h2>
      <p>Monitor machine health and operating conditions.</p>

      <div className="machine-grid">
        {machines.map((machine) => (
          <div className="machine-card" key={machine.id}>
            <h3>{machine.name}</h3>

            <p>
              Status:{" "}
              <strong className={machine.status.toLowerCase()}>
                {machine.status}
              </strong>
            </p>

            <div className="machine-metric">
              <Thermometer size={18} />
              <span>Temperature: {machine.temperature}°C</span>
            </div>

            <div className="machine-metric">
              <Activity size={18} />
              <span>Vibration: {machine.vibration} mm/s</span>
            </div>

            <div className="machine-metric">
              <Gauge size={18} />
              <span>Efficiency: {machine.efficiency}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MachineMonitoring;
