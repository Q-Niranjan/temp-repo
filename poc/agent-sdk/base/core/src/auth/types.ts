export type GetAccessToken = () => string | null | undefined;

export interface AuthSession {
  accessToken: string | null;
  isAuthenticated: boolean;
}

export function resolveAuthSession(getAccessToken?: GetAccessToken): AuthSession {
  const accessToken = getAccessToken?.() ?? null;
  return {
    accessToken,
    isAuthenticated: typeof accessToken === 'string' && accessToken.length > 0,
  };
}