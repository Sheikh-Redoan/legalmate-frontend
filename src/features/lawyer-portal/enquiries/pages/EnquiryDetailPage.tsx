import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { formatDateTimeUk } from '@/utils/formatters';
import { ActionError, PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { usePortalData, usePortalAction } from '../../services/usePortalData';
import { enquiryRow } from '../../services/portalData';

function EnquiryActions({ enquiry: e }: { enquiry: ReturnType<typeof enquiryRow> }) {
  const action = usePortalAction();
  const [note, setNote] = useState(e.note);
  const [outcome, setOutcome] = useState('instructed');
  const send = (path: string, body: object) =>
    action.mutate({ path: `enquiries/${encodeURIComponent(e.id)}/${path}`, body });
  return (
    <>
      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4">
        <section className={panel}>
          <h2 className="font-semibold">Respond</h2>
          <p className="mt-1 mb-4 text-sm text-slate-500">
            Contact the client directly. LegalMate does not send replies on your behalf.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
            {e.email && (
              <a className="rounded-lg bg-legalBlue text-white px-4 py-2" href={`mailto:${e.email}`}>
                Reply by email
              </a>
            )}
            {e.phone && (
              <a className="rounded-lg border px-4 py-2" href={`tel:${e.phone}`}>
                Call {e.phone}
              </a>
            )}
            {!['closed', 'responded', 'contacted'].includes(e.status) && (
              <Button
                disabled={action.isPending}
                variant="outline"
                onClick={() => send('status', { status: 'responded' })}
              >
                Mark as contacted
              </Button>
            )}
          </div>
        </section>
        <section className={panel}>
          <h2 className="font-semibold mb-3">Outcome</h2>
          {e.status === 'closed' ? (
            <p>{e.outcome || 'Closed'}</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              <select
                aria-label="Enquiry outcome"
                className="border rounded-lg p-2"
                value={outcome}
                onChange={(event) => setOutcome(event.target.value)}
              >
                {['instructed', 'not_proceeding', 'referred_out', 'duplicate'].map((x) => (
                  <option key={x} value={x}>
                    {x.replaceAll('_', ' ')}
                  </option>
                ))}
              </select>
              <Button disabled={action.isPending} onClick={() => send('outcome', { outcome })}>
                Close enquiry
              </Button>
            </div>
          )}
        </section>
      </div>
      <section className={panel}>
        <label className="block font-semibold" htmlFor="private-note">
          Private notes
        </label>
        <textarea
          id="private-note"
          className="w-full rounded-lg border p-3 my-2"
          rows={4}
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
        <p className="text-xs text-slate-500 mb-3">Only visible to you. Never shared with the client.</p>
        <Button
          variant="outline"
          disabled={action.isPending || e.note === note}
          onClick={() => send('note', { note })}
        >
          Save note
        </Button>
      </section>
      {action.isSuccess && <p role="status">Changes saved.</p>}
      <ActionError error={action.error} />
    </>
  );
}
export function EnquiryDetailPage() {
  const { id = '' } = useParams();
  const query = usePortalData(`enquiries/${encodeURIComponent(id)}`, enquiryRow);
  return (
    <PortalPage
      title={query.data?.name ? `Enquiry from ${query.data.name}` : 'Enquiry details'}
      description={query.data?.date ? `Received ${formatDateTimeUk(query.data.date)}` : undefined}
    >
      <Link to="/solicitor/portal/enquiries" className="text-sm underline">
        Back to all enquiries
      </Link>
      <QueryState query={query}>
        {(e) => (
          <>
            <div className={panel}>
              <span className="rounded bg-blue-50 text-legalBlue px-2 py-1 capitalize text-xs">
                {e.status}
              </span>
              <h2 className="font-semibold mt-3">
                {e.subject || 'Message'} <span className="text-sm text-slate-500">{e.area}</span>
              </h2>
              <p className="my-4 whitespace-pre-wrap">{e.message}</p>
              {e.contact && (
                <p className="text-slate-500 text-sm">Prefers to be contacted by {e.contact}</p>
              )}
            </div>
            <EnquiryActions key={e.id} enquiry={e} />
          </>
        )}
      </QueryState>
    </PortalPage>
  );
}
