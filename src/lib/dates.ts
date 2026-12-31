/** An ISO date (`2026-12-10`) as `10 December 2026`, independent of the build machine's zone. */
export function displayDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
