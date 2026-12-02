import { APIRequestContext, expect } from '@playwright/test';
import { uniqueName } from './aquax';
import { ApiClient, Call, Cleanup, Json, apiAs, dataOf, expectOk, idOf, items, need, today } from './api';

/**
 * The reference the [API] scope cases compare with: what the Admin account sees (all farms with Farm.ownerId, all
 * ponds, every user's assigned farms and ponds). It never comes from the account under test, so a backend that leaks
 * data to O1 cannot also hide the leak from the check.
 *
 * Scope rules (05_Permission Matrix, 08_API Specification §7.2–7.4):
 *   OWNER       farms it owns (Farm.ownerId) + farms it is a member of; all ponds of those farms + assigned ponds
 *   MANAGER     farms it is a member of (all their ponds) + individually assigned ponds
 *   TECHNICIAN  assigned ponds only
 */

export type Farm = { id: string; name: string; ownerId: string | null };
export type Pond = { id: string; name: string; farmId: string };
export type Named = Map<string, string>;

export type Scope = {
  code: string;
  userId: string;
  role: string;
  farms: Farm[];
  ponds: Pond[];
  /** farms with no pond of this user in them */
  outFarms: Farm[];
  /** ponds of the outFarms */
  outPonds: Pond[];
  /** in-scope ponds other than a given one (P2 for "P2's data in P1's response") */
  otherOwnPonds: (p: Pond) => Pond[];
};

// Reference data is read once per worker; the Admin client is made per test because Playwright's `request` context
// lives for one test only.
let base: Promise<{ farms: Farm[]; ponds: Pond[] }> | undefined;
const users = new Map<string, Json>();
const cache = new Map<string, Promise<Json[]>>();

export class World {
  private constructor(readonly admin: ApiClient, readonly farms: Farm[], readonly ponds: Pond[]) {}

  /** Admin's view of farms and ponds. */
  static async load(request: APIRequestContext): Promise<World> {
    const admin = await apiAs(request, 'Admin');
    base ??= (async () => {
      const fc = await admin.get('/api/farms');
      expectOk(fc, 'Admin farm list (reference data)');
      const farms: Farm[] = items(fc.body).map((f: Json) => ({ id: f.id, name: f.name, ownerId: f.ownerId ?? f.owner?.id ?? null }));
      expect(farms.length, 'Admin farm list is empty or has an unknown shape (FarmListResponseDto.farms)').toBeGreaterThan(0);
      const ponds: Pond[] = [];
      for (const f of farms.slice(0, 40)) {
        const pc = await admin.get('/api/ponds', { farmId: f.id });
        if (pc.status === 200) ponds.push(...items(pc.body).map((p: Json) => ({ id: p.id, name: p.name, farmId: p.farmId ?? f.id })));
      }
      return { farms, ponds };
    })();
    // a failed load must not poison the next test
    base.catch(() => { base = undefined; });
    const { farms, ponds } = await base;
    return new World(admin, farms, ponds);
  }

  /** Admin's detail of a user: farmIds, pondIds (UserDetailResponseDto). */
  async user(id: string): Promise<Json> {
    if (!users.has(id)) {
      const c = await this.admin.get(`/api/users/${id}`);
      expectOk(c, 'Admin user detail (reference data)');
      users.set(id, dataOf(c.body));
    }
    return users.get(id);
  }

  /** What a user may see, from Admin's data (never from the user's own responses). */
  async scopeOf(client: ApiClient): Promise<Scope> {
    const detail = await this.user(client.userId);
    const memberFarms = new Set<string>(detail?.farmIds ?? (detail?.assignedFarms ?? []).map((f: Json) => f.id));
    const assignedPonds = new Set<string>(detail?.pondIds ?? (detail?.assignedPonds ?? []).map((p: Json) => p.id));
    const role = client.role;
    const farmIds = new Set<string>();
    if (role === 'OWNER') for (const f of this.farms) if (f.ownerId === client.userId) farmIds.add(f.id);
    if (role !== 'TECHNICIAN') for (const id of memberFarms) farmIds.add(id);
    const ponds = this.ponds.filter((p) => farmIds.has(p.farmId) || assignedPonds.has(p.id));
    const visibleFarms = new Set([...farmIds, ...ponds.map((p) => p.farmId)]);
    const farms = this.farms.filter((f) => visibleFarms.has(f.id));
    const outFarms = this.farms.filter((f) => !visibleFarms.has(f.id));
    const out = new Set(outFarms.map((f) => f.id));
    return {
      code: client.code, userId: client.userId, role, farms, ponds, outFarms,
      outPonds: this.ponds.filter((p) => out.has(p.farmId)),
      otherOwnPonds: (p: Pond) => ponds.filter((x) => x.id !== p.id),
    };
  }

