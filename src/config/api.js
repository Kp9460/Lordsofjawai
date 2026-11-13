const API_BASE_URL = (
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

export const apiUrl = (path) => `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const requestJson = async (path, options = {}) => {
  let response;

  try {
    response = await fetch(apiUrl(path), options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Backend se connect nahi ho pa raha. Backend server aur VITE_API_URL check karein.");
    }
    throw error;
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(`Backend API ne JSON ke bajay page return kiya (HTTP ${response.status}). VITE_API_URL aur backend routes check karein.`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("Backend se valid JSON response nahi mila. Backend logs aur API URL check karein.");
  }

  return { response, data };
};
