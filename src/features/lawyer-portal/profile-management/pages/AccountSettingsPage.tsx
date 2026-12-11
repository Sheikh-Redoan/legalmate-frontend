import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Monitor, ShieldCheck } from 'lucide-react';
import { apiFieldErrors } from '@/api/axiosClient';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PasswordFieldWithToggle } from '@/features/auth/components/PasswordFieldWithToggle';
import { formatDateTimeUk } from '@/utils/formatters';
import { ActionError, PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { accountSettingsSummary } from '../../services/portalData';
import { solicitorPostResult } from '../../services/solicitorApi';
import { usePortalData } from '../../services/usePortalData';

interface PasswordFormValues {
  current_password: string;
  new_password: string;
  new_password_confirmation: string;
}

function formatLastActive(value: string) {
  if (!value) return '';
  return Number.isFinite(Date.parse(value)) ? formatDateTimeUk(value) : value;
}

export function AccountSettingsPage() {
  const query = usePortalData('account-settings', accountSettingsSummary);
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    reset,
    formState: { errors },
  } = useForm<PasswordFormValues>();

  const changePassword = useMutation({
    mutationFn: (body: PasswordFormValues) => solicitorPostResult('change-password', body),
    onSuccess: () => reset(),
    onError: (err) => {
      const fieldErrors = apiFieldErrors(err);
      for (const field of ['current_password', 'new_password', 'new_password_confirmation'] as const) {
        if (fieldErrors[field]) setError(field, { message: fieldErrors[field] });
      }
    },
  });

  return (
    <PortalPage
      title="Account settings"
      description="Private account details. None of this is shown on your public listing."
    >
      <QueryState query={query}>
        {(d) => (
          <>
            <section className={panel}>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-semibold">Account details</h2>
                <Badge variant={d.verified ? 'success' : 'warning'} size="sm">
                  {d.verified && <ShieldCheck size={13} />}
                  {d.verified ? 'Email verified' : 'Email unverified'}
                </Badge>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input readOnly label="Contact name" value={d.name} />
                <Input
                  readOnly
                  label="Login email"
                  value={d.email}
                  helperText={d.verified ? 'Verified email address' : 'Email verification pending'}
                />
              </div>
            </section>

            <section className={panel}>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-semibold">Active sessions</h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Devices currently signed in to your solicitor account.
                  </p>
                </div>
                <Badge variant="slate" size="sm">
                  {d.activeSessions.length} {d.activeSessions.length === 1 ? 'session' : 'sessions'}
                </Badge>
              </div>
              {d.activeSessions.length > 0 ? (
                <ul className="divide-y divide-slate-100 rounded-lg border border-slate-100">
                  {d.activeSessions.map((session, index) => {
                    const lastActiveText = formatLastActive(session.lastActive);
                    const isActiveNow = lastActiveText.toLowerCase() === 'active now';
                    return (
                      <li
                        key={`${session.device}-${index}`}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600">
                            <Monitor size={17} />
                          </span>
                          <span className="text-sm font-medium text-slate-900">
                            {session.device || 'Signed-in device'}
                          </span>
                        </div>
                        {lastActiveText && (
                          <Badge variant={isActiveNow ? 'success' : 'slate'} size="sm">
                            {isActiveNow && (
                              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                            )}
                            {lastActiveText}
                          </Badge>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">No active session information available.</p>
              )}
            </section>
          </>
        )}
      </QueryState>

      <form
        className={panel}
        onSubmit={handleSubmit((body) => changePassword.mutate(body))}
      >
        <h2 className="mb-4 font-semibold">Change password</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <PasswordFieldWithToggle
            required
            label="Current password"
            autoComplete="current-password"
            error={errors.current_password?.message}
            {...register('current_password')}
          />
          <PasswordFieldWithToggle
            required
            label="New password"
            minLength={8}
            autoComplete="new-password"
            error={errors.new_password?.message}
            {...register('new_password')}
          />
          <PasswordFieldWithToggle
            required
            label="Confirm new password"
            autoComplete="new-password"
            error={errors.new_password_confirmation?.message}
            {...register('new_password_confirmation', {
              validate: (v) => v === getValues('new_password') || 'Passwords must match.',
            })}
          />
        </div>
        <Button className="mt-4" isLoading={changePassword.isPending}>
          Update password
        </Button>
        <ActionError error={changePassword.error} />
        {changePassword.isSuccess && (
          <p role="status" className="mt-3 flex items-center gap-1.5 text-sm font-medium text-emerald-700">
            <CheckCircle2 size={16} />
            {changePassword.data?.message || 'Password updated.'}
          </p>
        )}
      </form>
    </PortalPage>
  );
}
