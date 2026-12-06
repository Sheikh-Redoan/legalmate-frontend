import { useState } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDateTimeUk } from '@/utils/formatters';
import { ActionError, PortalPage, QueryState } from '../../layout/PortalPage';
import { usePortalAction, usePortalData } from '../../services/usePortalData';
import { list, nested, text } from '../../services/portalData';

function notifications(value: unknown) {
  const rows = list(value, 'notifications');
  return rows.items.map((row) => {
    const d = nested(row.data);
    return {
      id: row.id,
      title: text(row.title, d.title),
      body: text(row.message, row.body, d.message, d.body),
      read: row.is_read === true || row.is_read === 1 || row.read === true || !!row.read_at,
      date: text(row.created_at),
    };
  });
}
export function NotificationsPage() {
  const [filter, setFilter] = useState('all');
  const query = usePortalData('notifications', notifications, { filter });
  const action = usePortalAction();
  return (
    <PortalPage title="Notifications" description="Updates about your listing and enquiries.">
      <div className="flex items-center justify-between gap-2">
        <div className="p-1 bg-white rounded-lg border">
          {['all', 'unread'].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              className={`rounded px-3 py-1.5 capitalize text-sm ${filter === f ? 'bg-legalBlue text-white' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <Button
          variant="outline"
          disabled={action.isPending || !query.data?.some((n) => !n.read)}
          onClick={() => action.mutate({ path: 'notifications/mark-read', body: {} })}
        >
          Mark all as read
        </Button>
      </div>
      <ActionError error={action.error} />
      <QueryState query={query}>
        {(rows) => (
          <div className="rounded-xl border bg-white divide-y overflow-hidden">
            {!rows.length && (
              <p className="p-5">No {filter === 'unread' ? 'unread ' : ''}notifications.</p>
            )}
            {rows.map((n, i) => (
              <div key={text(n.id) || i} className={`flex gap-4 p-4 ${n.read ? '' : 'bg-indigo-50/60'}`}>
                <Bell className="mt-1" size={18} />
                <div className="flex-1">
                  <h2 className="font-semibold">{n.title}</h2>
                  <p className="text-sm">{n.body}</p>
                  {!n.read && (typeof n.id === 'number' || typeof n.id === 'string') && (
                    <button
                      disabled={action.isPending}
                      className="text-sm underline mt-1"
                      onClick={() =>
                        action.mutate({ path: 'notifications/mark-read', body: { id: n.id } })
                      }
                    >
                      Mark read
                    </button>
                  )}
                </div>
                {n.date && <time className="text-xs text-slate-500">{formatDateTimeUk(n.date)}</time>}
              </div>
            ))}
          </div>
        )}
      </QueryState>
    </PortalPage>
  );
}
