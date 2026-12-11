export type EditorTab = 'profile' | 'services' | 'fees' | 'location';

export const tabInfo = {
  profile: ['My Profile', 'Your photo, professional details and introduction.'],
  services: [
    'Services & Specialisms',
    'Choose the areas of law you practise and the services you offer.',
  ],
  fees: ['Fees & Pricing', 'Set out your fees for each practice area.'],
  location: ['Location & Contact', 'Help clients find your office and get in touch.'],
} as const;

type Data = Record<string, unknown>;
const record = (v: unknown): Data =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Data) : {};
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const text = (v: unknown) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '');
const names = (v: unknown) =>
  list(v)
    .map((s) => text(record(s).name ?? record(s).title ?? s))
    .filter(Boolean);
const idOf = (v: unknown) => Number(record(v).practice_area_id ?? record(v).id ?? v);
const validId = (n: number) => Number.isSafeInteger(n) && n > 0;

export function profileDraft(raw: unknown) {
  const p = record(record(raw).profile ?? raw);
  if (
    !['full_name', 'name', 'firm_name', 'bio', 'sra_number', 'experience_years', 'avatar'].some((key) => key in p)
  ) {
    throw new Error('The saved profile could not be read.');
  }
  return {
    name: text(p.name ?? p.full_name),
    firm_name: text(p.firm_name),
    job_title: text(p.job_title),
    sra_number: text(p.sra_number),
    bio: text(p.bio),
    experience_years: text(p.experience_years),
    languages: Array.isArray(p.languages) ? names(p.languages).join(', ') : text(p.languages),
    avatarUrl: text(p.avatar_url ?? p.avatar),
    avatar: null as File | null,
  };
}

export function profileBody(profile: ReturnType<typeof profileDraft>) {
  const body = new FormData();
  for (const key of [
    'name',
    'firm_name',
    'job_title',
    'sra_number',
    'bio',
    'experience_years',
    'languages',
  ] as const)
    body.set(key, profile[key].trim());
  if (profile.avatar) body.set('avatar', profile.avatar);
  return body;
}

export const locationFields = {
  office_address: 'Office address',
  city: 'City',
  postcode: 'Postcode',
  service_area: 'Service area',
  public_email: 'Public email',
  phone: 'Phone number',
  website: 'Website',
} as const;
export function locationDraft(raw: unknown) {
  const p = record(record(raw).location ?? raw);
  if (Object.keys(p).length && !Object.keys(locationFields).some((key) => key in p))
    throw new Error('The saved location could not be read.');
  return Object.fromEntries(Object.keys(locationFields).map((k) => [k, text(p[k])])) as Record<
    keyof typeof locationFields,
    string
  >;
}

export function locationBody(location: ReturnType<typeof locationDraft>) {
  return Object.fromEntries(
    Object.keys(locationFields).map((k) => [k, location[k as keyof typeof locationFields].trim()])
  ) as Record<keyof typeof locationFields, string>;
}

export interface Area {
  id: number;
  name: string;
  slug?: string;
  shortDescription?: string;
  groupName?: string;
  options: string[];
}

export interface AreaGroup {
  id: number;
  name: string;
  slug: string;
  areaIds: number[];
}

export function hasAreaCatalogue(raw: unknown) {
  const p = record(record(raw).services ?? raw);
  return (
    Array.isArray(raw) ||
    [p.available_practice_areas, p.all_practice_areas, p.available_areas, p.available].some(Array.isArray) ||
    list(p.practice_areas).some((area) => 'selected' in record(area) || 'is_selected' in record(area))
  );
}

const isSelectedFlag = (v: unknown) => [true, 1, '1'].includes(v as boolean | number | string);

function flattenCatalogue(catalogue: unknown[]): {
  flatAreas: Data[];
  groups: AreaGroup[];
} {
  const flatAreas: Data[] = [];
  const groups: AreaGroup[] = [];

  for (const item of catalogue) {
    const entry = record(item);
    if (Array.isArray(entry.practice_areas)) {
      const groupName = text(entry.name);
      const areaIds: number[] = [];
      for (const nestedArea of entry.practice_areas) {
        const area = record(nestedArea);
        const id = idOf(area);
        if (!validId(id)) continue;
        areaIds.push(id);
        flatAreas.push({ ...area, __groupName: groupName });
      }
      if (areaIds.length) {
        groups.push({
          id: Number(entry.id) || groups.length + 1,
          name: groupName || `Category ${groups.length + 1}`,
          slug: text(entry.slug),
          areaIds,
        });
      }
    } else {
      flatAreas.push(entry);
    }
  }

  return { flatAreas, groups };
}

