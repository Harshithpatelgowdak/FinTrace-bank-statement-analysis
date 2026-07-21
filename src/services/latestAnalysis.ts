const API_URL = "http://127.0.0.1:8001";

export async function getLatestAnalysis() {
  const response = await fetch(`${API_URL}/pipeline/latest`);

  if (!response.ok) {
    throw new Error("Failed to fetch latest analysis");
  }

  return await response.json();
}