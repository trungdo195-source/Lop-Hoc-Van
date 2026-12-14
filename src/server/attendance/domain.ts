import { createHash } from 'node:crypto';

export type AttendanceStatus = 'not-open' | 'present' | 'late' | 'closed';

export interface AttendanceWindow {
  opensAt: string | Date;
  lateAt: string | Date;
  closesAt: string | Date;
}

export type DuplicateMarker =
  | { kind: 'badge'; label: '01' | '02' | '03'; shape: 'circle' | 'square' | 'hexagon'; color: string }
  | { kind: 'id'; label: string }
  | null;

const BADGES: readonly Exclude<DuplicateMarker, null>[] = [
  { kind: 'badge', label: '01', shape: 'circle', color: '#0055C7' },
  { kind: 'badge', label: '02', shape: 'square', color: '#7825B5' },
  { kind: 'badge', label: '03', shape: 'hexagon', color: '#665019' },
];

export function classifyAttendanceAt(now: string | Date, window: AttendanceWindow): AttendanceStatus {
  const timestamp = new Date(now).getTime();
  const opensAt = new Date(window.opensAt).getTime();
  const lateAt = new Date(window.lateAt).getTime();
  const closesAt = new Date(window.closesAt).getTime();

  if ([timestamp, opensAt, lateAt, closesAt].some((value) => !Number.isFinite(value))) {
    throw new RangeError('Attendance timestamps must be valid dates');
  }
  if (opensAt > lateAt || lateAt >= closesAt) {
    throw new RangeError('Attendance window boundaries are invalid');
  }
  if (timestamp < opensAt) return 'not-open';
  if (timestamp >= closesAt) return 'closed';
  if (timestamp <= lateAt) return 'present';
  return 'late';
}

export function assignDuplicateMarkers(studentIds: readonly string[]): DuplicateMarker[] {
  if (studentIds.length < 2) return studentIds.map(() => null);
  if (studentIds.length >= 4) return studentIds.map((id) => ({ kind: 'id', label: id }));

  const rank = new Map([...studentIds].sort((left, right) => left.localeCompare(right, 'en'))
    .map((id, index) => [id, index]));
  return studentIds.map((id) => BADGES[rank.get(id)!]);
}

export function normalizeStudentName(name: string): string {
  return name.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLocaleLowerCase('vi-VN');
}

function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .sort(([left], [right]) => left.localeCompare(right, 'en'))
      .map(([key, entry]) => [key, canonicalize(entry)]));
  }
  if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  throw new TypeError('Operation payload must contain only JSON values');
}

export function canonicalPayloadHash(payload: unknown): string {
  const canonical = JSON.stringify(canonicalize(payload));
  return createHash('sha256').update(canonical).digest('hex');
}
