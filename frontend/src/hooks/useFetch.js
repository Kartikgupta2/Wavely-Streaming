import { useEffect, useState, useCallback } from 'react';
export default function useFetch(fn, deps = []) {
  const [state, set] = useState({ data: null, loading: true, error: '' });
  const run = useCallback(() => { set((s) => ({ ...s, loading: true, error: '' })); return fn().then((data) => set({ data, loading: false, error: '' })).catch((e) => set({ data: null, loading: false, error: e.message })); }, deps); // eslint-disable-line
  useEffect(() => { run(); }, [run]);
  return { ...state, reload: run, setData: (data) => set((s) => ({ ...s, data })) };
}
