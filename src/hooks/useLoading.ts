import { useState, useCallback } from "react";

// 单请求模式类型
type SingleLoadingHook = [
  loading: boolean,
  withLoading: <T = any>(promise: Promise<T>) => Promise<T>
];

// 多请求模式类型
type MultiLoadingHook<T extends Record<string, boolean>> = [
  loadings: Record<keyof T, boolean>,
  withLoading: <K extends keyof T, R = any>(
    key: K,
    promise: Promise<R>
  ) => Promise<R>
];

/**
 * 统一请求加载状态 Hook
 * @param initialLoadingState 可选初始状态配置
 * @returns 根据参数返回单请求或多请求模式
 */
function useLoading<T extends Record<string, boolean> | undefined = undefined>(
  initialLoadingState?: T
): T extends Record<string, boolean> ? MultiLoadingHook<T> : SingleLoadingHook {
  // 多请求模式
  if (initialLoadingState && Object.keys(initialLoadingState).length > 0) {
    const [loadings, setLoadings] =
      useState<Record<string, boolean>>(initialLoadingState);

    const withLoading = useCallback(
      <K extends keyof T, R>(key: K, promise: Promise<R>): Promise<R> => {
        setLoadings((prev) => ({ ...prev, [key]: true }));

        return promise.finally(() => {
          setLoadings((prev) => ({ ...prev, [key]: false }));
        });
      },
      []
    );

    return [loadings, withLoading] as any;
  }
  // 单请求模式
  const [loading, setLoading] = useState(false);

  const withLoading = useCallback(<R>(promise: Promise<R>): Promise<R> => {
    setLoading(true);
    return promise.finally(() => setLoading(false));
  }, []);

  return [loading, withLoading] as any;
}

export default useLoading;
