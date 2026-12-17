export function canAccess(
  granted: readonly string[] | undefined,
  required: string
): boolean {
  if (!granted?.length) return false;
  if (granted.includes('*')) return true;
  return granted.includes(required);
}