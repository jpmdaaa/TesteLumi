// endereço base da API definida nas variáveis de ambiente
const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  console.log('apiRequest: chamando', path);
  const response = await fetch(`${API_BASE}${path}`, init);

  if (!response.ok) {
    // try to parse JSON error body for better messaging
    let message: string;
    try {
      const errBody = await response.json();
      if (errBody && errBody.message) {
        if (Array.isArray(errBody.message)) {
          message = errBody.message.join(', ');
        } else {
          message = String(errBody.message);
        }
      } else {
        message = JSON.stringify(errBody);
      }
    } catch {
      // not JSON or failed, fall back to text
      message = await response.text();
    }

    console.error('apiRequest: erro', response.status, message);
    throw new Error(message || 'Erro na requisicao da API.');
  }

  return (await response.json()) as T;
}