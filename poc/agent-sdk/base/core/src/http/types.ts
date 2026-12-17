export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface HttpRequestOptions {
  headers?: Record<string, string>;
}

/**
 * Host-injected HTTP. Feature SDKs (intake, etc.) never call fetch directly.
 * Compatible with intake's request shape.
 */
export type HttpRequest = <T = unknown>(
  method: HttpMethod,
  path: string,
  body?: unknown,
  options?: HttpRequestOptions
) => Promise<T>;

export type FetchLike = (
  input: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
  }
) => Promise<{
  ok: boolean;
  status: number;
  text(): Promise<string>;
  json(): Promise<unknown>;
}>;
