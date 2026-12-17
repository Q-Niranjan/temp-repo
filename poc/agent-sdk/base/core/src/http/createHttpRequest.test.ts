import { describe, expect, it, vi } from 'vitest';
import { createHttpRequest, HttpError } from './createHttpRequest';

describe('createHttpRequest', () => {
  it('prefixes base URL, attaches bearer, and parses JSON', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ ok: true }),
      json: async () => ({ ok: true }),
    }));

    const request = createHttpRequest({
      apiBaseUrl: 'https://api.example.com/',
      getAccessToken: () => 'tok-1',
      fetchImpl,
    });

    const result = await request<{ ok: boolean }>('GET', '/health');
    expect(result).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledWith(
      'https://api.example.com/health',
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          Authorization: 'Bearer tok-1',
        }),
      })
    );
  });

  it('throws HttpError on non-OK', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: false,
      status: 401,
      text: async () => 'unauthorized',
      json: async () => ({}),
    }));

    const request = createHttpRequest({
      apiBaseUrl: 'https://api.example.com',
      fetchImpl,
    });

    await expect(request('GET', '/secure')).rejects.toBeInstanceOf(HttpError);
  });
});
