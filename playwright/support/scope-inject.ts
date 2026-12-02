import { Page } from '@playwright/test';

/**
 * Out-of-scope data for the owner Dashboard cases (TT-3188 METRIC-07, FARM-04, DEVICE-03 …): "the backend returns
 * F3 / P4 data → the UI must not show or count it". The real response of one Dashboard API is let through and one
 * fake out-of-scope record is added to it in the browser only; nothing is sent to or changed on the server.
 * Response shapes seen on dev-admin-portal on 2026-12-02 (O1, read-only).
 */

/** Text every fake record carries, so a test can check that it never appears on the page. */
export const OUT_OF_SCOPE_MARK = 'QA-OUT-OF-SCOPE';

/** IDs and names of the fake farm F3, pond P4 and device that O1 must never see. */
export const OUT_OF_SCOPE = {
  farmId: '00000000-0000-4000-8000-0000000000f3',
  farmName: `${OUT_OF_SCOPE_MARK} F3`,
  pondId: '00000000-0000-4000-8000-0000000000b4',
  pondName: `${OUT_OF_SCOPE_MARK} P4`,
  deviceId: '00000000-0000-4000-8000-0000000000d4',
  deviceName: `${OUT_OF_SCOPE_MARK} device of P4`,
} as const;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;

/**
 * Intercept GET /api/dashboard/owner/<section> (exact section: "ponds" does not match "ponds-to-handle"), pass the
 * real request on, let `change` add the fake record, and return the changed body to the page.
 * Returns a getter for the real (unchanged) body of the last response, to compare counts with.
 * Call before the page opens the Dashboard.
 */
export async function addOutOfScope(page: Page, section: string, change: (body: Json) => void): Promise<() => Json> {
  let real: Json;
  await page.route(new RegExp(`/api/dashboard/owner/${section}(\\?|$)`), async (route) => {
    const res = await route.fetch();
    const body = await res.json();
    real = structuredClone(body);
    change(body);
    await route.fulfill({ response: res, json: body });
  });
  return () => real;
}

/** A copy of a real list item turned into an out-of-scope record (same fields, so the UI can render it). */
export function outOfScopeCopy(item: Json, fields: Record<string, unknown>): Json {
  return { ...structuredClone(item ?? {}), ...fields };
}
