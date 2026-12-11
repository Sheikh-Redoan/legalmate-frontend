import { useEffect, useState } from 'react';
import { Check, Trash2, UploadCloud } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { SpecialismTagPicker } from '../components/SpecialismTagPicker';
import {
  feesDraft,
  locationDraft,
  locationFields,
  profileDraft,
  servicesDraft,
  type Fee,
} from './editorData';

export type Fields<T> = {
  value: T;
  change: (next: T) => void;
  errors?: Record<string, string>;
};
const panel = 'space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6';
const heading = 'text-base font-semibold text-slate-900';
const grid = 'grid gap-4 sm:grid-cols-2';

export function ProfileFields({ value, change, errors }: Fields<ReturnType<typeof profileDraft>>) {
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview]
  );
  function choose(file?: File) {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setError('Image not selected. Choose a JPG, PNG or WebP no larger than 5 MB.');
      return;
    }
    setError('');
    setPreview(URL.createObjectURL(file));
    change({ ...value, avatar: file });
  }
  const field = (
    key: 'name' | 'firm_name' | 'job_title' | 'sra_number' | 'bio' | 'experience_years' | 'languages'
  ) => ({
    value: value[key],
    error: errors?.[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      change({ ...value, [key]: e.target.value }),
  });
  const photo = value.avatar ? preview : value.avatarUrl;
  return (
    <section className={panel}>
      <h2 className={heading}>Personal information</h2>
      <div className={grid}>
        <Input label="Full name" required maxLength={255} {...field('name')} />
        <Input label="Firm name" required maxLength={255} {...field('firm_name')} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {photo && (
          <img src={photo} alt="Profile portrait" className="h-20 w-20 rounded-lg object-cover" />
        )}
        <label
          className="flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1 rounded-xl border border-dashed bg-slate-50 p-5 text-center text-sm font-medium text-slate-700 focus-within:ring-2"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            choose(e.dataTransfer.files[0]);
          }}
        >
          <UploadCloud aria-hidden="true" />
          Drag a profile photo here, or browse
          <input
            aria-label="Profile photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => {
              choose(e.currentTarget.files?.[0]);
              e.currentTarget.value = '';
            }}
          />
          <span className="text-xs font-normal text-slate-500">JPG, PNG or WebP, up to 5 MB</span>
        </label>
        {value.avatar && (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setPreview('');
              change({ ...value, avatar: null });
            }}
          >
            Discard photo change
          </Button>
        )}
        {(error || errors?.avatar) && (
          <p role="alert" className="text-sm text-red-700">
            {error || errors?.avatar}
          </p>
        )}
      </div>
      <div className={grid}>
        <Input label="Job title" maxLength={255} {...field('job_title')} />
        <Input label="SRA number" maxLength={50} {...field('sra_number')} />
      </div>
      <Textarea label="Professional bio" maxLength={2000} {...field('bio')} />
      <div className={grid}>
        <Input
          label="Experience (years)"
          type="number"
          min={0}
          max={100}
          step={1}
          {...field('experience_years')}
        />
        <Input
          label="Languages"
          maxLength={255}
          helperText="Separate languages with commas."
          {...field('languages')}
        />
      </div>
    </section>
  );
}

