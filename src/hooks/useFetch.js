import { useEffect, useState } from "react";
import { fetchJson } from "../services/api";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState("");
  const [requestNumber, setRequestNumber] = useState(0);

  function refetch() {
    setRequestNumber((number) => number + 1);
  }

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();
    setLoading(true);
    setError("");

    async function loadData() {
      try {
        const result = await fetchJson(url, { signal: controller.signal });
        setData(result);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Не удалось загрузить данные.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => controller.abort();
  }, [url, requestNumber]);

  return { data, loading, error, refetch };
}
