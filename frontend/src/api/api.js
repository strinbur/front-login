const API_BASE = "http://localhost:8080/api";

// =========================
// FUNCIÓN CENTRAL
// =========================
async function request(method, url, body) {
  const res = await fetch(`${API_BASE}${url}`, {
    method,
    headers: {
      "Content-Type": "application/json"
    },
    body: body ? JSON.stringify(body) : null
  });

  const text = await res.text();

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }

  if (!res.ok) {
    const error = new Error();
    error.message =
      typeof data === "string"
        ? data
        : data.message || "Error desconocido";

    throw error;
  }

  return data;
}

// =========================
// API EXPORTADA
// =========================
export const api = {
  post: (url, body) => request("POST", url, body),
  get: (url) => request("GET", url)
};