import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Bell,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/useAuthStore';
import { formatDateTimeUk } from '@/utils/formatters';
import { ActionError, PortalPage, QueryState } from '../../layout/PortalPage';
import { notificationsSummary, type NotificationItem } from '../../services/portalData';
import { solicitorGetEnvelope, solicitorPostResult } from '../../services/solicitorApi';

type FilterMode = 'all' | 'unread';

function formatTypeLabel(type: string) {
  const clean = type.trim().replaceAll('_', ' ');
  return clean ? clean[0].toUpperCase() + clean.slice(1) : 'Update';
}

function TypeIcon({ type, unread }: { type: string; unread: boolean }) {
  const key = type.trim().toLowerCase();
  const Icon =
    key === 'enquiry'
      ? Mail
      : key === 'review'
        ? Star
        : key === 'verification' || key === 'status'
          ? ShieldCheck
          : Bell;

  return (
    <span
      className={`relative grid size-10 shrink-0 place-items-center rounded-xl border ${
        unread
          ? 'border-brand-200 bg-brand-50 text-legalBlue'
          : 'border-slate-200 bg-slate-50 text-slate-500'
      }`}
    >
      <Icon size={18} />
      {unread && (
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 size-2.5 rounded-full bg-legalBlue ring-2 ring-white"
        />
      )}
    </span>
  );
}

function NotificationRow({
  item,
  pending,
  onMarkRead,
}: {
  item: NotificationItem;
  pending: boolean;
  onMarkRead: (id: string | number) => void;
}) {
  const timestamp = item.timeAgo || (item.createdAt ? formatDateTimeUk(item.createdAt) : '');
  const hasMetadata = Boolean(item.clientName || item.enquiryId || item.extra.length);

  return (
    <article
      className={`flex flex-col gap-3 p-4 transition-colors sm:flex-row sm:items-start sm:gap-4 sm:p-5 ${
        item.isRead ? 'bg-white' : 'border-l-4 border-l-legalBlue bg-brand-50/35'
      }`}
    >
      <TypeIcon type={item.type} unread={!item.isRead} />

      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
              {item.title || 'Notification'}
            </h2>
            {item.type && (
              <Badge variant={item.isRead ? 'slate' : 'brand'} size="sm">
                {formatTypeLabel(item.type)}
              </Badge>
            )}
            <Badge variant={item.isRead ? 'neutral' : 'warning'} size="sm">
              {item.isRead ? 'Read' : 'Unread'}
            </Badge>
          </div>
          {timestamp && (
            <time className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-500">
              <Clock size={12} className="text-slate-400" />
              {timestamp}
            </time>
          )}
        </div>

        {item.message && <p className="text-sm leading-relaxed text-slate-700">{item.message}</p>}

        {(hasMetadata || (!item.isRead && item.id !== null)) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {item.clientName && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700">
                  <User size={12} className="text-slate-400" />
                  {item.clientName}
                </span>
              )}
              {item.enquiryId && (
                <Link
                  to={`/solicitor/portal/enquiries/${encodeURIComponent(item.enquiryId)}`}
                  className="inline-flex items-center gap-1 rounded-md border border-brand-200 bg-brand-50/70 px-2.5 py-1 text-xs font-semibold text-legalBlue transition-colors hover:bg-brand-100"
                >
                  Enquiry #{item.enquiryId}
                  <ExternalLink size={11} />
                </Link>
              )}
              {item.extra.map(({ key, value }) => (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600"
                >
                  <span className="font-medium capitalize text-slate-500">
                    {key.replaceAll('_', ' ')}:
                  </span>
                  <span>{value}</span>
                </span>
              ))}
            </div>

            {!item.isRead && item.id !== null && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={pending}
                leftIcon={<Check size={14} />}
                onClick={() => onMarkRead(item.id!)}
              >
                Mark as read
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function NotificationsPage() {
  const [filter, setFilter] = useState<FilterMode>('all');
  const userId = useAuthStore((s) => s.user?.id);
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['solicitor', userId, 'notifications', { filter }],
    queryFn: async () =>
      notificationsSummary(await solicitorGetEnvelope('notifications', { filter })),
    retry: false,
  });

  const markRead = useMutation({
    mutationFn: (body: { id?: string | number }) =>
      solicitorPostResult('notifications/mark-read', body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['solicitor', userId] }),
  });

  const counts = query.data?.counts;
  const hasUnread =
    (counts?.unread ?? 0) > 0 || Boolean(query.data?.items.some((item) => !item.isRead));

  return (
    <PortalPage title="Notifications" description="Updates about your listing and enquiries.">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-card">
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1">
          {(['all', 'unread'] as const).map((mode) => {
            const active = filter === mode;
            const count = counts ? counts[mode] : null;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(mode)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-semibold capitalize transition-colors ${
                  active ? 'bg-legalBlue text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{mode}</span>
                {count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      active
                        ? 'bg-white/20 text-white'
                        : mode === 'unread' && count > 0
                          ? 'bg-brand-100 text-legalBlue'
                          : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          isLoading={markRead.isPending}
          disabled={markRead.isPending || !hasUnread}
          leftIcon={<CheckCheck size={15} />}
          onClick={() => markRead.mutate({})}
        >
          Mark all as read
        </Button>
      </div>

      <ActionError error={markRead.error} />
      {markRead.isSuccess && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
          {markRead.data?.message || 'Notifications marked as read.'}
        </p>
      )}

      <QueryState query={query}>
        {({ items }) => (
          <div className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
            {items.length > 0 ? (
              items.map((item, index) => (
                <NotificationRow
                  key={item.id !== null ? String(item.id) : index}
                  item={item}
                  pending={markRead.isPending}
                  onMarkRead={(id) => markRead.mutate({ id })}
                />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
                <span className="grid size-12 place-items-center rounded-full bg-slate-100 text-slate-400">
                  <Bell size={20} />
                </span>
                <p className="text-sm font-semibold text-slate-800">
                  {filter === 'unread' ? 'You are all caught up' : 'No notifications yet'}
                </p>
                <p className="max-w-sm text-xs text-slate-500">
                  {filter === 'unread'
                    ? 'You have no unread notifications right now.'
                    : 'New client enquiries and listing updates will appear here.'}
                </p>
              </div>
            )}
          </div>
        )}
      </QueryState>
    </PortalPage>
  );
}
