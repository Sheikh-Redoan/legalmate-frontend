import { useEffect, useState } from 'react';
import { Trash2, UploadCloud } from 'lucide-react';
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

export type Fields<T> = { value: T; change: (next: T) => void };
const panel = 'space-y-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6';
const heading = 'text-base font-semibold text-slate-900';
const grid = 'grid gap-4 sm:grid-cols-2';

export function ProfileFields({ value, change }: Fields<ReturnType<typeof profileDraft>>) {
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
    key: 'full_name' | 'job_title' | 'sra_number' | 'bio' | 'experience_years' | 'languages'
  ) => ({
    value: value[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      change({ ...value, [key]: e.target.value }),
  });
  const photo = value.avatar ? preview : value.avatarUrl;
  return (
    <section className={panel}>
      <h2 className={heading}>Personal information</h2>
      <Input label="Full name" required maxLength={255} {...field('full_name')} />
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
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
      <div className={grid}>
        <Input label="Job title" required maxLength={255} {...field('job_title')} />
        <Input label="SRA number" maxLength={50} {...field('sra_number')} />
      </div>
      <Textarea label="Professional bio" required maxLength={2000} {...field('bio')} />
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

export function ServicesFields({ value, change }: Fields<ReturnType<typeof servicesDraft>>) {
  const [candidate, setCandidate] = useState('');
  return (
    <>
      {value.areas
        .filter((a) => value.ids.includes(a.id))
        .map((area) => (
          <section className={panel} key={area.id}>
            <div className="flex items-center justify-between">
              <h2 className={heading}>{area.name}</h2>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => change({ ...value, ids: value.ids.filter((id) => id !== area.id) })}
              >
                Remove
              </Button>
            </div>
            <h3 className="text-sm font-medium">Specialisms</h3>
            <SpecialismTagPicker
              options={area.options}
              value={value.tags[area.id] ?? []}
              onChange={(tags) => change({ ...value, tags: { ...value.tags, [area.id]: tags } })}
            />
          </section>
        ))}
      {!value.areas.length ? (
        <p className="text-sm text-slate-500">No practice areas are available.</p>
      ) : (
        <div className="flex gap-3">
          <select
            aria-label="Practice area to add"
            value={candidate}
            onChange={(e) => setCandidate(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border px-3 text-sm"
          >
            <option value="">Add a practice area…</option>
            {value.areas
              .filter((a) => !value.ids.includes(a.id))
              .map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
          </select>
          <Button
            variant="outline"
            type="button"
            disabled={!candidate}
            onClick={() => {
              change({ ...value, ids: [...value.ids, Number(candidate)] });
              setCandidate('');
            }}
          >
            Add
          </Button>
        </div>
      )}
    </>
  );
}

export function FeesFields({ value, change }: Fields<ReturnType<typeof feesDraft>>) {
  const update = (i: number, key: keyof Fee, v: string) =>
    change({ ...value, rows: value.rows.map((r, n) => (i === n ? { ...r, [key]: v } : r)) });
  const select = (
    row: Fee,
    i: number,
    key: 'fee_type' | 'vat_type',
    label: string,
    options: string[]
  ) => (
    <label className="text-sm font-medium text-slate-700">
      {label}
      <select
        required
        value={row[key]}
        onChange={(e) => update(i, key, e.target.value)}
        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 capitalize"
      >
        <option value="">Select…</option>
        {[...new Set([...options, row[key]].filter(Boolean))].map((v) => (
          <option key={v} value={v}>
            {v.replaceAll('_', ' ')}
          </option>
        ))}
      </select>
    </label>
  );
  return (
    <section className={panel}>
      <h2 className={heading}>Fee schedule</h2>
      {!value.rows.length && (
        <p className="text-sm text-slate-500">
          No fees added.{!value.areas.length && ' Select a practice area in Services first.'}
        </p>
      )}
      {value.areas.map((area) => (
        <section className="overflow-hidden rounded-lg border" key={area.id}>
          <h3 className="border-b bg-slate-50 px-4 py-3 text-sm font-semibold">{area.name}</h3>
          {value.rows.map(
            (row, i) =>
              Number(row.practice_area_id) === area.id && (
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
                    onChange={(e) => update(i, 'fee_notes', e.target.value)}
                  />
                </fieldset>
              )
          )}
          <Button
            type="button"
            variant="ghost"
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
        </section>
      ))}
    </section>
  );
}

export function LocationFields({
  value,
  change,
  part,
}: Fields<ReturnType<typeof locationDraft>> & { part?: 'address' | 'contact' }) {
  const field = (k: keyof typeof value, type = 'text') => (
    <Input
      key={k}
      required={['office_address', 'city', 'postcode', 'public_email'].includes(k)}
      label={locationFields[k]}
      type={type}
      value={value[k]}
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
