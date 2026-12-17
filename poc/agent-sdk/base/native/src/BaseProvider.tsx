import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import {
  canAccess,
  createHttpRequest,
  isFeatureEnabled,
  resolveAuthSession,
  resolveLocale,
  t,
  type FetchLike,
  type GetAccessToken,
  type HttpRequest,
  type RuntimeConfig,
} from '@base-core';

export interface BaseProviderProps {
  config: RuntimeConfig;
  /** Optional pre-built request; otherwise created from config.apiBaseUrl. */
  request?: HttpRequest;
  fetchImpl?: FetchLike;
  /** Host-owned secure storage; base attaches token to HTTP. */
  getAccessToken?: GetAccessToken;
  /** Granted permission codes for `useCan`. */
  permissions?: string[];
  children: ReactNode;
}

export interface BaseContextValue {
  config: RuntimeConfig;
  request: HttpRequest;
  isFeatureEnabled: (flag: string) => boolean;
  locale: string;
  t: (key: string) => string;
  can: (permission: string) => boolean;
  auth: ReturnType<typeof resolveAuthSession>;
}

const BaseContext = createContext<BaseContextValue | null>(null);

export function useBaseContext(): BaseContextValue {
  const ctx = useContext(BaseContext);
  if (!ctx) {
    throw new Error('useBaseContext must be used within BaseProvider');
  }
  return ctx;
}

/** Returns null when outside BaseProvider (features may fall back to a prop). */
export function useOptionalBaseContext(): BaseContextValue | null {
  return useContext(BaseContext);
}

export function BaseProvider({
  config,
  request: requestProp,
  fetchImpl,
  getAccessToken,
  permissions = [],
  children,
}: BaseProviderProps) {
  const request = useMemo<HttpRequest>(() => {
    if (requestProp) return requestProp;
    return createHttpRequest({
      apiBaseUrl: config.apiBaseUrl,
      fetchImpl,
      getAccessToken,
    });
  }, [requestProp, config.apiBaseUrl, fetchImpl, getAccessToken]);

  const locale = resolveLocale(config.defaultLocale);

  const value = useMemo<BaseContextValue>(
    () => ({
      config,
      request,
      isFeatureEnabled: (flag) => isFeatureEnabled(config, flag),
      locale,
      t: (key) => t(locale, key),
      can: (permission) => canAccess(permissions, permission),
      auth: resolveAuthSession(getAccessToken),
    }),
    [config, request, locale, permissions, getAccessToken]
  );

  return <BaseContext.Provider value={value}>{children}</BaseContext.Provider>;
}
