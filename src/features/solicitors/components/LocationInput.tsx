import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../../api/axiosClient';
import { ENDPOINTS } from '../../../api/endpoints';
import { useDebounce } from '../../../hooks/useDebounce';

export interface SearchOrigin { location: string; lat?: number; lng?: number }
interface Place { label: string; name: string; postcode: string | null; latitude: number; longitude: number }

export function LocationInput({ id, value, onChange }: {
  id: string; value: SearchOrigin; onChange: (value: SearchOrigin) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const text = value.location.trim();
  const q = useDebounce(text, 300);
  const visible = open && q === text && q.length >= 2;
  const { data, isError, isPending } = useQuery({
    queryKey: ['location-options', q], enabled: visible, retry: false,
    queryFn: async ({ signal }) => {
      const response = await apiClient.get<{ success: boolean; data: Place[] }>(ENDPOINTS.PUBLIC.LOCATION_OPTIONS, {
        params: { q, limit: 8 }, signal, withCredentials: false,
      });
      if (!response.data.success || !Array.isArray(response.data.data)) throw new Error('Unable to load places');
      return response.data.data;
    },
  });
  const choose = (place: Place) => {
    onChange({ location: place.postcode || place.name, lat: place.latitude, lng: place.longitude });
    setOpen(false);
    setActive(-1);
  };
  return <div className="relative flex-1 min-w-0">
    <input id={id} role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={visible}
      aria-controls={`${id}-places`} aria-activedescendant={visible && active >= 0 ? `${id}-${active}` : undefined}
      placeholder="Town, city or postcode" value={value.location}
      onChange={e => { onChange({ location: e.target.value }); setOpen(true); setActive(-1); }}
      onFocus={() => setOpen(true)} onBlur={() => { setOpen(false); setActive(-1); }}
      onKeyDown={e => {
        if (e.key === 'Escape') { setOpen(false); setActive(-1); }
        if (!visible || !data?.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const index = e.key === 'ArrowDown' ? (active + 1) % data.length : (active <= 0 ? data.length - 1 : active - 1);
          setActive(index);
          document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter' && data[active]) { e.preventDefault(); choose(data[active]); }
      }} className="w-full bg-transparent text-base font-semibold text-slate-900 placeholder:text-slate-500 focus:outline-none" />
    {visible && <div className="absolute -left-6 right-0 top-full mt-3 z-50 max-h-64 overflow-auto rounded-xl border bg-white shadow-xl text-sm text-slate-800">
      <ul role="listbox" id={`${id}-places`} aria-label="Matching locations">
        {data?.map((place, i) => <li key={`${place.label}:${i}`} id={`${id}-${i}`} role="option" aria-selected={active === i}
          onMouseDown={e => e.preventDefault()} onClick={() => choose(place)}
          className={`px-4 py-3 cursor-pointer hover:bg-slate-100 ${active === i ? 'bg-slate-100' : ''}`}>{place.label}</li>)}
      </ul>
      {!data?.length && <p className="p-3" role="status">{isError ? 'Suggestions unavailable. Search using the entered location.' : isPending ? 'Finding places…' : 'No suggestions. You can still search this location.'}</p>}
    </div>}
  </div>;
}
