import { useEffect, useState } from 'react';
import type { Country } from '@/types/country.ts';

export type Status = 'loading' | 'success' | 'error';

export function useCountries() {
  const [data, setData] = useState<Country[]>([]);
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const url = `${import.meta.env.BASE_URL}data.json`;

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const json: Country[] = await response.json();
        setData(json);
        setStatus('success');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setStatus('error');
      }
    };

    load();

    return () => controller.abort();
  }, []);

  return { data, status };
}