export function servicesDraft(raw: unknown, publicAreas?: unknown[]) {
  const p = record(record(raw).services ?? raw);
  const catalogue =
    p.available_practice_areas ??
    p.all_practice_areas ??
    p.available_areas ??
    p.available ??
    publicAreas ??
    p.practice_areas ??
    raw;

  const { flatAreas, groups } = Array.isArray(catalogue)
    ? flattenCatalogue(catalogue)
    : { flatAreas: [], groups: [] };

  const marked = flatAreas.filter((a) => isSelectedFlag(a.is_selected ?? a.selected));
  const selected = list(
    p.selected_practice_areas ??
      p.selected_areas ??
      p.selected ??
      p.practice_area_ids ??
      p.selected_practice_area_ids ??
      (catalogue !== p.practice_areas ? p.practice_areas : undefined) ??
      (marked.length ? marked : undefined)
  );
  const selectedItems = selected.length ? selected : marked;

  if (!Array.isArray(catalogue) && !selectedItems.length)
    throw new Error('The practice area catalogue could not be read.');

  const ids = [...new Set(selectedItems.map(idOf).filter(validId))];
  const areas = new Map<number, Area>();
  const tags: Record<string, string[]> = {};

  for (const item of [...flatAreas, ...selectedItems]) {
    const id = idOf(item);
    if (!validId(id)) continue;
    const a = record(item),
      previous = areas.get(id);
    areas.set(id, {
      id,
      name: text(a.name ?? a.practice_area_name) || previous?.name || `Practice area ${id}`,
      slug: text(a.slug) || previous?.slug,
      shortDescription: text(a.short_description) || previous?.shortDescription,
      groupName: text(a.__groupName) || previous?.groupName,
      options: [
        ...new Set([
          ...(previous?.options ?? []),
          ...names(a.available_specialisms ?? a.specialisms ?? record(p.available_specialisms)[id]),
        ]),
      ],
    });
  }

  for (const item of selectedItems) {
    const id = idOf(item);
    const source =
      record(p.selected_specialisms ?? p.specialisms)[id] ??
      record(item).selected_specialisms ??
      record(item).specialisms;
    if (validId(id)) tags[id] = names(source);
  }

  return { areas: [...areas.values()], groups, ids, tags };
}

export function servicesBody(s: ReturnType<typeof servicesDraft>) {
  return {
    practice_area_ids: s.ids,
    specialisms: Object.fromEntries(s.ids.map((id) => [id, s.tags[id] ?? []])),
  };
}

export interface Fee {
  practice_area_id: string;
  fee_type: string;
  service_description: string;
  price: string;
  vat_type: string;
  fee_notes: string;
}
export function feesDraft(raw: unknown, services: ReturnType<typeof servicesDraft>) {
  const p = record(raw);
  const practiceAreas = Array.isArray(p.practice_areas) ? p.practice_areas : undefined;
  const hasNestedAreaFees =
    practiceAreas?.some((item) => {
      const g = record(item);
      const nestedFees = g.fees ?? g.tiers ?? g.fee_tiers;
      return Array.isArray(nestedFees) && nestedFees.length > 0;
    }) ?? false;

  const source = Array.isArray(raw)
    ? raw
    : Array.isArray(p.fees) && (p.fees.length > 0 || !hasNestedAreaFees)
      ? p.fees
      : (p.fee_tiers ?? p.tiers ?? practiceAreas ?? p.groups);

  if (!Array.isArray(source)) throw new Error('The saved fee schedule could not be read.');

  const areas = new Map(
    services.areas.filter((a) => services.ids.includes(a.id)).map((a) => [a.id, a.name])
  );

  if (practiceAreas) {
    for (const item of practiceAreas) {
      const group = record(item);
      const id = Number(group.practice_area_id ?? record(group.practice_area).id ?? group.id);
      if (validId(id)) {
        areas.set(
          id,
          text(group.practice_area_name ?? record(group.practice_area).name ?? group.name) ||
            areas.get(id) ||
            `Practice area ${id}`
        );
      }
    }
  }

  const rows: Fee[] = [];
  for (const item of source) {
    const group = record(item),
      nested = group.fees ?? group.tiers ?? group.fee_tiers;
    const groupId = group.practice_area_id ?? record(group.practice_area).id ?? group.id;
    if (Array.isArray(nested) && validId(Number(groupId)))
      areas.set(
        Number(groupId),
        text(group.practice_area_name ?? record(group.practice_area).name ?? group.name) ||
          areas.get(Number(groupId)) ||
          `Practice area ${groupId}`
      );
    for (const value of Array.isArray(nested) ? nested : [item]) {
      const r = record(value),
        id = text(
          r.practice_area_id ??
            record(r.practice_area).id ??
            (Array.isArray(nested) ? groupId : undefined)
        );
      if (!validId(Number(id)) || !r.fee_type) throw new Error('A saved fee could not be read.');
      if (!areas.has(Number(id)))
        areas.set(
          Number(id),
          text(r.practice_area_name ?? record(r.practice_area).name) || `Practice area ${id}`
        );
      rows.push({
        practice_area_id: id,
        fee_type: text(r.fee_type),
        service_description: text(r.service_description),
        price: text(r.price),
        vat_type: text(r.vat_type),
        fee_notes: text(r.fee_notes),
      });
    }
  }
  return { rows, areas: [...areas].map(([id, name]) => ({ id, name })) };
}

export function feesBody({ rows }: ReturnType<typeof feesDraft>) {
  return {
    fees: rows.map((r) => ({
      practice_area_id: Number(r.practice_area_id),
      fee_type: r.fee_type,
      service_description: r.service_description.trim(),
      price: Number(r.price),
      vat_type: r.vat_type,
      fee_notes: r.fee_notes.trim() || null,
    })),
  };
}
