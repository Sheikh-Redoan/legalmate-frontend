import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ActionError, PortalPage, QueryState, panel } from '../../layout/PortalPage';
import { usePortalData, usePortalAction } from '../../services/usePortalData';
import { object, text } from '../../services/portalData';

function settings(value: unknown) {
  const root = object(value);
  const d = object(root.account_details ?? root.account ?? root.user ?? root);
  return {
    name: text(d.contact_name, d.name, d.full_name),
    email: text(d.login_email, d.email),
    verified: !!d.email_verified_at || d.email_verified === true,
  };
}
export function AccountSettingsPage() {
  const query = usePortalData('account-settings', settings);
  const action = usePortalAction();
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<{ current_password: string; new_password: string; new_password_confirmation: string }>();
  return (
    <PortalPage
      title="Account settings"
      description="Private account details. None of this is shown on your public listing."
    >
      <QueryState query={query}>
        {(d) => (
          <div className={panel}>
            <h2 className="font-semibold mb-4">Account details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input readOnly label="Contact name" value={d.name} />
              <Input
                readOnly
                label="Login email"
                value={d.email}
                helperText={d.verified ? 'Verified' : undefined}
              />
            </div>
          </div>
        )}
      </QueryState>
      <form
        className={panel}
        onSubmit={handleSubmit((body) =>
          action.mutate({ path: 'change-password', body }, { onSuccess: () => reset() })
        )}
      >
        <h2 className="font-semibold mb-4">Change password</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            required
            label="Current password"
            type="password"
            autoComplete="current-password"
            {...register('current_password')}
          />
          <Input
            required
            label="New password"
            type="password"
            minLength={8}
            autoComplete="new-password"
            {...register('new_password')}
          />
          <Input
            required
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            error={errors.new_password_confirmation?.message}
            {...register('new_password_confirmation', {
              validate: (v) => v === getValues('new_password') || 'Passwords must match.',
            })}
          />
        </div>
        <Button className="mt-4" isLoading={action.isPending}>
          Update password
        </Button>
        <ActionError error={action.error} />
        {action.isSuccess && <p role="status">Password updated.</p>}
      </form>
    </PortalPage>
  );
}
