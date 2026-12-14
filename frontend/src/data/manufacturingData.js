
export const machines = [
  {
    id: 1,
    name: "CNC Machine 01",
    status: "Running",
    temperature: 72,
    vibration: 3.2,
    efficiency: 94,
  },
  {
    id: 2,
    name: "Robotic Arm 02",
    status: "Warning",
    temperature: 86,
    vibration: 6.8,
    efficiency: 78,
  },
  {
    id: 3,
    name: "Assembly Line 03",
    status: "Running",
    temperature: 68,
    vibration: 2.5,
    efficiency: 97,
  },
  {
    id: 4,
    name: "Hydraulic Press 04",
    status: "Critical",
    temperature: 95,
    vibration: 9.1,
    efficiency: 61,
  },
];

export const productionData = [
  { time: "08:00", output: 120 },
  { time: "09:00", output: 145 },
  { time: "10:00", output: 138 },
  { time: "11:00", output: 165 },
  { time: "12:00", output: 180 },
  { time: "13:00", output: 172 },
];

export const alerts = [
  {
    id: 1,
    machine: "Hydraulic Press 04",
    message: "High temperature detected",
    severity: "Critical",
  },
  {
    id: 2,
    machine: "Robotic Arm 02",
    message: "Vibration level is increasing",
    severity: "Warning",
  },
];
