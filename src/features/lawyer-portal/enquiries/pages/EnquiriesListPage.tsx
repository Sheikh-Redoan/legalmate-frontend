import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Mail } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { formatDateTimeUk } from '@/utils/formatters';
import { Input } from '@/components/ui/Input';
import { PortalPage, QueryState } from '../../layout/PortalPage';
import { usePortalData } from '../../services/usePortalData';
import { list, enquiryRow } from '../../services/portalData';

function enquiries(data: unknown) {
  const page = list(data, 'enquiries');
  return { ...page, items: page.items.map(enquiryRow) };
}
export function EnquiriesListPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const term = useDebounce(search, 250);
  const query = usePortalData('enquiries', enquiries, { status, search: term, page });
  return (
    <PortalPage
      title="Enquiries"
      description="Reply to clients directly by email or phone, then track progress here."
    >
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
        <Input
          aria-label="Search enquiries"
          type="search"
          placeholder="Search name, email or message"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <div className="flex gap-1 p-1 bg-white border rounded-lg">
          {['all', 'new', 'contacted', 'closed'].map((s) => (
            <button
              aria-pressed={s === status}
              className={`capitalize px-3 py-1.5 rounded text-sm ${s === status ? 'bg-legalBlue text-white' : ''}`}
              key={s}
              onClick={() => {
                setStatus(s);
                setPage(1);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <QueryState query={query}>
        {(data) => (
          <>
            <div className="bg-white rounded-xl border divide-y">
              {!data.items.length && <p className="p-5">No enquiries match this view.</p>}
              {data.items.map((e) => (
                <Link key={e.id} to={encodeURIComponent(e.id)} className="block p-5 hover:bg-slate-50">
                  <div className="flex flex-wrap gap-2 items-center">
                    <strong>{e.name || 'Client enquiry'}</strong>
                    <span className="rounded-full bg-blue-50 text-legalBlue text-xs px-2 py-1 capitalize">
                      {e.status}
                    </span>
                    <span className="ml-auto text-xs text-slate-500">
                      {e.date && formatDateTimeUk(e.date)}
                    </span>
                    <ChevronRight size={16} />
                  </div>
                  <p className="mt-2 text-sm line-clamp-2">{e.message || e.subject}</p>
                  <div className="mt-2 text-sm text-slate-500">
                    {e.area}
                    {e.contact && (
                      <span className="ml-2">
                        <Mail size={14} className="inline" /> Prefers {e.contact}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
            {data.pages > 1 && (
              <div className="flex items-center justify-end gap-4">
                <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
                  Previous
                </button>
                <span>
                  {page} / {data.pages}
                </span>
                <button disabled={page >= data.pages} onClick={() => setPage(page + 1)}>
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </QueryState>
    </PortalPage>
  );
}
