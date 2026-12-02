// Cliente HTTP base para la futura integración con la API REST (FastAPI).
// Configurar VITE_API_URL en .env cuando el backend esté disponible.

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000"

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  })
  if (!response.ok) {
    throw new Error(`API ${response.status}: ${response.statusText}`)
  }
  return response.json() as Promise<T>
}
