import type { FetchLike, HttpMethod, HttpRequest, HttpRequestOptions } from './types';

export interface CreateHttpRequestOptions {
  apiBaseUrl: string;
  /** Return current access token, if any. */
  getAccessToken?: () => string | null | undefined;
  /** Defaults to global fetch when available. */
  fetchImpl?: FetchLike;
  defaultHeaders?: Record<string, string>;
}

export class HttpError extends Error {
  readonly status: number;
  readonly body: string;

  constructor(status: number, body: string, path: string) {
    super(`HTTP ${status} ${path}: ${body || '(empty)'}`);
    this.name = 'HttpError';
    this.status = status;
    this.body = body;
  }
}

/**
 * Builds an HttpRequest that prefixes apiBaseUrl and attaches Bearer token.
 * Host still owns auth storage; pass getAccessToken from session.
 */
export function createHttpRequest(options: CreateHttpRequestOptions): HttpRequest {
  const {
    apiBaseUrl,
    getAccessToken,
    defaultHeaders = {},
    fetchImpl,
  } = options;

  const base = apiBaseUrl.replace(/\/$/, '');

  return async <T = unknown>(
    method: HttpMethod,
    path: string,
    body?: unknown,
    reqOptions?: HttpRequestOptions
  ): Promise<T> => {
    const fetchFn =
      fetchImpl ??
      (typeof fetch !== 'undefined' ? (fetch as unknown as FetchLike) : undefined);
    if (!fetchFn) {
      throw new Error('createHttpRequest: no fetchImpl provided and global fetch is unavailable');
    }

    const url = path.startsWith('http') ? path : `${base}${path.startsWith('/') ? '' : '/'}${path}`;
    const token = getAccessToken?.();
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...defaultHeaders,
      ...reqOptions?.headers,
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    if (body !== undefined && body !== null) {
      headers['Content-Type'] = headers['Content-Type'] ?? 'application/json';
    }

    const response = await fetchFn(url, {
      method,
      headers,
      body: body === undefined || body === null ? undefined : JSON.stringify(body),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new HttpError(response.status, text, path);
    }

    const text = await response.text();
    if (!text) {
      return undefined as T;
    }
    try {
      return JSON.parse(text) as T;
    } catch {
      return text as T;
    }
  };
}
