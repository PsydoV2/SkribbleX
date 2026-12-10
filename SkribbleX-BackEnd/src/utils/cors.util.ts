/**
 * Checks a request Origin against the configured allow-list.
 *
 * Entries are exact origins (`https://skribblex.sfalter.de`), `*` (allow all),
 * or wildcard subdomains (`https://*.discordsays.com`) — the Discord Activity
 * is served from `<client_id>.discordsays.com`.
 */
export function isOriginAllowed(
  origin: string | undefined,
  allowed: string[],
): boolean {
  if (!origin) return true; // same-origin / server-to-server requests
  return allowed.some((rawEntry) => {
    const entry = rawEntry.trim();
    if (!entry) return false;
    if (entry === "*" || entry === origin) return true;
    const wildcard = entry.match(/^(https?):\/\/\*\.(.+)$/);
    if (!wildcard) return false;
    const [, scheme, domain] = wildcard;
    try {
      const url = new URL(origin);
      return (
        url.protocol === `${scheme}:` && url.hostname.endsWith(`.${domain}`)
      );
    } catch {
      return false;
    }
  });
}
