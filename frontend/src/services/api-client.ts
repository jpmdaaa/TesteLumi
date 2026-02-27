const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, init);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Erro na requisicao da API.');
  }

  return (await response.json()) as T;
}