export function ServicesFields({ value, change, errors }: Fields<ReturnType<typeof servicesDraft>>) {
  const areaById = new Map(value.areas.map((a) => [a.id, a]));
  const categories = value.groups.length
    ? value.groups.map((g) => ({
        id: g.id,
        name: g.name,
        areas: g.areaIds.map((id) => areaById.get(id)).filter((a): a is NonNullable<typeof a> => !!a),
      }))
    : [{ id: 0, name: '', areas: value.areas }];

  const toggleArea = (id: number) => {
    const exists = value.ids.includes(id);
    change({
      ...value,
      ids: exists ? value.ids.filter((x) => x !== id) : [...value.ids, id],
    });
  };

  const selectedAreas = value.areas.filter((a) => value.ids.includes(a.id));

  return (
    <>
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className={heading}>Practice areas</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Choose the areas of law you practise, then customise specialisms for each selected area below.
            </p>
          </div>
          <Badge variant={value.ids.length ? 'brand' : 'slate'} size="sm">
            {value.ids.length} selected
          </Badge>
        </div>

        {errors?.practice_area_ids && (
          <p role="alert" className="text-sm text-red-600">
            {errors.practice_area_ids}
          </p>
        )}

        {!value.areas.length ? (
          <p className="text-sm text-slate-500">No practice areas are available.</p>
        ) : (
          <div className="space-y-6">
            {categories.map((category) => (
              <div key={category.id} className="space-y-3">
                {category.name && (
                  <h3 className="border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    {category.name}
                  </h3>
                )}
                <div className={grid}>
                  {category.areas.map((area) => {
                    const selected = value.ids.includes(area.id);
                    const specialismCount = (value.tags[area.id] ?? []).length;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleArea(area.id)}
                        className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                          selected
                            ? 'border-legalBlue bg-brand-50/40 ring-1 ring-legalBlue'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded border transition-colors ${
                            selected
                              ? 'border-legalBlue bg-legalBlue text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {selected && <Check size={13} strokeWidth={2.5} />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-slate-900">{area.name}</span>
                            {selected && specialismCount > 0 && (
                              <Badge variant="brand" size="sm">
                                {specialismCount} {specialismCount === 1 ? 'specialism' : 'specialisms'}
                              </Badge>
                            )}
                          </span>
                          {area.shortDescription && (
                            <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                              {area.shortDescription}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {errors?.specialisms && (
        <p role="alert" className="text-sm text-red-600">
          {errors.specialisms}
        </p>
      )}

      {selectedAreas.length > 0 ? (
        selectedAreas.map((area) => (
          <section className={panel} key={area.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className={heading}>{area.name}</h2>
                  {area.groupName && (
                    <Badge variant="slate" size="sm">
                      {area.groupName}
                    </Badge>
                  )}
                </div>
                {area.shortDescription && (
                  <p className="mt-1 text-xs text-slate-500">{area.shortDescription}</p>
                )}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleArea(area.id)}
              >
                Remove
              </Button>
            </div>
            <h3 className="text-sm font-medium text-slate-700">Specialisms</h3>
            <SpecialismTagPicker
              options={area.options}
              value={value.tags[area.id] ?? []}
              onChange={(tags) => change({ ...value, tags: { ...value.tags, [area.id]: tags } })}
            />
          </section>
        ))
      ) : (
        value.areas.length > 0 && (
          <p className="rounded-xl border border-dashed border-slate-200 bg-white p-5 text-sm text-slate-500">
            Select at least one practice area above to add or edit specialisms.
          </p>
        )
      )}
    </>
  );
}

const FEE_LABELS: Record<string, string> = {
  fixed_fee: 'Fixed fee',
  hourly_rate: 'Hourly rate',
  plus_vat: 'Plus VAT',
  inclusive_vat: 'Inclusive of VAT',
  no_vat: 'No VAT',
};

function formatOptionLabel(value: string) {
  return FEE_LABELS[value] ?? value.replaceAll('_', ' ');
}

export function FeesFields({ value, change, errors }: Fields<ReturnType<typeof feesDraft>>) {
  const update = (i: number, key: keyof Fee, v: string) =>
    change({ ...value, rows: value.rows.map((r, n) => (i === n ? { ...r, [key]: v } : r)) });

  const select = (
    row: Fee,
    i: number,
    key: 'fee_type' | 'vat_type',
    label: string,
    options: string[]
  ) => {
    const fieldError = errors?.[`fees.${i}.${key}`];
    return (
      <label className="text-sm font-medium text-slate-700">
        {label}
        <select
          required
          value={row[key]}
          onChange={(e) => update(i, key, e.target.value)}
          className={`mt-1.5 block w-full rounded-lg border bg-white px-3 py-2.5 text-sm ${
            fieldError ? 'border-red-300' : 'border-slate-300'
          }`}
        >
          <option value="">Select…</option>
          {[...new Set([...options, row[key]].filter(Boolean))].map((v) => (
            <option key={v} value={v}>
              {formatOptionLabel(v)}
            </option>
          ))}
        </select>
        {fieldError && <span className="mt-1 block text-xs font-normal text-red-600">{fieldError}</span>}
      </label>
    );
  };

  return (
    <section className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className={heading}>Fee schedule</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Add transparent fixed fees or hourly rates for your practice areas.
          </p>
        </div>
        <Badge variant={value.rows.length ? 'brand' : 'slate'} size="sm">
          {value.rows.length} {value.rows.length === 1 ? 'fee' : 'fees'}
        </Badge>
      </div>

      {errors?.fees && (
        <p role="alert" className="text-sm text-red-600">
          {errors.fees}
        </p>
      )}

      {!value.areas.length && (
        <p className="text-sm text-slate-500">
          No practice areas selected. Select a practice area in Services first.
        </p>
      )}

      {value.areas.map((area) => {
        const areaRows = value.rows
          .map((row, index) => ({ row, index }))
          .filter(({ row }) => Number(row.practice_area_id) === area.id);

        return (
          <section className="overflow-hidden rounded-lg border border-slate-200" key={area.id}>
            <div className="flex items-center justify-between gap-2 border-b bg-slate-50 px-4 py-3">
              <h3 className="text-sm font-semibold text-slate-900">{area.name}</h3>
              <Badge variant="slate" size="sm">
                {areaRows.length} {areaRows.length === 1 ? 'fee' : 'fees'}
              </Badge>
            </div>

            {!areaRows.length && (
              <p className="border-b px-4 py-3 text-sm text-slate-500">
                No fees added for {area.name} yet.
              </p>
            )}

            {areaRows.map(({ row, index: i }) => (
              <fieldset key={i} className="space-y-4 border-b p-4">
                <legend className="sr-only">
                  {area.name}, fee {i + 1}
                </legend>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_2fr_1fr_1fr_auto] lg:items-end">
                  {select(row, i, 'fee_type', 'Fee type', ['fixed_fee', 'hourly_rate'])}
                  <Input
                    label="Service description"
                    id={`fee-description-${i}`}
                    required
                    value={row.service_description}
                    error={errors?.[`fees.${i}.service_description`]}
                    onChange={(e) => update(i, 'service_description', e.target.value)}
                  />
                  <Input
                    label="Price (£)"
                    id={`fee-price-${i}`}
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={row.price}
                    error={errors?.[`fees.${i}.price`]}
                    onChange={(e) => update(i, 'price', e.target.value)}
                  />
                  {select(row, i, 'vat_type', 'VAT', ['plus_vat', 'inclusive_vat', 'no_vat'])}
                  <Button
                    type="button"
                    variant="ghost"
                    aria-label={`Remove fee ${i + 1}`}
                    onClick={() => change({ ...value, rows: value.rows.filter((_, n) => n !== i) })}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  label="Fee notes"
                  id={`fee-notes-${i}`}
                  rows={2}
                  value={row.fee_notes}
                  error={errors?.[`fees.${i}.fee_notes`]}
                  onChange={(e) => update(i, 'fee_notes', e.target.value)}
                />
              </fieldset>
            ))}

            <div className="p-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() =>
                  change({
                    ...value,
                    rows: [
                      ...value.rows,
                      {
                        practice_area_id: String(area.id),
                        fee_type: 'fixed_fee',
                        service_description: '',
                        price: '',
                        vat_type: 'plus_vat',
                        fee_notes: '',
                      },
                    ],
                  })
                }
              >
                + Add fee
              </Button>
            </div>
          </section>
        );
      })}
    </section>
  );
}

const LOCATION_FIELD_META: Partial<
  Record<keyof typeof locationFields, { placeholder?: string; helperText?: string }>
> = {
  service_area: {
    placeholder: 'e.g. Greater Manchester; video appointments UK-wide',
    helperText: 'Regions you cover or remote/video appointment availability.',
  },
  website: {
    placeholder: 'https://example.co.uk',
    helperText: 'Include https://',
  },
};

export function LocationFields({
  value,
  change,
  errors,
  part,
}: Fields<ReturnType<typeof locationDraft>> & { part?: 'address' | 'contact' }) {
  const field = (k: keyof typeof value, type = 'text') => (
    <Input
      key={k}
      required={['office_address', 'city', 'postcode', 'public_email'].includes(k)}
      label={locationFields[k]}
      type={type}
      value={value[k]}
      error={errors?.[k]}
      placeholder={LOCATION_FIELD_META[k]?.placeholder}
      helperText={LOCATION_FIELD_META[k]?.helperText}
      onChange={(e) => change({ ...value, [k]: e.target.value })}
    />
  );
  return (
    <>
      {part !== 'contact' && (
        <section className={panel}>
          <h2 className={heading}>Office location</h2>
          {field('office_address')}
          <div className={grid}>
            {field('city')}
            {field('postcode')}
          </div>
          {field('service_area')}
        </section>
      )}
      {part !== 'address' && (
        <section className={panel}>
          <h2 className={heading}>Public contact details</h2>
          <p className="text-xs text-slate-500">
            Shown on your listing. Your account email is separate.
          </p>
          <div className={grid}>
            {field('public_email', 'email')}
            {field('phone', 'tel')}
          </div>
          {field('website', 'url')}
        </section>
      )}
    </>
  );
}
