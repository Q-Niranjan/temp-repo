import { useBaseContext, useOptionalBaseContext } from './BaseProvider';
import type { HttpRequest } from '@base-core';

export function useHttpRequest() {
  return useBaseContext().request;
}

/** Prefer BaseProvider request; returns undefined outside the provider. */
export function useOptionalHttpRequest(): HttpRequest | undefined {
  return useOptionalBaseContext()?.request;
}

export function useRuntimeConfig() {
  return useBaseContext().config;
}

export function useFeatureFlag(flag: string): boolean {
  return useBaseContext().isFeatureEnabled(flag);
}

export function useAuth() {
  return useBaseContext().auth;
}

export function useCan(permission: string): boolean {
  return useBaseContext().can(permission);
}

export function useLocale(): string {
  return useBaseContext().locale;
}

export function useT() {
  return useBaseContext().t;
}
