import { useState, useEffect } from "react";
import api from "../api/interceptor";

/**
 * Debounced search hook for async API lookups.
 * @param {string} endpoint - e.g. "user/search" or "project/search"
 * @param {string} query    - partial string to search
 * @param {Object} params   - extra query params e.g. { role: "client" }
 * @param {number} delay    - debounce ms (default 500)
 */
export function useDebounceSearch(endpoint, query, params = {}, delay = 500) {
  const [results, setResults]   = useState([]);
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    if (!query?.trim()) { setResults([]); return; }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const searchParams = new URLSearchParams(params).toString();
        const url = `${endpoint}/${query}${searchParams ? `?${searchParams}` : ""}`;
        const { data } = await api.get(url);
        setResults(data.data ?? []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  return { results, loading };
}