  /** Admin list of one kind of record, e.g. records('/api/devices', { pondId }). Send only query fields the
   *  endpoint declares: unknown query fields are refused with 400. */
  records(path: string, query: Record<string, string | number> = {}): Promise<Json[]> {
    const key = path + JSON.stringify(query);
    if (!cache.has(key)) {
      const p = this.admin.get(path, query).then((c) => (c.status === 200 ? items(c.body) : []));
      p.catch(() => cache.delete(key));
      cache.set(key, p);
    }
    return cache.get(key)!;
  }

  devicesOf(pondId: string): Promise<Json[]> { return this.records('/api/devices', { pondId, take: 100 }); }
  cropsOf(pondId: string): Promise<Json[]> { return this.records('/api/crops', { pondId }); }
  async sensorsOf(pondId: string): Promise<Json[]> {
    const c = await this.admin.get(`/api/sensors/pond/${pondId}`);
    return c.status === 200 ? items(c.body) : [];
  }

  /** Ids that belong to a pond: the pond and its devices / sensors / crops (Admin's lists), for leak checks. */
  async contextOf(p: Pond, kinds: ('device' | 'sensor' | 'crop')[]): Promise<Named> {
    const m: Named = new Map([[p.id, `pond ${p.name}`]]);
    if (kinds.includes('device')) for (const d of await this.devicesOf(p.id)) if (d?.id) m.set(d.id, `device ${d.name ?? ''} of ${p.name}`);
    if (kinds.includes('sensor')) for (const s of await this.sensorsOf(p.id)) if (s?.id) m.set(s.id, `sensor ${s.name ?? s.type ?? ''} of ${p.name}`);
    if (kinds.includes('crop')) for (const c of await this.cropsOf(p.id)) if (c?.id) m.set(c.id, `crop of ${p.name}`);
    return m;
  }

  /** Devices on no pond (Admin's device list). */
  async unassignedDevices(): Promise<Named> {
    return named((await this.records('/api/devices', { take: 100 })).filter((d: Json) => d?.id && !d.pondId), 'unassigned device');
  }

  /** First pond (preferring AQX_DATA_POND_NAME) that passes the check, e.g. "has a device". */
  async pondWhere(ponds: Pond[], ok: (p: Pond) => Promise<boolean> | boolean = () => true): Promise<Pond | undefined> {
    const wanted = process.env.AQX_DATA_POND_NAME;
    const ordered = wanted ? [...ponds.filter((p) => p.name === wanted), ...ponds.filter((p) => p.name !== wanted)] : ponds;
    for (const p of ordered.slice(0, 15)) if (await ok(p)) return p;
    return undefined;
  }
}

/** id → label maps for leak checks. */
export function named(list: { id: string; name?: string }[], kind: string): Named {
  return new Map(list.filter((x) => x?.id).map((x) => [x.id, `${kind} ${x.name ?? ''}`.trim()]));
}

export function mergeNamed(...maps: Named[]): Named {
  return new Map(maps.flatMap((m) => [...m]));
}

// ---------- records a test creates (always with the QA- prefix, removed by the cleanup fixture) ----------

/** A phone number for a throw-away account (Vietnamese mobile format, random). */
export function testPhone(): string {
  return '09' + String(Math.floor(Math.random() * 1e8)).padStart(8, '0');
}

