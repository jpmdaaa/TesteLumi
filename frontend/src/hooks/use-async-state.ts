import { useState } from 'react';

export function useAsyncState() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function start() {
    setLoading(true);
    setError(null);
  }

  function fail(message: string) {
    setLoading(false);
    setError(message);
  }

  function done() {
    setLoading(false);
  }

  return { loading, error, start, fail, done };
}