const API_URL = "http://127.0.0.1:8001";

export async function analyzeInvestigation(filePath: string) {
  const response = await fetch(
    `${API_URL}/pipeline/analyze?file_path=${encodeURIComponent(filePath)}`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
    throw new Error("Analysis failed");
  }

  return await response.json();
}