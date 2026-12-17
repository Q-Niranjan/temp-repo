export interface BrandingConfig {
  primaryColor?: string;
  logoUrl?: string;
  faviconUrl?: string;
}

export interface RuntimeConfig {
  apiBaseUrl: string;
  registryName: string;
  branding: BrandingConfig;
  featureFlags: Record<string, boolean>;
  defaultLocale?: string;
}

export function createRuntimeConfig(
  partial: Partial<RuntimeConfig> & Pick<RuntimeConfig, 'apiBaseUrl' | 'registryName'>
): RuntimeConfig {
  return {
    apiBaseUrl: partial.apiBaseUrl,
    registryName: partial.registryName,
    branding: partial.branding ?? {},
    featureFlags: partial.featureFlags ?? {},
    defaultLocale: partial.defaultLocale ?? 'en',
  };
}

export function isFeatureEnabled(config: RuntimeConfig, flag: string): boolean {
  return config.featureFlags[flag] === true;
}
