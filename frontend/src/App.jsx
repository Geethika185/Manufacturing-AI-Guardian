
import { useState } from "react";
import {
  LayoutDashboard,
  Factory,
  Activity,
  BrainCircuit,
  Bell,
  Settings,
  Search,
  Menu,
  AlertTriangle,
  CheckCircle,
  Gauge,
  Thermometer,
  Zap
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import "./App.css";

// DEMO PRODUCTION DATA
const productionData = [
  { name: "Mon", target: 100, actual: 85 },
  { name: "Tue", target: 100, actual: 92 },
  { name: "Wed", target: 100, actual: 78 },
  { name: "Thu", target: 100, actual: 95 },
  { name: "Fri", target: 100, actual: 88 },
  { name: "Sat", target: 100, actual: 96 }
];

// DEMO MACHINE DATA
const machineData = [
  { name: "Machine A", risk: 87, status: "Critical", temp: 85 },
  { name: "Machine B", risk: 35, status: "Normal", temp: 65 },
  { name: "Machine C", risk: 72, status: "Warning", temp: 78 },
  { name: "Machine D", risk: 20, status: "Normal", temp: 55 }
];

function App() {
  const [page, setPage] = useState("Dashboard");
  const [selectedMachine, setSelectedMachine] = useState("Machine A");
  const [machineSearch, setMachineSearch] = useState("");

  const [temperature, setTemperature] = useState(70);
  const [vibration, setVibration] = useState(5);
  const [material, setMaterial] = useState(80);
  const [defects, setDefects] = useState(5);

  const [risk, setRisk] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Production Monitoring", icon: Factory },
    { name: "Machine Monitoring", icon: Activity },
    { name: "AI Risk Prediction", icon: BrainCircuit },
    { name: "Alerts & Recommendations", icon: Bell }
  ];

  // MACHINE SEARCH
  const filteredMachines = machineData.filter((machine) =>
    machine.name.toLowerCase().includes(machineSearch.toLowerCase())
  );

  const currentMachine =
    filteredMachines.find((machine) => machine.name === selectedMachine) ||
    filteredMachines[0];

  // DEMO RISK CALCULATION
  const predictRisk = () => {
    const score =
      Math.max(0, temperature - 60) * 0.4 +
      vibration * 3 +
      (100 - material) * 0.3 +
      defects * 0.8;

    setRisk(Math.min(100, Math.round(score)));
  };

  // DASHBOARD PAGE
  const renderDashboard = () => (
    <>
      <div className="page-heading">
        <div>
          <h1>Manufacturing Overview</h1>
          <p>Monitor factory performance and production health.</p>
        </div>

        <span className="live-status">
          <span className="live-dot"></span> Demo System
        </span>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon blue"><Factory /></span>
          <p>Production Output</p>
          <h2>82%</h2>
          <small className="positive">↑ 5% from last week</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon green"><Activity /></span>
          <p>Active Machines</p>
          <h2>18/20</h2>
          <small>2 machines inactive</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon red"><AlertTriangle /></span>
          <p>High Risk Lines</p>
          <h2>3</h2>
          <small className="negative">Needs attention</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon purple"><CheckCircle /></span>
          <p>Quality Rate</p>
          <h2>94.5%</h2>
          <small className="positive">Good performance</small>
        </div>
      </div>

      <div className="charts-grid">
        <div className="panel">
          <h3>Production Performance</h3>
          <p>Daily target vs actual production</p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={productionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#26354b" />
              <XAxis dataKey="name" stroke="#91a0b5" />
              <YAxis stroke="#91a0b5" />
              <Tooltip />
              <Bar dataKey="target" fill="#40516c" radius={[4, 4, 0, 0]} />
              <Bar dataKey="actual" fill="#3988e8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <h3>Machine Risk Overview</h3>
          <p>Current disruption risk percentages</p>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={machineData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#26354b" />
              <XAxis type="number" domain={[0, 100]} stroke="#91a0b5" />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#91a0b5"
                width={85}
              />
              <Tooltip />
              <Bar dataKey="risk" fill="#e58a42" radius={[0, 5, 5, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="panel">
        <h3>Machine Status</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Machine</th>
                <th>Temperature</th>
                <th>Risk Score</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {machineData.map((machine) => (
                <tr key={machine.name}>
                  <td>{machine.name}</td>
                  <td>{machine.temp} °C</td>
                  <td>{machine.risk}%</td>
                  <td>
                    <span className={`status ${machine.status.toLowerCase()}`}>
                      {machine.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  // PRODUCTION MONITORING PAGE
  const renderProduction = () => (
    <>
      <div className="page-heading">
        <div>
          <h1>Production Monitoring</h1>
          <p>Track production targets and actual output.</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Average Production</p>
          <h2>89%</h2>
        </div>

        <div className="stat-card">
          <p>Best Production</p>
          <h2>96%</h2>
        </div>
      </div>

      <div className="panel">
        <h3>Target vs Actual Production</h3>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={productionData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#26354b" />
            <XAxis dataKey="name" stroke="#91a0b5" />
            <YAxis stroke="#91a0b5" />
            <Tooltip />
            <Bar dataKey="target" fill="#40516c" />
            <Bar dataKey="actual" fill="#3988e8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="panel">
        <h3>Production Records</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Target (%)</th>
                <th>Actual (%)</th>
              </tr>
            </thead>

            <tbody>
              {productionData.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.target}</td>
                  <td>{item.actual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  // MACHINE MONITORING PAGE
  const renderMachines = () => (
    <>
      <div className="page-heading">
        <div>
          <h1>Machine Monitoring</h1>
          <p>Monitor machine health and operating conditions.</p>
        </div>
      </div>

      <div className="panel">
        <h3>Select Machine</h3>

        <input
          type="text"
          placeholder="Search machine..."
          value={machineSearch}
          onChange={(e) => setMachineSearch(e.target.value)}
        />

        {filteredMachines.length > 0 ? (
          <>
            <select
              value={currentMachine?.name || ""}
              onChange={(e) => setSelectedMachine(e.target.value)}
            >
              {filteredMachines.map((machine) => (
                <option key={machine.name} value={machine.name}>
                  {machine.name}
                </option>
              ))}
            </select>

            {currentMachine && (
              <div className="machine-details">
                <div>
                  <Thermometer />
                  <p>Temperature</p>
                  <h2>{currentMachine.temp} °C</h2>
                </div>

                <div>
                  <Gauge />
                  <p>Risk Score</p>
                  <h2>{currentMachine.risk}%</h2>
                </div>

                <div>
                  <Zap />
                  <p>Status</p>
                  <h2>{currentMachine.status}</h2>
                </div>
              </div>
            )}
          </>
        ) : (
          <p>No matching machines found.</p>
        )}
      </div>
    </>
  );

  // AI RISK PREDICTION PAGE
  const renderPrediction = () => (
    <>
      <div className="page-heading">
        <div>
          <h1>AI Risk Prediction</h1>
          <p>Enter machine conditions to estimate disruption risk.</p>
        </div>
      </div>

      <div className="panel prediction-panel">
        <h3>Machine Parameters</h3>

        <label>Temperature: {temperature} °C</label>
        <input
          type="range"
          min="20"
          max="120"
          value={temperature}
          onChange={(e) => {
            setTemperature(Number(e.target.value));
            setRisk(null);
          }}
        />

        <label>Vibration: {vibration}</label>
        <input
          type="range"
          min="0"
          max="15"
          step="0.1"
          value={vibration}
          onChange={(e) => {
            setVibration(Number(e.target.value));
            setRisk(null);
          }}
        />

        <label>Raw Material Availability: {material}%</label>
        <input
          type="range"
          min="0"
          max="100"
          value={material}
          onChange={(e) => {
            setMaterial(Number(e.target.value));
            setRisk(null);
          }}
        />

        <label>Defect Rate: {defects}%</label>
        <input
          type="range"
          min="0"
          max="50"
          value={defects}
          onChange={(e) => {
            setDefects(Number(e.target.value));
            setRisk(null);
          }}
        />

        <button className="primary-button" onClick={predictRisk}>
          <BrainCircuit size={18} />
          Predict Disruption Risk
        </button>

        {risk !== null && (
          <div className="prediction-result">
            <h3>Estimated Risk: {risk}%</h3>

            <div className="risk-track">
              <div
                className="risk-fill"
                style={{ width: `${risk}%` }}
              ></div>
            </div>

            <p className={
              risk >= 70
                ? "negative"
                : risk >= 40
                ? "warning-text"
                : "positive"
            }>
              {risk >= 70
                ? "HIGH RISK – Immediate inspection required"
                : risk >= 40
                ? "MEDIUM RISK – Monitor machine conditions"
                : "LOW RISK – Machine operating normally"}
            </p>

            <small>
              Demo calculation only. This is not a trained AI model.
            </small>
          </div>
        )}
      </div>
    </>
  );

  // ALERTS PAGE
  const renderAlerts = () => (
    <>
      <div className="page-heading">
        <div>
          <h1>Alerts & Recommendations</h1>
          <p>Identify potential problems and preventive actions.</p>
        </div>
      </div>

      <div className="alert-card critical">
        <AlertTriangle />
        <div>
          <h3>High Risk – Machine A</h3>
          <p>Abnormal temperature detected. Inspect immediately.</p>
        </div>
      </div>

      <div className="alert-card warning">
        <AlertTriangle />
        <div>
          <h3>Medium Risk – Machine C</h3>
          <p>Increasing vibration. Schedule maintenance.</p>
        </div>
      </div>

      <div className="alert-card normal">
        <CheckCircle />
        <div>
          <h3>Normal – Machine D</h3>
          <p>Machine is operating normally.</p>
        </div>
      </div>

      <div className="panel">
        <h3>Preventive Recommendations</h3>

        <ul className="recommendations">
          <li>Inspect machines with abnormal temperature.</li>
          <li>Monitor vibration levels regularly.</li>
          <li>Check raw material availability.</li>
          <li>Schedule preventive maintenance.</li>
          <li>Monitor product defect rates.</li>
        </ul>
      </div>
    </>
  );

  const pageContent = {
    "Dashboard": renderDashboard,
    "Production Monitoring": renderProduction,
    "Machine Monitoring": renderMachines,
    "AI Risk Prediction": renderPrediction,
    "Alerts & Recommendations": renderAlerts
  };

  // MAIN APPLICATION
  return (
    <div className="app-layout">

      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Factory />
          </div>

          <div>
            <h2>AI Guardian</h2>
            <span>PredictIQ Solutions</span>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => {
                setPage(item.name);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}

        <div className="sidebar-footer">
          <Settings size={17} />
          <span>Manufacturing AI Guardian</span>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu />
          </button>

          <div className="search-box">
            <Search size={17} />
            <span>Manufacturing Dashboard</span>
          </div>

          <div className="topbar-right">
            <Bell size={20} />
            <span className="user-avatar">MG</span>
          </div>
        </header>

        <section className="content-area">
          {pageContent[page]()}

          <footer>
            © 2026 Manufacturing AI Guardian | PredictIQ Solutions
          </footer>
        </section>

      </main>
    </div>
  );
}

export default App;
