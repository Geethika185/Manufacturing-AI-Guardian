
const API_BASE_URL = "http://localhost:8080/api";

export async function getMachines() {
  const response = await fetch(`${API_BASE_URL}/machines`);

  if (!response.ok) {
    throw new Error("Failed to fetch machines");
  }

  return response.json();
}

export async function getProduction() {
  const response = await fetch(`${API_BASE_URL}/production`);

  if (!response.ok) {
    throw new Error("Failed to fetch production data");
  }

  return response.json();
}
