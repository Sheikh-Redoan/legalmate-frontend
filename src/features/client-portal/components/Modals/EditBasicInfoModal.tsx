import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { clientPortalApi } from '../../services/clientPortalApi';
import { useAuthStore } from '@/stores/useAuthStore';
import { getInitials } from '@/utils/formatters';
import { apiErrorMessage } from '@/api/axiosClient';
import type { UserSession } from '@/types/auth.types';

export function EditBasicInfoModal({ user, onClose }: { user: UserSession; onClose: () => void }) {
  const { register, handleSubmit } = useForm({
    defaultValues: { fullName: user.name, phone: user.phone ?? '', email: user.email ?? '' },
  });
  const save = useMutation({
    mutationFn: clientPortalApi.updateProfile,
    onSuccess: (profile) => {
      if (useAuthStore.getState().user?.id === user.id)
        useAuthStore
          .getState()
          .updateUser({
            name: profile.fullName,
            phone: profile.phone,
            email: profile.email,
            avatarInitials: getInitials(profile.fullName),
          });
      onClose();
    },
  });
  return (
    <Modal isOpen onClose={onClose} title="Edit basic information">
      <form onSubmit={handleSubmit((data) => save.mutate(data))} className="space-y-4">
        <Input required label="Full name" {...register('fullName')} />
        <Input required label="Phone number" type="tel" {...register('phone')} />
        <Input required label="Email" type="email" {...register('email')} />
        {save.isError && (
          <p role="alert" className="text-sm text-red-700">
            {apiErrorMessage(save.error)}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button isLoading={save.isPending}>Save changes</Button>
        </div>
      </form>
    </Modal>
  );
}
