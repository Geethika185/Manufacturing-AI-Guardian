
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { productionData } from "../data/manufacturingData";

function ProductionMonitoring() {
  return (
    <div className="page-content">
      <h2>Production Monitoring</h2>
      <p>Track production output throughout the day.</p>

      <div className="production-card">
        <h3>Hourly Production Output</h3>

        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={productionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="output"
              stroke="#38bdf8"
              strokeWidth={3}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="production-summary">
        <div>
          <h3>920</h3>
          <p>Total Units (Sample)</p>
        </div>

        <div>
          <h3>180</h3>
          <p>Peak Hourly Output</p>
        </div>
      </div>
    </div>
  );
}

export default ProductionMonitoring;
