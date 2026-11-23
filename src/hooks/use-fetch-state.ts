"use client";

import { useEffect, useReducer } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

interface ReducerState<T> {
  key: string | null;
  data: T | null;
  error: string | null;
}

type FetchAction<T> =
  | { type: "success"; key: string; data: T }
  | { type: "error"; key: string; message: string };

function fetchReducer<T>(state: ReducerState<T>, action: FetchAction<T>): ReducerState<T> {
  switch (action.type) {
    case "success":
      return { key: action.key, data: action.data, error: null };
    case "error":
      return { key: action.key, data: null, error: action.message };
  }
}

export function useFetchState<T>(
  requestKey: string | null,
  fetcher: (() => Promise<T>) | null,
  errorMessage: string
): FetchState<T> {
  const [state, dispatch] = useReducer(fetchReducer<T>, {
    key: null,
    data: null,
    error: null,
  });

  useEffect(() => {
    if (requestKey === null || !fetcher) return;

    let cancelado = false;

    fetcher()
      .then((data) => {
        if (!cancelado) dispatch({ type: "success", key: requestKey, data });
      })
      .catch(() => {
        if (!cancelado) dispatch({ type: "error", key: requestKey, message: errorMessage });
      });

    return () => {
      cancelado = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const resolved = requestKey !== null && state.key === requestKey;

  return {
    data: resolved ? state.data : null,
    loading: requestKey !== null && !resolved,
    error: resolved ? state.error : null,
  };
}
