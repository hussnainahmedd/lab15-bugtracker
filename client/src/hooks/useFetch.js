import { useCallback, useEffect, useState } from 'react';

export function useFetch(loader, dependencies = []) {
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const [reloadCount, setReloadCount] = useState(0);
  const requestKey = JSON.stringify([dependencies, reloadCount]);

  const retry = useCallback(() => setReloadCount((count) => count + 1), []);

  useEffect(() => {
    const controller = new AbortController();

    loader(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult({ key: requestKey, data, error: null });
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError' && !controller.signal.aborted) {
          setResult({ key: requestKey, data: null, error });
        }
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const loading = result.key !== requestKey;
  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    retry,
  };
}
