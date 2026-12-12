export type Fields = Record<string, unknown>;

export function object(value: unknown): Fields {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Unexpected portal data format.');
  return Object.fromEntries(Object.entries(value));
}
export function nested(value: unknown): Fields {
  return value != null && typeof value === 'object' && !Array.isArray(value) ? object(value) : {};
}
export function text(...values: unknown[]): string {
  const value = values.find((v) => typeof v === 'number' || (typeof v === 'string' && v.trim()));
  return value == null ? '' : String(value);
}
export function list(data: unknown, key: string) {
  const root = nested(data);
  const collection = root[key] ?? data;
  const page = nested(collection);
  const items = Array.isArray(collection) ? collection : (page.data ?? page.items);
  if (!Array.isArray(items)) throw new Error(`Unexpected ${key} list format.`);
  return {
    items: items.map(object),
    pages: Number(
      page.last_page ?? nested(root.pagination).last_page ?? nested(root.meta).last_page ?? 1
    ),
  };
}
export function enquiryRow(value: unknown) {
  const data = object(value);
  const e = object(data.enquiry ?? data);
  const client = nested(e.client);
  const id = text(e.id);
  if (!id) throw new Error('An enquiry is missing its reference.');
  return {
    id,
    name: text(e.client_name, e.full_name, e.name, client.name),
    email: text(e.client_email, e.email, client.email),
    phone: text(e.client_phone, e.phone, client.phone),
    message: text(e.message, e.message_excerpt, e.summary),
    subject: text(e.subject),
    area: text(nested(e.practice_area).name, e.practice_area_name, e.practice_area),
    status: text(e.status, e.status_badge),
    contact: text(e.preferred_contact_method, e.contact_method, e.preferred_contact),
    date: text(e.received_at, e.created_at, e.submitted_at),
    note: text(e.private_note, e.private_notes, e.note),
    outcome: text(e.outcome),
  };
}
