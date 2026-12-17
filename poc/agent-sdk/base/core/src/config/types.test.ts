import { describe, expect, it } from 'vitest';
import { createRuntimeConfig, isFeatureEnabled } from './types';

describe('runtime config', () => {
  it('fills defaults', () => {
    const config = createRuntimeConfig({
      apiBaseUrl: 'https://api.example.com',
      registryName: 'Demo Registry',
    });
    expect(config.branding).toEqual({});
    expect(config.featureFlags).toEqual({});
    expect(config.defaultLocale).toBe('en');
  });

  it('checks feature flags', () => {
    const config = createRuntimeConfig({
      apiBaseUrl: 'https://api.example.com',
      registryName: 'Demo',
      featureFlags: { intake: true },
    });
    expect(isFeatureEnabled(config, 'intake')).toBe(true);
    expect(isFeatureEnabled(config, 'messages')).toBe(false);
  });
});