/** A mailbox that does not exist (RFC 2606 domain): credential mails of throw-away accounts go nowhere. */
export function testEmail(): string {
  return `qa.api.${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;
}

export function supportMemberBody(extra: Json = {}): Json {
  return { fullName: uniqueName('QA-API'), phone: testPhone(), email: testEmail(), note: 'QA automated API test, safe to delete', deliveryChannel: 'EMAIL', ...extra };
}

/** GET a support member's detail (owner view). */
export async function supportMember(owner: ApiClient, id: string): Promise<Json> {
  const c = await owner.get(`/api/users/owner/support-team/${id}`);
  expectOk(c, 'support member detail');
  return dataOf(c.body);
}

/** Deactivate (if needed) and remove a support member, as the API requires (DELETE only for a deactivated member). */
export async function removeSupportMember(owner: ApiClient, id: string): Promise<void> {
  let m = await supportMember(owner, id);
  if (m.isActive !== false) {
    const s = await owner.patch(`/api/users/owner/support-team/${id}/status`, { expectedUpdatedAt: m.updatedAt, isActive: false });
    expectOk(s, 'deactivate the test support member before removing it');
    m = await supportMember(owner, id);
  }
  const d = await owner.del(`/api/users/owner/support-team/${id}`, { expectedUpdatedAt: m.updatedAt });
  expectOk(d, 'remove the test support member');
}

/** Create a throw-away support member of this owner; removed after the test. */
export async function createSupportMember(owner: ApiClient, cleanup: Cleanup, extra: Json = {}): Promise<{ id: string; sent: Json; call: Call }> {
  const sent = supportMemberBody(extra);
  const call = await owner.post('/api/users/owner/support-team', sent);
  expectOk(call, 'create a throw-away support member (CreateOwnerSupportMemberDto)');
  const id = idOf(call.body);
  expect(id, 'create-support-member response has no id').toBeTruthy();
  cleanup.add(`support member ${sent.fullName}`, () => removeSupportMember(owner, id!));
  return { id: id!, sent, call };
}

/** Undo a support member a wrong backend created (a probe that should have been refused). */
export function removeIfCreated(owner: ApiClient, cleanup: Cleanup, c: Call, what: string): void {
  const id = c.status >= 200 && c.status < 300 ? idOf(c.body) : undefined;
  if (id) cleanup.add(what, () => removeSupportMember(owner, id));
}

export function ticketBody(pondId: string, extra: Json = {}): Json {
  return {
    title: uniqueName('QA-API ticket'),
    description: 'QA automated API test, safe to delete',
    type: 'MANUAL_REPORT',
    severity: 'LOW',
    pondId,
    ...extra,
  };
}

/** Create a throw-away ticket; soft-deleted after the test (DELETE /api/tickets/:id). */
export async function createTicket(client: ApiClient, cleanup: Cleanup, pondId: string, extra: Json = {}): Promise<{ id: string; sent: Json; call: Call }> {
  const sent = ticketBody(pondId, extra);
  const call = await client.post('/api/tickets', sent);
  expectOk(call, 'create a throw-away ticket (CreateTicketDto)');
  const id = idOf(call.body);
  expect(id, 'create-ticket response has no id').toBeTruthy();
  cleanup.add(`ticket ${sent.title}`, () => client.del(`/api/tickets/${id}`));
  return { id: id!, sent, call };
}

/** A probe should have been refused; when the backend created a ticket anyway, delete it after the test. */
export function deleteTicketIfCreated(client: ApiClient, cleanup: Cleanup, c: Call): void {
  const id = c.status >= 200 && c.status < 300 ? idOf(c.body) : undefined;
  if (id) cleanup.add(`ticket created by a refused probe ${id}`, () => client.del(`/api/tickets/${id}`));
}

/** Ticket detail (TicketStatus NEW → ACKNOWLEDGED → PROCESSING → RESOLVED → CLOSED). */
export async function ticket(client: ApiClient, id: string): Promise<Json> {
  const c = await client.get(`/api/tickets/${id}`);
  expectOk(c, 'ticket detail');
  return dataOf(c.body);
}

/** Who created a record, whatever the field is called. */
export function creatorOf(r: Json): string | undefined {
  return r?.createdById ?? r?.createdBy?.id ?? r?.requesterId ?? r?.requester?.id ?? r?.recordedById ?? r?.recordedBy?.id ?? r?.userId;
}

/** A feeding record of P1's active crop (CreateFeedingRecordDto), with the first feed type Dev offers. */
export async function feedingBody(client: ApiClient, pondId: string, extra: Json = {}): Promise<Json> {
  const crop = need(await activeCrop(client, pondId), 'the pond has no active crop');
  const types = items((await client.get('/api/feeding-records/feed-types')).body);
  const t = types[0];
  const feedType = need(typeof t === 'string' ? t : t?.code ?? t?.name ?? t?.id, 'Dev has no feed type');
  const vn = new Date(Date.now() + 7 * 3600_000);
  return {
    pondId, cropId: crop.id, date: today(), feedingTime: vn.toISOString().slice(11, 16), feedType,
    amount: 0.1, unit: 'kg', notes: 'QA automated API test, safe to delete', ...extra,
  };
}

/** Create a throw-away feeding record; deleted after the test. */
export async function createFeeding(client: ApiClient, cleanup: Cleanup, body: Json): Promise<{ id: string; call: Call }> {
  const call = await client.post('/api/feeding-records', body);
  expectOk(call, 'create a feeding record (CreateFeedingRecordDto)');
  const id = idOf(call.body);
  expect(id, 'create-feeding response has no id').toBeTruthy();
  cleanup.add(`feeding record ${id}`, () => client.del(`/api/feeding-records/${id}`));
  return { id: id!, call };
}

/** Delete what a refused probe created anyway (path of the record's DELETE endpoint). */
export function deleteIfCreated(client: ApiClient, cleanup: Cleanup, c: Call, deletePath: (id: string) => string): void {
  const id = c.status >= 200 && c.status < 300 ? idOf(c.body) : undefined;
  if (id) cleanup.add(`record created by a refused probe ${id}`, () => client.del(deletePath(id)));
}

/** Active crop of a pond, or undefined. */
export async function activeCrop(client: ApiClient, pondId: string): Promise<Json | undefined> {
  const c = await client.get(`/api/crops/active/${pondId}`);
  const d = c.status === 200 ? dataOf(c.body) : undefined;
  return d && d.id ? d : undefined;
}
