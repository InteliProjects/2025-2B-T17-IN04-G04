export function isMockMode(): boolean {
  // Server-only flag: used by Next.js route handlers.
  // Any truthy value ("1", "true", etc.) enables mock mode.
  const raw =
    process.env.MOCK_MODE ??
    process.env.NEXT_PUBLIC_MOCK_MODE ??
    process.env.NEXT_PUBLIC_APP_MODE;

  if (!raw) return false;

  const normalized = String(raw).trim().toLowerCase();
  return normalized === '1' || normalized === 'true' || normalized === 'local' || normalized === 'mock';
}
